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


class LoginRequest(Schema):
    email: EmailStr = Field(max_length=254)
    password: str = Field(min_length=1, max_length=128)


class UserOut(Schema):
    id: int
    full_name: str
    email: str
    preferred_locale: str = "ar"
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
