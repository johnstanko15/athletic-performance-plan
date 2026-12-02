import './strength-engine.js';
const LIFT_INDEX={"0-0-4":{"lift":"squat","wi":0,"di":0,"i":4,"date":"2026-06-22","name":"Back squat"},"0-1-4":{"lift":"bench","wi":0,"di":1,"i":4,"date":"2026-06-22","name":"Bench press"},"0-3-5":{"lift":"deadlift","wi":0,"di":3,"i":5,"date":"2026-06-22","name":"Deadlift"},"0-4-4":{"lift":"press","wi":0,"di":4,"i":4,"date":"2026-06-22","name":"Overhead press"},"1-4-6":{"lift":"press","wi":1,"di":4,"i":6,"date":"2026-06-29","name":"Standing overhead press"},"2-0-8":{"lift":"squat","wi":2,"di":0,"i":8,"date":"2026-07-06","name":"Back squat"},"2-1-4":{"lift":"bench","wi":2,"di":1,"i":4,"date":"2026-07-06","name":"Flat barbell bench press"},"2-3-7":{"lift":"deadlift","wi":2,"di":3,"i":7,"date":"2026-07-06","name":"Conventional deadlift"},"2-4-6":{"lift":"press","wi":2,"di":4,"i":6,"date":"2026-07-06","name":"Standing strict press"},"3-4-7":{"lift":"press","wi":3,"di":4,"i":7,"date":"2026-07-13","name":"Standing overhead press"},"4-1-7":{"lift":"bench","wi":4,"di":1,"i":7,"date":"2026-07-20","name":"Barbell bench press"},"4-3-6":{"lift":"deadlift","wi":4,"di":3,"i":6,"date":"2026-07-20","name":"Conventional deadlift"},"4-4-6":{"lift":"press","wi":4,"di":4,"i":6,"date":"2026-07-20","name":"Standing overhead press"},"6-1-7":{"lift":"bench","wi":6,"di":1,"i":7,"date":"2026-08-03","name":"Barbell bench press"},"6-3-6":{"lift":"deadlift","wi":6,"di":3,"i":6,"date":"2026-08-03","name":"Conventional deadlift"},"6-4-7":{"lift":"press","wi":6,"di":4,"i":7,"date":"2026-08-03","name":"Standing overhead press"},"7-1-6":{"lift":"bench","wi":7,"di":1,"i":6,"date":"2026-08-10","name":"Barbell bench press"},"7-3-5":{"lift":"deadlift","wi":7,"di":3,"i":5,"date":"2026-08-10","name":"Conventional deadlift"},"7-4-6":{"lift":"press","wi":7,"di":4,"i":6,"date":"2026-08-10","name":"Standing overhead press"},"8-1-5":{"lift":"bench","wi":8,"di":1,"i":5,"date":"2026-08-17","name":"Barbell bench press"},"8-3-5":{"lift":"deadlift","wi":8,"di":3,"i":5,"date":"2026-08-17","name":"Conventional deadlift"},"8-4-5":{"lift":"press","wi":8,"di":4,"i":5,"date":"2026-08-17","name":"Standing overhead press"},"9-1-4":{"lift":"bench","wi":9,"di":1,"i":4,"date":"2026-08-24","name":"\u26a0 Barbell bench press"},"9-3-7":{"lift":"deadlift","wi":9,"di":3,"i":7,"date":"2026-08-24","name":"\u26a0 Conventional deadlift"},"9-4-4":{"lift":"press","wi":9,"di":4,"i":4,"date":"2026-08-24","name":"\u26a0 Standing overhead press"},"10-1-4":{"lift":"bench","wi":10,"di":1,"i":4,"date":"2026-08-31","name":"\u26a0 Barbell bench press"},"10-3-7":{"lift":"deadlift","wi":10,"di":3,"i":7,"date":"2026-08-31","name":"\u26a0 Conventional deadlift"},"10-4-4":{"lift":"press","wi":10,"di":4,"i":4,"date":"2026-08-31","name":"\u26a0 Standing overhead press"},"11-1-4":{"lift":"bench","wi":11,"di":1,"i":4,"date":"2026-09-07","name":"\u26a0 Barbell bench press"},"11-4-4":{"lift":"press","wi":11,"di":4,"i":4,"date":"2026-09-07","name":"\u26a0 Standing overhead press"},"12-0-4":{"lift":"bench","wi":12,"di":0,"i":4,"date":"2026-09-14","name":"\u26a0 Barbell bench press"},"12-1-5":{"lift":"squat","wi":12,"di":1,"i":5,"date":"2026-09-14","name":"\u26a0 Back squat"},"12-4-4":{"lift":"press","wi":12,"di":4,"i":4,"date":"2026-09-14","name":"\u26a0 Standing overhead press"},"12-4-6":{"lift":"bench","wi":12,"di":4,"i":6,"date":"2026-09-14","name":"\u26a0 Barbell bench press"},"13-0-4":{"lift":"bench","wi":13,"di":0,"i":4,"date":"2026-09-21","name":"Barbell bench press"},"13-1-5":{"lift":"squat","wi":13,"di":1,"i":5,"date":"2026-09-21","name":"Back squat"},"13-4-4":{"lift":"press","wi":13,"di":4,"i":4,"date":"2026-09-21","name":"Standing overhead press"},"13-4-6":{"lift":"bench","wi":13,"di":4,"i":6,"date":"2026-09-21","name":"Barbell bench press"},"14-0-5":{"lift":"squat","wi":14,"di":0,"i":5,"date":"2026-09-28","name":"Back squat"},"14-1-5":{"lift":"bench","wi":14,"di":1,"i":5,"date":"2026-09-28","name":"Barbell bench press"},"14-4-4":{"lift":"press","wi":14,"di":4,"i":4,"date":"2026-09-28","name":"Standing overhead press"},"14-4-5":{"lift":"bench","wi":14,"di":4,"i":5,"date":"2026-09-28","name":"Barbell bench press"},"15-0-5":{"lift":"squat","wi":15,"di":0,"i":5,"date":"2026-10-05","name":"Back squat"},"15-1-5":{"lift":"bench","wi":15,"di":1,"i":5,"date":"2026-10-05","name":"Barbell bench press"},"15-4-4":{"lift":"press","wi":15,"di":4,"i":4,"date":"2026-10-05","name":"Standing overhead press"},"16-0-5":{"lift":"squat","wi":16,"di":0,"i":5,"date":"2026-10-12","name":"Back squat"},"16-1-5":{"lift":"bench","wi":16,"di":1,"i":5,"date":"2026-10-12","name":"Barbell bench press"},"16-4-4":{"lift":"press","wi":16,"di":4,"i":4,"date":"2026-10-12","name":"Standing overhead press"},"19-0-2":{"lift":"squat","wi":19,"di":0,"i":2,"date":"2026-11-02","name":"Back squat"},"20-0-2":{"lift":"squat","wi":20,"di":0,"i":1,"date":"2026-11-09","name":"Back squat"},"21-0-3":{"lift":"squat","wi":21,"di":0,"i":3,"date":"2026-11-16","name":"Back squat"},"22-0-3":{"lift":"squat","wi":22,"di":0,"i":3,"date":"2026-11-23","name":"Back squat"},"22-1-4":{"lift":"bench","wi":22,"di":1,"i":4,"date":"2026-11-23","name":"Flat barbell bench press"},"23-0-3":{"lift":"squat","wi":23,"di":0,"i":3,"date":"2026-11-30","name":"Back squat"},"23-1-4":{"lift":"bench","wi":23,"di":1,"i":4,"date":"2026-11-30","name":"Flat barbell bench press"},"24-0-5":{"lift":"squat","wi":24,"di":0,"i":5,"date":"2026-12-07","name":"Back squat"},"24-1-2":{"lift":"bench","wi":24,"di":1,"i":2,"date":"2026-12-07","name":"Flat barbell bench press"},"24-3-5":{"lift":"deadlift","wi":24,"di":3,"i":5,"date":"2026-12-07","name":"Conventional deadlift"},"24-4-2":{"lift":"press","wi":24,"di":4,"i":2,"date":"2026-12-07","name":"Standing strict barbell overhead press"}};
const NEW_SLOTS={"0-5":"squat","1-2":"bench","3-5":"deadlift","4-2":"press"};
// Stanko Barbell Club website whiteboard. No third-party runtime dependencies.
// Gateway JWT checking is disabled: every action is authenticated here using
// a high-entropy invite (join) or a scoped, hashed device token (all other actions).
const url = Deno.env.get('SUPABASE_URL')!;
const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const cors = {'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'POST, OPTIONS',
  'Access-Control-Allow-Headers':'authorization, apikey, content-type, x-client-info',
  'Cache-Control':'no-store','Content-Type':'application/json'};
const people = ['John','Mike','Greg'];
const hash = async (s:string) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))).map(x=>x.toString(16).padStart(2,'0')).join('');
const random = () => Array.from(crypto.getRandomValues(new Uint8Array(32))).map(x=>x.toString(16).padStart(2,'0')).join('');
const response = (body:unknown,status=200) => new Response(JSON.stringify(body),{status,headers:cors});
async function db(path:string, method='GET', body?:unknown, prefer?:string){
  const result=await fetch(`${url}/rest/v1/${path}`,{method,headers:{apikey:serviceKey,Authorization:`Bearer ${serviceKey}`,
    'Content-Type':'application/json',...(prefer?{Prefer:prefer}:{})},body:body===undefined?undefined:JSON.stringify(body)});
  if(!result.ok){ console.error('whiteboard database request failed',result.status); throw new Error('database'); }
  const text=await result.text(); return text?JSON.parse(text):null;
}
const text = (value:unknown, max=80) => typeof value==='string'?value.slice(0,max):'';
const finite = (value:unknown,min:number,max:number) => typeof value==='number' && Number.isFinite(value) && value>=min && value<=max;
function payload(value:unknown){
  if(!value || typeof value!=='object' || Array.isArray(value)) throw Error('invalid');
  const v=value as Record<string,unknown>;
  if(v.kind==='lift'){
    if(!Array.isArray(v.sets) || v.sets.length>20) throw Error('invalid');
    return {kind:'lift',done:v.done===true,legacy:text(v.legacy,120),sets:v.sets.map(item=>{
      if(!item || typeof item!=='object') throw Error('invalid');
      return {reps:text(item.reps,16),weight:text(item.weight,80),rpe:text(item.rpe,16),done:item.done===true};
    })};
  }
  if(v.kind==='finisher'){
    return {kind:'finisher',done:v.done===true,count:text(v.count,10),unit:v.unit==='reps'?'reps':'rounds',
      target:finite(v.target,1,10000)?v.target:1,weight:text(v.weight,80),rpe:text(v.rpe,16),
      elapsedMs:finite(v.elapsedMs,0,604800000)?Math.floor(v.elapsedMs):0,
      startedAt:finite(v.startedAt,1,9999999999999)?v.startedAt:null,
      ...(finite(v.amrapMinutes,1,60)?{amrapMinutes:v.amrapMinutes,extraReps:text(v.extraReps,10)}:{}),
      ...(v.scoreLabel==='Total Echo bike calories'?{scoreLabel:'Total Echo bike calories',scoreValue:text(v.scoreValue,16)}:{})};
  }
  throw Error('invalid');
}
const strength=(globalThis as any).SBCStrength;
const liftNames=Object.keys(strength.LIFTS);
const validWeek=(week:unknown)=>Number.isInteger(week)&&Number(week)>=24&&Number(week)<=1000;
async function strengthHistory(board:string,week:number){
  const keys=new Set<string>();
  for(const [key,value] of Object.entries(LIFT_INDEX) as [string,any][])
    if(value.wi>=week-8&&value.wi<=week)keys.add(key);
  for(let wi=Math.max(24,week-8);wi<=week;wi++)for(const suffix of Object.keys(NEW_SLOTS))keys.add(`${wi}-${suffix}`);
  if(!keys.size)return [];
  return await db(`sbc_web_results?board_id=eq.${board}&workout_key=in.(${[...keys].join(',')})&select=athlete,workout_key,week_index,payload,updated_at&limit=1000`);
}
async function strengthContext(device:any,week:number,athlete:string){
  const [history,settings,locked]=await Promise.all([
    strengthHistory(device.board_id,week),
    db(`sbc_web_strength_settings?board_id=eq.${device.board_id}&athlete=eq.${athlete}&select=athlete,lift,max_lb,increment_lb,bar_lb,effective_week,revision,updated_at`),
    db(`sbc_web_strength_plans?board_id=eq.${device.board_id}&athlete=eq.${athlete}&week_index=in.(${week},${week+1})&select=week_index,lift,plan,created_at`)
  ]);
  const configured=Object.fromEntries(settings.map((s:any)=>[s.lift,s]));
  const build=(wi:number)=>Object.fromEntries(liftNames.map(lift=>{
    const snapshot=locked.find((s:any)=>s.week_index===wi&&s.lift===lift);
    return [lift,snapshot?{...snapshot.plan,locked:true,lockedAt:snapshot.created_at}:strength.plan(history,athlete,lift,wi,LIFT_INDEX,NEW_SLOTS,configured[lift])];
  }));
  return {athlete,week_index:week,plans:build(week),nextPlans:build(week+1),settings:configured,algorithm:strength.VERSION};
}
async function strengthAction(input:any,device:any){
  if(input.action==='strength'){
    if(!validWeek(input.week_index))return response({error:'Choose a valid strength-program week.'},400);
    const athlete=input.athlete??device.athlete;
    if(!people.includes(athlete))return response({error:'Choose a club athlete.'},400);
    return response(await strengthContext(device,input.week_index,athlete));
  }
  if(input.action==='strength_setting'){
    const lift=input.lift;
    if(!liftNames.includes(lift)||!validWeek(input.effective_week)||!Number.isInteger(input.expected_revision)||input.expected_revision<0
      ||!(input.max_lb===null||finite(input.max_lb,.5,2000))||!finite(input.increment_lb,.5,50)||!finite(input.bar_lb,0,100))
      return response({error:'Enter a valid estimate, total load increment and bar weight in pounds.'},400);
    const path=`sbc_web_strength_settings?board_id=eq.${device.board_id}&athlete=eq.${device.athlete}&lift=eq.${lift}`;
    const fields={max_lb:input.max_lb,increment_lb:input.increment_lb,bar_lb:input.bar_lb,effective_week:input.effective_week,
      revision:input.expected_revision+1,updated_at:new Date().toISOString()};
    const saved=input.expected_revision===0
      ?await db('sbc_web_strength_settings?on_conflict=board_id,athlete,lift','POST',{board_id:device.board_id,athlete:device.athlete,lift,...fields},'resolution=ignore-duplicates,return=representation')
      :await db(path+`&revision=eq.${input.expected_revision}`,'PATCH',fields,'return=representation');
    if(!saved?.length)return response({error:'These settings changed on another phone. Refresh and review before saving again.',conflict:true},409);
    const {board_id,...setting}=saved[0];
    return response({setting});
  }
  if(input.action==='strength_lock'){
    if(!validWeek(input.week_index)||!liftNames.includes(input.lift))return response({error:'Choose a valid lift and week.'},400);
    const context=await strengthContext(device,input.week_index,device.athlete),plan=context.plans[input.lift];
    if(plan.locked)return response({plan});
    if(!(plan.weight>0))return response({error:'Add a starting estimate or a completed qualifying set before saving the target.'},400);
    // The client never supplies the plan. Persist the server-computed recommendation.
    await db('sbc_web_strength_plans?on_conflict=board_id,athlete,week_index,lift','POST',
      {board_id:device.board_id,athlete:device.athlete,week_index:input.week_index,lift:input.lift,plan},
      'resolution=ignore-duplicates');
    const records=await db(`sbc_web_strength_plans?board_id=eq.${device.board_id}&athlete=eq.${device.athlete}&week_index=eq.${input.week_index}&lift=eq.${input.lift}&select=plan,created_at&limit=1`);
    return response({plan:{...records[0].plan,locked:true,lockedAt:records[0].created_at}});
  }
  return null;
}

Deno.serve(async req=>{
  if(req.method==='OPTIONS') return new Response(null,{status:204,headers:cors});
  if(req.method!=='POST') return response({error:'Use POST.'},405);
  try{
    if(Number(req.headers.get('content-length')||0)>262144) return response({error:'Request too large.'},413);
    const raw=await req.text();
    if(raw.length>262144) return response({error:'Request too large.'},413);
    let input; try{input=JSON.parse(raw);}catch{return response({error:'Invalid request.'},400);}
    if(!input || typeof input!=='object') return response({error:'Invalid request.'},400);
    if(input.action==='join'){
      if(!people.includes(input.athlete) || typeof input.code!=='string' || input.code.length>120) return response({error:'Enter the club code and choose an athlete.'},400);
      const code=input.code.trim().toUpperCase();
      if(!/^SBC-[A-F0-9]{40}$/.test(code)) return response({error:'The club code is not valid.'},401);
      const boards=await db(`sbc_web_boards?invite_hash=eq.${await hash(code)}&select=id,name&limit=1`);
      if(!boards.length) return response({error:'The club code is not valid.'},401);
      const token=random();
      await db('sbc_web_devices','POST',{board_id:boards[0].id,athlete:input.athlete,token_hash:await hash(token)});
      return response({token,athlete:input.athlete,board_name:boards[0].name});
    }
    const token=req.headers.get('Authorization')?.replace(/^Bearer /,'')||'';
    if(!/^[a-f0-9]{64}$/.test(token)) return response({error:'Connect this phone to the whiteboard.'},401);
    const devices=await db(`sbc_web_devices?token_hash=eq.${await hash(token)}&expires_at=gt.${encodeURIComponent(new Date().toISOString())}&select=id,board_id,athlete&limit=1`);
    if(!devices.length) return response({error:'This phone’s connection has expired. Reconnect with the club code.'},401);
    const device=devices[0];
    if(['strength','strength_setting','strength_lock'].includes(input.action))return await strengthAction(input,device);
    if(input.action==='disconnect'){
      await db(`sbc_web_devices?id=eq.${device.id}`,'DELETE');
      return response({ok:true});
    }
    if(input.action==='read'){
      if(!Number.isInteger(input.week_index) || input.week_index<0 || input.week_index>9999) return response({error:'Choose a valid week.'},400);
      const rows=await db(`sbc_web_results?board_id=eq.${device.board_id}&week_index=eq.${input.week_index}&select=athlete,workout_key,week_index,payload,revision,edit_id,updated_at&order=workout_key,athlete&limit=1000`);
      return response({rows,athlete:device.athlete});
    }
    if(input.action==='sync'){
      if(!Array.isArray(input.rows) || input.rows.length>40) return response({error:'Invalid result batch.'},400);
      const rows=input.rows.map((r:Record<string,unknown>)=>{
        if(!r || typeof r!=='object' || typeof r.workout_key!=='string' || !/^[0-9]{1,4}-[0-9]{1,3}-[0-9]{1,3}$/.test(r.workout_key)
          || !Number.isInteger(r.week_index) || Number(r.week_index)<0 || Number(r.week_index)>9999 || Number(r.workout_key.split('-')[0])!==r.week_index
          || !Number.isSafeInteger(r.base_revision) || Number(r.base_revision)<0
          || typeof r.edit_id!=='string' || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(r.edit_id)) throw Error('invalid');
        return {workout_key:r.workout_key,week_index:r.week_index,base_revision:r.base_revision,edit_id:r.edit_id,payload:payload(r.payload)};
      });
      const results=await db('rpc/sbc_web_apply_results','POST',{p_board:device.board_id,p_athlete:device.athlete,p_rows:rows});
      return response({results});
    }
    return response({error:'Unknown action.'},400);
  }catch(error){
    if(error instanceof Error && error.message==='invalid') return response({error:'Invalid result fields.'},400);
    return response({error:'Whiteboard is temporarily unavailable. Your workout remains saved on this phone.'},503);
  }
});

