/* SBC strength planner v1. Shared verbatim by the website and its authenticated edge function.
   RPE-adjusted Epley is a coaching estimate, not a measured maximum or an ACSM formula. */
globalThis.SBCStrength = (() => {
  const VERSION='rpe-epley-v1';
  const FIRST_WEEK=24;
  const LIFTS={squat:'Back Squat',bench:'Barbell Bench Press',deadlift:'Conventional Deadlift',press:'Strict Barbell Overhead Press'};
  const number=v=>typeof v==='number'?v:typeof v==='string'&&/^\d+(?:\.\d+)?$/.test(v.trim())?Number(v):NaN;
  const median=a=>{const x=[...a].sort((a,b)=>a-b);return x.length?x.length%2?x[(x.length-1)/2]:(x[x.length/2-1]+x[x.length/2])/2:null;};
  const down=(v,step)=>Math.floor((v+1e-8)/step)*step;
  function estimateSet(set,requireDone=true){
    const weight=number(set?.weight), reps=number(set?.reps), rpe=number(set?.rpe);
    if(requireDone && set?.done!==true)return null;
    if(!Number.isFinite(weight)||weight<=0||weight>2000||!Number.isInteger(reps)||reps<1||reps>10
      ||!Number.isFinite(rpe)||rpe<7||rpe>10||!Number.isInteger(rpe*2))return null;
    const rir=10-rpe, equivalent=reps+rir;
    if(equivalent>12)return null;
    return {weight,reps,rpe,rir,value:equivalent===1?weight:weight*(1+equivalent/30)};
  }
  function phase(wi,lift){
    const n=Math.max(0,wi-FIRST_WEEK), position=n%4+1, block=Math.floor(n/4)+1;
    const dead=lift==='deadlift', deload=position===4;
    return {block,position,deload,sets:deload?2:3,reps:dead?(position===3||deload?4:5):(position===3||deload?5:6),
      percent:deload?.70:position===3?(dead?.85:.8375):position===2?(dead?.8375:.8125):(dead?.825:.80),
      rpe:deload?'6–7':'8–9',rpeMax:deload?7:9};
  }
  function identify(row,index,slots){
    const key=String(row?.workout_key||''), parts=key.split('-');
    if(parts.length!==3 || Number(parts[0])!==row.week_index)return null;
    if(index[key])return index[key];
    if(row.week_index>=FIRST_WEEK){
      const lift=slots[parts.slice(1).join('-')];
      if(lift)return {lift,wi:row.week_index,di:Number(parts[1])};
    }
    return null;
  }
  function sessions(rows,athlete,lift,week,index,slots){
    return rows.filter(row=>row.athlete===athlete && row.week_index<week && row.week_index>=week-8
      && row.payload?.kind==='lift' && identify(row,index,slots)?.lift===lift)
      .map(row=>({...row,info:identify(row,index,slots),valid:(row.payload.sets||[]).map(s=>estimateSet(s)).filter(Boolean)}))
      .sort((a,b)=>b.week_index-a.week_index || b.info.di-a.info.di);
  }
  function estimate(rows,athlete,lift,week,index,slots,setting){
    const all=sessions(rows,athlete,lift,week,index,slots);
    const usable=all.filter(s=>s.valid.length && s.week_index>=week-6).slice(0,3);
    if(usable.length){
      const value=median(usable.map(s=>median(s.valid.map(v=>v.value))));
      return {value,source:'completed_sets',sessions:usable.length,sets:usable.reduce((n,s)=>n+s.valid.length,0),
        lastWeek:usable[0].week_index,provisional:usable.length<2,
        examples:usable.map(s=>({week:s.week_index,workout_key:s.workout_key,estimate:median(s.valid.map(v=>v.value)),
          sets:s.valid.map(v=>({weight:v.weight,reps:v.reps,rpe:v.rpe}))}))};
    }
    const value=number(setting?.max_lb);
    if(value>0 && value<=2000 && Number.isInteger(setting?.effective_week) && setting.effective_week<=week && week-setting.effective_week<=8){
      return {value,source:'starting_estimate',sessions:0,sets:0,lastWeek:setting.effective_week,provisional:true,examples:[]};
    }
    return {value:null,source:'needs_setup',sessions:0,sets:0,examples:[],provisional:true};
  }
  function assess(session,lift){
    const p=phase(session.week_index,lift), sets=(session.payload.sets||[]).slice(0,p.sets);
    const done=sets.filter(s=>s.done===true), weights=done.map(s=>number(s.weight)).filter(v=>v>0&&v<=2000);
    const load=median(weights);
    const complete=sets.length===p.sets && sets.every(s=>s.done===true && number(s.weight)>0 && Number.isInteger(number(s.reps))
      && number(s.reps)>=0 && number(s.rpe)>=1 && number(s.rpe)<=10 && Number.isInteger(number(s.rpe)*2));
    const hard=done.some(s=>Number.isFinite(number(s.reps)) && number(s.reps)<p.reps || number(s.rpe)>=10);
    const passed=complete && sets.every(s=>number(s.reps)>=p.reps && number(s.rpe)<=9)
      && number(sets.at(-1).reps)+(10-number(sets.at(-1).rpe))>=p.reps+2;
    const stableLoad=weights.length===p.sets && Math.max(...weights)-Math.min(...weights)<.01;
    return {week:session.week_index,load,complete,hard,passed:passed&&stableLoad};
  }
  function plan(rows,athlete,lift,week,index,slots,setting){
    const p=phase(week,lift), e=estimate(rows,athlete,lift,week,index,slots,setting);
    const step=number(setting?.increment_lb)>0?number(setting.increment_lb):5;
    const bar=number(setting?.bar_lb)>=0?number(setting.bar_lb):45;
    const result={version:VERSION,athlete,lift,week,...p,estimate:e,increment:step,bar,weight:null,appliedPercent:null,unrounded:null,
      reason:'Enter a starting estimate or log a completed set with weight, reps and RPE.',decision:'needs_setup'};
    if(!e.value)return result;
    const planned=down(e.value*p.percent,step);
    let chosen=planned,decision='initial',reason=e.source==='starting_estimate'?'Starting estimate; confirm the load during ramp-up sets.':'Based on recent completed sets for this exact lift.';
    const previous=sessions(rows,athlete,lift,week,index,slots).filter(s=>s.week_index>=FIRST_WEEK && !phase(s.week_index,lift).deload).map(s=>assess(s,lift));
    const last=previous.find(s=>s.load>0);
    if(p.deload){
      if(last)chosen=Math.min(chosen,down(last.load*.9,step));
      decision='deload';reason='Planned lighter week: two working sets, easier RPE and reduced accessory volume.';
    }else if(last){
      if(last.hard){chosen=down(last.load*.95,step);decision='reduce';reason='The last session had missed target reps or RPE 10. Reduce about 5% and rebuild.';}
      else{
        const two=previous.slice(0,2),ready=two.length===2 && two.every(s=>s.passed) && two[0].week-two[1].week<=2;
        if(ready && planned>=last.load+step && step/last.load<=.10){
          chosen=Math.min(planned,down(last.load+step,step));decision='increase';
          reason='Two qualifying sessions with about two extra reps of capacity. Add one available weight increment.';
        }else{chosen=down(last.load,step);decision='hold';reason='Repeat the last working load until two qualifying sessions support an increase.';}
      }
    }
    if(chosen<bar || chosen<=0){result.decision='lighter_bar';result.reason='The calculated load is below the configured bar weight. Set the bar weight and increment for the equipment you use.';return result;}
    return {...result,weight:Number(chosen.toFixed(3)),unrounded:e.value*p.percent,
      appliedPercent:chosen/e.value,reason,decision};
  }
  return {VERSION,FIRST_WEEK,LIFTS,number,median,estimateSet,phase,identify,sessions,estimate,assess,plan};
})();
