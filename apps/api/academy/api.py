import secrets

from django.conf import settings
from django.contrib.auth import authenticate, get_user_model, login, logout
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.http import HttpResponseRedirect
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
    GoogleOAuthError,
    InvalidSubmissionError,
    build_google_authorize_url,
    exchange_google_code_for_profile,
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


def _google_oauth_configured() -> bool:
    return bool(
        settings.GOOGLE_OAUTH_CLIENT_ID
        and settings.GOOGLE_OAUTH_CLIENT_SECRET
        and settings.GOOGLE_OAUTH_REDIRECT_URI
    )


def _safe_locale(raw: str | None) -> str:
    return raw if raw in {"ar", "en"} else "ar"


@auth_router.get(
    "/google/start",
    response={302: None, 503: ErrorResponse},
    operation_id="startGoogleAuth",
)
def start_google_auth(request, locale: str = "ar"):
    if not _google_oauth_configured():
        return 503, {
            "code": "GOOGLE_AUTH_NOT_CONFIGURED",
            "message": "Google OAuth is not configured on this server.",
        }

    state = secrets.token_urlsafe(32)
    request.session["google_oauth_state"] = state
    request.session["google_oauth_locale"] = _safe_locale(locale)

    authorize_url = build_google_authorize_url(
        client_id=settings.GOOGLE_OAUTH_CLIENT_ID,
        redirect_uri=settings.GOOGLE_OAUTH_REDIRECT_URI,
        state=state,
    )
    return HttpResponseRedirect(authorize_url)


@auth_router.get(
    "/google/callback",
    response={302: None, 400: ErrorResponse, 403: ErrorResponse, 503: ErrorResponse},
    operation_id="googleAuthCallback",
)
def google_auth_callback(
    request,
    code: str | None = None,
    state: str | None = None,
    error: str | None = None,
):
    if not _google_oauth_configured():
        return 503, {
            "code": "GOOGLE_AUTH_NOT_CONFIGURED",
            "message": "Google OAuth is not configured on this server.",
        }

    expected_state = request.session.pop("google_oauth_state", None)
    locale = _safe_locale(request.session.pop("google_oauth_locale", "ar"))

    if error:
        return HttpResponseRedirect(
            f"{settings.FRONTEND_ORIGIN}/{locale}/auth/login?error=google_auth_failed"
        )

    if (
        not state
        or not isinstance(expected_state, str)
        or not secrets.compare_digest(state, expected_state)
    ):
        return 400, {
            "code": "INVALID_OAUTH_STATE",
            "message": "Invalid or expired OAuth state token.",
        }

    if not code:
        return 400, {
            "code": "MISSING_OAUTH_CODE",
            "message": "Missing authorization code.",
        }

    try:
        profile = exchange_google_code_for_profile(
            code=code,
            client_id=settings.GOOGLE_OAUTH_CLIENT_ID,
            client_secret=settings.GOOGLE_OAUTH_CLIENT_SECRET,
            redirect_uri=settings.GOOGLE_OAUTH_REDIRECT_URI,
        )
    except GoogleOAuthError:
        return HttpResponseRedirect(
            f"{settings.FRONTEND_ORIGIN}/{locale}/auth/login?error=google_auth_failed"
        )

    email = str(profile.get("email", "")).strip().lower()
    email_verified = profile.get("email_verified") is True
    if not email or not email_verified:
        return 403, {
            "code": "UNVERIFIED_GOOGLE_EMAIL",
            "message": "A verified Google email address is required.",
        }

    full_name = str(profile.get("name") or "").strip()[:150]
    user = User.objects.filter(email=email).first()
    if user is not None and user.has_usable_password():
        # Prevent account pre-hijacking: Google verified ownership, so any
        # unverified local password for this email must no longer work.
        user.set_unusable_password()
        user.save(update_fields=["password"])
    if user is None:
        user = User(
            username=email,
            email=email,
            first_name=full_name,
        )
        # Google-only accounts have no local password until explicitly set.
        user.set_unusable_password()
        user.save()

    login(request, user, backend="django.contrib.auth.backends.ModelBackend")
    return HttpResponseRedirect(f"{settings.FRONTEND_ORIGIN}/{locale}/dashboard")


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
