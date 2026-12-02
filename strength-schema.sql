-- Additive website-only strength settings and immutable started-week targets.
CREATE TABLE public.sbc_web_strength_settings (
  board_id uuid NOT NULL REFERENCES public.sbc_web_boards(id) ON DELETE CASCADE,
  athlete text NOT NULL CHECK (athlete IN ('John','Mike','Greg')),
  lift text NOT NULL CHECK (lift IN ('squat','bench','deadlift','press')),
  max_lb numeric CHECK (max_lb > 0 AND max_lb <= 2000),
  increment_lb numeric NOT NULL DEFAULT 5 CHECK (increment_lb BETWEEN 0.5 AND 50),
  bar_lb numeric NOT NULL DEFAULT 45 CHECK (bar_lb BETWEEN 0 AND 100),
  effective_week integer NOT NULL CHECK (effective_week BETWEEN 24 AND 1000),
  revision integer NOT NULL DEFAULT 1 CHECK (revision>0),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (board_id,athlete,lift)
);
CREATE TABLE public.sbc_web_strength_plans (
  board_id uuid NOT NULL REFERENCES public.sbc_web_boards(id) ON DELETE CASCADE,
  athlete text NOT NULL CHECK (athlete IN ('John','Mike','Greg')),
  week_index integer NOT NULL CHECK (week_index BETWEEN 24 AND 1000),
  lift text NOT NULL CHECK (lift IN ('squat','bench','deadlift','press')),
  plan jsonb NOT NULL CHECK (jsonb_typeof(plan)='object' AND octet_length(plan::text)<16000),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (board_id,athlete,week_index,lift)
);
ALTER TABLE public.sbc_web_strength_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sbc_web_strength_plans ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.sbc_web_strength_settings,public.sbc_web_strength_plans FROM PUBLIC,anon,authenticated;
GRANT ALL ON public.sbc_web_strength_settings,public.sbc_web_strength_plans TO service_role;
