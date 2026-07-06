-- 003_job_order_screening.sql
-- Adds self-listed pre-qualifying screening questions and a required pass rate
-- to job orders. Additive and idempotent — safe to run multiple times.

ALTER TABLE public.job_orders
  ADD COLUMN IF NOT EXISTS screening_questions jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS screening_pass_rate integer NOT NULL DEFAULT 85;

-- Keep the pass rate within a sensible 0-100 range.
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'job_orders_screening_pass_rate_range'
  ) THEN
    ALTER TABLE public.job_orders
      ADD CONSTRAINT job_orders_screening_pass_rate_range
      CHECK (screening_pass_rate >= 0 AND screening_pass_rate <= 100);
  END IF;
END $$;
