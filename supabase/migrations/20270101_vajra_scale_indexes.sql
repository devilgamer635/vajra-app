-- VAJRA Scale Indexes for 18,000+ PYQs & High-Concurrency Student Queries
-- Run once in Supabase Dashboard -> SQL Editor

CREATE INDEX IF NOT EXISTS idx_questions_exam_chapter_year_diff
  ON public.questions (exam_id, chapter_id, year DESC, difficulty);

CREATE INDEX IF NOT EXISTS idx_questions_exam_year_shift
  ON public.questions (exam_id, year DESC, shift)
  WHERE shift IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_questions_subject_year
  ON public.questions (subject_id, year DESC);

CREATE INDEX IF NOT EXISTS idx_question_attempts_user_question
  ON public.question_attempts (user_id, question_id);

CREATE INDEX IF NOT EXISTS idx_question_attempts_user_recent
  ON public.question_attempts (user_id, attempted_at DESC);

CREATE INDEX IF NOT EXISTS idx_mock_sessions_user_recent
  ON public.mock_sessions (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_user_seen_questions_lookup
  ON public.user_seen_questions (user_id, exam_slug, seen_at DESC);

CREATE INDEX IF NOT EXISTS idx_question_reports_recent
  ON public.question_reports (created_at DESC);
