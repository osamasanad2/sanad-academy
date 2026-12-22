from django.contrib.auth import authenticate, get_user_model, login, logout
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.middleware.csrf import get_token
from ninja import Router
from ninja.security import django_auth

from academy.models import FINAL_EXAM_KEY, Certificate, CourseProgress
from academy.schemas import (
    CertificateOut,
    CourseProgressOut,
    CsrfResponse,
    ErrorResponse,
    ExamResultOut,
    ExamSubmissionIn,
    FinalExamResultOut,
    LoginRequest,
    PublicCertificateOut,
    RegisterRequest,
    UserOut,
)
from academy.services import (
    PASS_THRESHOLD,
    ExamNotConfiguredError,
    InvalidSubmissionError,
    grade_exam_submission,
    record_graded_exam,
    serialize_course_progress,
)

User = get_user_model()

auth_router = Router(tags=["Auth"])
progress_router = Router(tags=["Progress"])
exams_router = Router(tags=["Exams"])
certificates_router = Router(tags=["Certificates"])


def _user_out(user) -> dict:
    return {
        "id": user.id,
        "full_name": user.get_full_name() or user.username,
        "email": user.email,
        "preferred_locale": "ar",
        "created_at": user.date_joined,
    }


@auth_router.get(
    "/csrf",
    response=CsrfResponse,
    operation_id="getCsrfToken",
)
def csrf_token(request):
    return {"csrf_token": get_token(request)}


@auth_router.post(
    "/register",
    response={201: UserOut, 400: ErrorResponse, 409: ErrorResponse},
    operation_id="registerUser",
)
def register_user(request, payload: RegisterRequest):
    email = payload.email.strip().lower()
    if User.objects.filter(email=email).exists():
        return 409, {
            "code": "EMAIL_TAKEN",
            "message": "An account with this email already exists.",
        }

    try:
        validate_password(payload.password)
    except ValidationError as exc:
        return 400, {
            "code": "WEAK_PASSWORD",
            "message": "Password does not meet security requirements.",
            "field_errors": {"password": list(exc.messages)},
        }

    user = User.objects.create_user(
        username=email,
        email=email,
        password=payload.password,
        first_name=payload.full_name.strip(),
    )
    login(request, user)
    return 201, _user_out(user)


@auth_router.post(
    "/login",
    response={200: UserOut, 401: ErrorResponse},
    operation_id="loginUser",
)
def login_user(request, payload: LoginRequest):
    email = payload.email.strip().lower()
    user = authenticate(request, username=email, password=payload.password)
    if user is None:
        return 401, {
            "code": "INVALID_CREDENTIALS",
            "message": "Invalid email or password.",
        }
    login(request, user)
    return 200, _user_out(user)


@auth_router.post(
    "/logout",
    auth=django_auth,
    response={204: None},
    operation_id="logoutUser",
)
def logout_user(request):
    logout(request)
    return 204, None


@auth_router.get(
    "/me",
    auth=django_auth,
    response=UserOut,
    operation_id="getCurrentUser",
)
def get_current_user(request):
    return _user_out(request.user)


@progress_router.get(
    "",
    auth=django_auth,
    response=list[CourseProgressOut],
    operation_id="listAllProgress",
)
def list_all_progress(request):
    slugs = (
        CourseProgress.objects.filter(user=request.user)
        .values_list("course_slug", flat=True)
        .distinct()
    )
    return [serialize_course_progress(request.user, slug) for slug in slugs]


@progress_router.get(
    "/{course_slug}",
    auth=django_auth,
    response=CourseProgressOut,
    operation_id="getCourseProgress",
)
def get_course_progress(request, course_slug: str):
    return serialize_course_progress(request.user, course_slug)


@progress_router.post(
    "/{course_slug}/lessons/{lesson_slug}/complete",
    auth=django_auth,
    response=CourseProgressOut,
    operation_id="completeLesson",
)
def complete_lesson(request, course_slug: str, lesson_slug: str):
    progress, _ = CourseProgress.objects.get_or_create(
        user=request.user,
        course_slug=course_slug,
    )
    if lesson_slug not in progress.completed_lessons:
        progress.completed_lessons = [*progress.completed_lessons, lesson_slug]
        progress.save(update_fields=["completed_lessons", "updated_at"])
    return serialize_course_progress(request.user, course_slug)


def _grade_payload(
    course_slug: str, module_id: str, payload: ExamSubmissionIn
) -> tuple[int, int]:
    return grade_exam_submission(
        course_slug=course_slug,
        module_id=module_id,
        answers=[(item.question_id, item.selected_option) for item in payload.answers],
    )


@exams_router.post(
    "/{course_slug}/modules/{module_id}/exam/submit",
    auth=django_auth,
    response={200: ExamResultOut, 400: ErrorResponse, 404: ErrorResponse},
    operation_id="submitModuleExam",
)
def submit_module_exam(
    request, course_slug: str, module_id: str, payload: ExamSubmissionIn
):
    try:
        correct, total = _grade_payload(course_slug, module_id, payload)
    except ExamNotConfiguredError as exc:
        return 404, {"code": "EXAM_NOT_FOUND", "message": str(exc)}
    except InvalidSubmissionError as exc:
        return 400, {"code": "INVALID_SUBMISSION", "message": str(exc)}

    record, _ = record_graded_exam(
        user=request.user,
        course_slug=course_slug,
        module_id=module_id,
        correct=correct,
        total=total,
    )
    return 200, {
        "course_slug": course_slug,
        "module_id": module_id,
        "score": record.last_score,
        "correct": record.correct,
        "total": record.total,
        "passed": record.passed,
        "pass_threshold": PASS_THRESHOLD,
        "attempts": record.attempts,
        "best_score": record.best_score,
    }


@exams_router.post(
    "/{course_slug}/final-exam/submit",
    auth=django_auth,
    response={200: FinalExamResultOut, 400: ErrorResponse, 404: ErrorResponse},
    operation_id="submitFinalExam",
)
def submit_final_exam(request, course_slug: str, payload: ExamSubmissionIn):
    try:
        correct, total = _grade_payload(course_slug, FINAL_EXAM_KEY, payload)
    except ExamNotConfiguredError as exc:
        return 404, {"code": "EXAM_NOT_FOUND", "message": str(exc)}
    except InvalidSubmissionError as exc:
        return 400, {"code": "INVALID_SUBMISSION", "message": str(exc)}

    record, certificate = record_graded_exam(
        user=request.user,
        course_slug=course_slug,
        module_id=FINAL_EXAM_KEY,
        correct=correct,
        total=total,
    )
    cert_payload = None
    if certificate is not None:
        cert_payload = {
            "code": certificate.code,
            "course_slug": certificate.course_slug,
            "course_title_ar": certificate.course_title_ar,
            "course_title_en": certificate.course_title_en,
            "holder_name": certificate.holder_name,
            "score": certificate.score,
            "issued_at": certificate.issued_at,
        }
    return 200, {
        "course_slug": course_slug,
        "module_id": FINAL_EXAM_KEY,
        "score": record.last_score,
        "correct": record.correct,
        "total": record.total,
        "passed": record.passed,
        "pass_threshold": PASS_THRESHOLD,
        "attempts": record.attempts,
        "best_score": record.best_score,
        "certificate": cert_payload,
    }


@certificates_router.get(
    "",
    auth=django_auth,
    response=list[CertificateOut],
    operation_id="listUserCertificates",
)
def list_user_certificates(request):
    return list(Certificate.objects.filter(user=request.user).order_by("-issued_at"))


@certificates_router.get(
    "/{certificate_code}",
    response={200: PublicCertificateOut, 404: ErrorResponse},
    operation_id="verifyCertificate",
)
def verify_certificate(request, certificate_code: str):
    cert = Certificate.objects.filter(code=certificate_code).first()
    if cert is None:
        return 404, {
            "code": "CERTIFICATE_NOT_FOUND",
            "message": "No certificate matches this verification code.",
        }
    return 200, {
        "valid": True,
        "code": cert.code,
        "course_slug": cert.course_slug,
        "course_title_ar": cert.course_title_ar,
        "course_title_en": cert.course_title_en,
        "holder_name": cert.holder_name,
        "score": cert.score,
        "issued_at": cert.issued_at,
    }
