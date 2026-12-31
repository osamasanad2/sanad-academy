/**
 * TypeScript contract types aligned with `docs/api-contract/openapi.yaml`
 * and `apps/api/academy/schemas.py`.
 * Zero external dependencies; keep in sync when updating the OpenAPI contract.
 */

export type ApiErrorResponse = {
  code: string;
  message: string;
  field_errors?: Record<string, string[]> | null;
};

export type CsrfResponse = {
  csrf_token: string;
};

export type RegisterRequest = {
  full_name: string;
  email: string;
  password: string;
  locale?: string;
  turnstile_token?: string | null;
};

export type LoginRequest = {
  email: string;
  password: string;
  turnstile_token?: string | null;
};

export type EmailRequest = {
  email: string;
  locale?: string;
};

export type MessageResponse = {
  code: string;
  message: string;
};

export type UserOut = {
  id: number;
  full_name: string;
  email: string;
  preferred_locale: "ar" | "en";
  email_verified?: boolean;
  email_verification_required?: boolean;
  created_at: string;
};

export type ExamRecordOut = {
  best_score: number;
  last_score: number;
  correct: number;
  total: number;
  attempts: number;
  passed: boolean;
  updated_at: string;
};

export type CourseProgressOut = {
  course_slug: string;
  completed_lessons: string[];
  module_exams: Record<string, ExamRecordOut>;
  final_exam?: ExamRecordOut | null;
};

export type ExamAnswerIn = {
  question_id: string;
  selected_option: number;
};

export type ExamSubmissionIn = {
  answers: ExamAnswerIn[];
};

export type CertificateOut = {
  code: string;
  course_slug: string;
  course_title_ar: string;
  course_title_en: string;
  holder_name: string;
  score: number;
  issued_at: string;
};

export type ExamResultOut = {
  course_slug: string;
  module_id: string;
  score: number;
  correct: number;
  total: number;
  passed: boolean;
  pass_threshold: number;
  attempts: number;
  best_score: number;
};

export type FinalExamResultOut = ExamResultOut & {
  certificate?: CertificateOut | null;
};

export type PublicCertificateOut = CertificateOut & {
  valid: boolean;
};

export type HealthResponse = {
  status: string;
  version: string;
};
