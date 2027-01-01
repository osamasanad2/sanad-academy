from datetime import datetime

from ninja import Schema
from pydantic import EmailStr, Field


class ErrorResponse(Schema):
    code: str
    message: str
    field_errors: dict[str, list[str]] | None = None


class CsrfResponse(Schema):
    csrf_token: str


class RegisterRequest(Schema):
    full_name: str = Field(min_length=2, max_length=100)
    email: EmailStr = Field(max_length=254)
    password: str = Field(min_length=10, max_length=128)
    locale: str = Field(default="ar", max_length=5)
    turnstile_token: str | None = Field(default=None, max_length=4096)


class LoginRequest(Schema):
    email: EmailStr = Field(max_length=254)
    password: str = Field(min_length=1, max_length=128)
    turnstile_token: str | None = Field(default=None, max_length=4096)


class EmailRequest(Schema):
    email: EmailStr = Field(max_length=254)
    locale: str = Field(default="ar", max_length=5)


class TokenRequest(Schema):
    token: str = Field(min_length=10, max_length=4096)


class PasswordResetConfirmRequest(Schema):
    token: str = Field(min_length=10, max_length=4096)
    new_password: str = Field(min_length=10, max_length=128)


class DeleteAccountRequest(Schema):
    # Password accounts confirm with their password; Google-only accounts
    # (no usable password) confirm by typing their account email.
    password: str | None = Field(default=None, max_length=128)
    confirm_email: str | None = Field(default=None, max_length=254)


class MessageResponse(Schema):
    code: str
    message: str


class UserOut(Schema):
    id: int
    full_name: str
    email: str
    preferred_locale: str = "ar"
    email_verified: bool = False
    email_verification_required: bool = False
    created_at: datetime


class ExamRecordOut(Schema):
    best_score: int
    last_score: int
    correct: int
    total: int
    attempts: int
    passed: bool
    updated_at: datetime


class CourseProgressOut(Schema):
    course_slug: str
    completed_lessons: list[str]
    module_exams: dict[str, ExamRecordOut]
    final_exam: ExamRecordOut | None = None


class ExamAnswerIn(Schema):
    question_id: str = Field(min_length=1, max_length=120)
    selected_option: int = Field(ge=0, le=10)


class ExamSubmissionIn(Schema):
    answers: list[ExamAnswerIn] = Field(min_length=1, max_length=50)


class CertificateOut(Schema):
    code: str
    course_slug: str
    course_title_ar: str
    course_title_en: str
    holder_name: str
    score: int
    issued_at: datetime


class ExamResultOut(Schema):
    course_slug: str
    module_id: str
    score: int
    correct: int
    total: int
    passed: bool
    pass_threshold: int = 60
    attempts: int
    best_score: int


class FinalExamResultOut(ExamResultOut):
    certificate: CertificateOut | None = None


class PublicCertificateOut(Schema):
    valid: bool
    code: str
    course_slug: str
    course_title_ar: str
    course_title_en: str
    holder_name: str
    score: int
    issued_at: datetime
