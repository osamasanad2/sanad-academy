import secrets
import time

from django.conf import settings
from django.contrib.auth import authenticate, get_user_model, login, logout
from django.contrib.auth.hashers import make_password
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.http import HttpResponseRedirect
from django.middleware.csrf import get_token
from ninja import Router
from ninja.utils import check_csrf
from ninja.security import django_auth

from django.utils import timezone

from academy.account import (
    read_email_verification_token,
    read_password_reset_token,
    reset_token_matches_user,
    send_existing_account_email,
    send_password_reset_email,
    send_verification_email,
    verify_turnstile_token,
)
from academy.models import FINAL_EXAM_KEY, Certificate, CourseProgress, UserProfile
from academy.ratelimit import client_ip, is_rate_limited
from academy.schemas import (
    CertificateOut,
    CourseProgressOut,
    CsrfResponse,
    DeleteAccountRequest,
    EmailRequest,
    ErrorResponse,
    ExamResultOut,
    ExamSubmissionIn,
    FinalExamResultOut,
    LoginRequest,
    MessageResponse,
    PasswordResetConfirmRequest,
    PublicCertificateOut,
    RegisterRequest,
    TokenRequest,
    UserOut,
)
from academy.services import (
    MAX_COMPLETED_LESSONS,
    PASS_THRESHOLD,
    ExamNotConfiguredError,
    GoogleOAuthError,
    InvalidSubmissionError,
    build_google_authorize_url,
    exam_is_configured,
    exchange_google_code_for_profile,
    grade_exam_submission,
    is_valid_slug,
    module_number,
    record_graded_exam,
    serialize_course_progress,
    unpassed_module_ids,
)

User = get_user_model()

auth_router = Router(tags=["Auth"])
progress_router = Router(tags=["Progress"])
exams_router = Router(tags=["Exams"])
certificates_router = Router(tags=["Certificates"])


def _profile(user) -> UserProfile:
    profile, _ = UserProfile.objects.get_or_create(user=user)
    return profile


def _user_out(user) -> dict:
    profile = _profile(user)
    return {
        "id": user.id,
        "full_name": user.get_full_name() or user.username,
        "email": user.email,
        "preferred_locale": "ar",
        "email_verified": profile.email_verified,
        "email_verification_required": (
            settings.REQUIRE_EMAIL_VERIFICATION and not profile.email_verified
        ),
        "created_at": user.date_joined,
    }


def _rate_limited_response():
    return 429, {
        "code": "RATE_LIMITED",
        "message": "Too many requests. Please try again later.",
    }


def _csrf_failed(request):
    """
    Explicit CSRF check for unauthenticated mutating endpoints.

    django-ninja exempts its views from CsrfViewMiddleware and only checks
    CSRF for django_auth operations, so login/register must ask directly.
    The web client already sends X-CSRFToken on every mutation. Returns an
    error tuple, or None when the token is valid.
    """
    if check_csrf(request):
        return 403, {
            "code": "CSRF_FAILED",
            "message": "CSRF verification failed. Please retry.",
        }
    return None


def _invalid_slug_response():
    return 400, {
        "code": "INVALID_SLUG",
        "message": "Invalid course or lesson identifier.",
    }


def _auth_rate_limited(request, email: str = "") -> bool:
    if is_rate_limited(
        "auth-ip", client_ip(request), settings.RATE_LIMIT_AUTH_PER_HOUR
    ):
        return True
    return bool(email) and is_rate_limited(
        "auth-email", email, settings.RATE_LIMIT_AUTH_PER_HOUR
    )


@auth_router.get(
    "/csrf",
    response=CsrfResponse,
    operation_id="getCsrfToken",
)
def csrf_token(request):
    return {"csrf_token": get_token(request)}


@auth_router.post(
    "/register",
    response={
        201: MessageResponse,
        400: ErrorResponse,
        403: ErrorResponse,
        429: ErrorResponse,
    },
    operation_id="registerUser",
)
def register_user(request, payload: RegisterRequest):
    """
    Register without revealing whether the email already has an account.

    New and existing addresses get the identical 201 response and no
    session; the truth is emailed to the mailbox owner only (verification
    link for a new/unverified account, sign-in notice for a verified one).
    """
    csrf_error = _csrf_failed(request)
    if csrf_error:
        return csrf_error
    email = payload.email.strip().lower()
    if _auth_rate_limited(request, email):
        return _rate_limited_response()
    if not verify_turnstile_token(payload.turnstile_token, client_ip(request)):
        return 400, {
            "code": "CAPTCHA_FAILED",
            "message": "Human verification failed. Please try again.",
        }
    # Validate before the existence branch so the response cannot be used
    # as an oracle for which addresses are registered.
    try:
        validate_password(payload.password)
    except ValidationError as exc:
        return 400, {
            "code": "WEAK_PASSWORD",
            "message": "Password does not meet security requirements.",
            "field_errors": {"password": list(exc.messages)},
        }

    existing = User.objects.filter(email=email).first()
    if existing is None:
        user = User.objects.create_user(
            username=email,
            email=email,
            password=payload.password,
            first_name=payload.full_name.strip(),
        )
        _profile(user)
        send_verification_email(user, payload.locale)
    else:
        # Spend the same password-hashing time as account creation so the
        # response time does not reveal that the address was taken.
        make_password(payload.password)
        # Mail to the owner is additionally capped by the email limiter so
        # repeated attempts cannot flood their inbox.
        if not is_rate_limited(
            "email-addr", email, settings.RATE_LIMIT_EMAIL_PER_HOUR
        ):
            if _profile(existing).email_verified:
                send_existing_account_email(existing, payload.locale)
            else:
                send_verification_email(existing, payload.locale)
    return 201, {
        "code": "REGISTRATION_RECEIVED",
        "message": (
            "If this email can be registered, a confirmation message "
            "is on its way."
        ),
    }


@auth_router.post(
    "/login",
    response={
        200: UserOut,
        400: ErrorResponse,
        401: ErrorResponse,
        403: ErrorResponse,
        429: ErrorResponse,
    },
    operation_id="loginUser",
)
def login_user(request, payload: LoginRequest):
    csrf_error = _csrf_failed(request)
    if csrf_error:
        return csrf_error
    email = payload.email.strip().lower()
    if _auth_rate_limited(request, email):
        return _rate_limited_response()
    if not verify_turnstile_token(payload.turnstile_token, client_ip(request)):
        return 400, {
            "code": "CAPTCHA_FAILED",
            "message": "Human verification failed. Please try again.",
        }
    user = authenticate(request, username=email, password=payload.password)
    if user is None:
        return 401, {
            "code": "INVALID_CREDENTIALS",
            "message": "Invalid email or password.",
        }
    if settings.REQUIRE_EMAIL_VERIFICATION and not _profile(user).email_verified:
        return 403, {
            "code": "EMAIL_NOT_VERIFIED",
            "message": "Verify your email address before signing in.",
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



@auth_router.post(
    "/verify-email",
    response={200: MessageResponse, 400: ErrorResponse, 429: ErrorResponse},
    operation_id="verifyEmail",
)
def verify_email(request, payload: TokenRequest):
    if is_rate_limited("auth-ip", client_ip(request), settings.RATE_LIMIT_AUTH_PER_HOUR):
        return _rate_limited_response()
    data = read_email_verification_token(payload.token)
    user = User.objects.filter(pk=data.get("uid")).first() if data else None
    if user is None or user.email != data.get("email"):
        return 400, {
            "code": "INVALID_TOKEN",
            "message": "This verification link is invalid or has expired.",
        }
    profile = _profile(user)
    if not profile.email_verified:
        profile.email_verified = True
        profile.email_verified_at = timezone.now()
        profile.save(update_fields=["email_verified", "email_verified_at"])
    return 200, {"code": "EMAIL_VERIFIED", "message": "Email address verified."}


@auth_router.post(
    "/resend-verification",
    response={200: MessageResponse, 429: ErrorResponse},
    operation_id="resendVerification",
)
def resend_verification(request, payload: EmailRequest):
    email = payload.email.strip().lower()
    if is_rate_limited(
        "email-ip", client_ip(request), settings.RATE_LIMIT_EMAIL_PER_HOUR
    ) or is_rate_limited("email-addr", email, settings.RATE_LIMIT_EMAIL_PER_HOUR):
        return _rate_limited_response()
    user = User.objects.filter(email=email).first()
    # Always answer the same way so the endpoint cannot enumerate accounts.
    if user is not None and not _profile(user).email_verified:
        send_verification_email(user, payload.locale)
    return 200, {
        "code": "VERIFICATION_SENT",
        "message": "If that account needs verification, an email is on its way.",
    }


@auth_router.post(
    "/password-reset",
    response={200: MessageResponse, 429: ErrorResponse},
    operation_id="requestPasswordReset",
)
def request_password_reset(request, payload: EmailRequest):
    email = payload.email.strip().lower()
    if is_rate_limited(
        "email-ip", client_ip(request), settings.RATE_LIMIT_EMAIL_PER_HOUR
    ) or is_rate_limited("email-addr", email, settings.RATE_LIMIT_EMAIL_PER_HOUR):
        return _rate_limited_response()
    user = User.objects.filter(email=email).first()
    if user is not None and user.has_usable_password():
        send_password_reset_email(user, payload.locale)
    return 200, {
        "code": "RESET_SENT",
        "message": "If that account exists, a reset email is on its way.",
    }


@auth_router.post(
    "/password-reset/confirm",
    response={200: MessageResponse, 400: ErrorResponse, 429: ErrorResponse},
    operation_id="confirmPasswordReset",
)
def confirm_password_reset(request, payload: PasswordResetConfirmRequest):
    if is_rate_limited("auth-ip", client_ip(request), settings.RATE_LIMIT_AUTH_PER_HOUR):
        return _rate_limited_response()
    data = read_password_reset_token(payload.token)
    user = User.objects.filter(pk=data.get("uid")).first() if data else None
    if user is None or not reset_token_matches_user(data, user):
        return 400, {
            "code": "INVALID_TOKEN",
            "message": "This reset link is invalid, used, or has expired.",
        }
    try:
        validate_password(payload.new_password, user=user)
    except ValidationError as exc:
        return 400, {
            "code": "WEAK_PASSWORD",
            "message": "Password does not meet security requirements.",
            "field_errors": {"new_password": list(exc.messages)},
        }
    user.set_password(payload.new_password)
    user.save(update_fields=["password"])
    # Completing a reset also proves control of the mailbox.
    profile = _profile(user)
    if not profile.email_verified:
        profile.email_verified = True
        profile.email_verified_at = timezone.now()
        profile.save(update_fields=["email_verified", "email_verified_at"])
    return 200, {"code": "PASSWORD_RESET", "message": "Password updated."}


@auth_router.delete(
    "/me",
    auth=django_auth,
    response={204: None, 400: ErrorResponse},
    operation_id="deleteAccount",
)
def delete_account(request, payload: DeleteAccountRequest):
    user = request.user
    if user.has_usable_password():
        confirmed = bool(payload.password) and user.check_password(payload.password)
    else:
        confirmed = (payload.confirm_email or "").strip().lower() == user.email
    if not confirmed:
        return 400, {
            "code": "CONFIRMATION_FAILED",
            "message": "Account deletion was not confirmed.",
        }
    # Cascades progress, exam records, certificates, and the profile.
    user.delete()
    logout(request)
    return 204, None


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
    # The state is a login CSRF token; it must die in minutes, not with
    # the (two-week) session.
    request.session["google_oauth_state_ts"] = int(time.time())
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
    state_issued_at = request.session.pop("google_oauth_state_ts", None)
    locale = _safe_locale(request.session.pop("google_oauth_locale", "ar"))
    state_fresh = (
        isinstance(state_issued_at, int)
        and 0 <= int(time.time()) - state_issued_at <= 600
    )

    if error:
        return HttpResponseRedirect(
            f"{settings.FRONTEND_ORIGIN}/{locale}/auth/login?error=google_auth_failed"
        )

    if (
        not state
        or not state_fresh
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

    profile = _profile(user)
    if not profile.email_verified:
        profile.email_verified = True
        profile.email_verified_at = timezone.now()
        profile.save(update_fields=["email_verified", "email_verified_at"])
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
    response={200: CourseProgressOut, 400: ErrorResponse},
    operation_id="getCourseProgress",
)
def get_course_progress(request, course_slug: str):
    if not is_valid_slug(course_slug, 64):
        return _invalid_slug_response()
    # Unknown or untouched courses read as empty progress; no row is
    # created, so probing slugs cannot bloat the database.
    return serialize_course_progress(request.user, course_slug)


@progress_router.post(
    "/{course_slug}/lessons/{lesson_slug}/complete",
    auth=django_auth,
    response={200: CourseProgressOut, 400: ErrorResponse},
    operation_id="completeLesson",
)
def complete_lesson(request, course_slug: str, lesson_slug: str):
    if not is_valid_slug(course_slug, 64) or not is_valid_slug(lesson_slug, 100):
        return _invalid_slug_response()
    progress, _ = CourseProgress.objects.get_or_create(
        user=request.user,
        course_slug=course_slug,
    )
    completed = [
        slug for slug in progress.completed_lessons if isinstance(slug, str)
    ]
    if lesson_slug not in completed:
        if len(completed) >= MAX_COMPLETED_LESSONS:
            return 400, {
                "code": "PROGRESS_LIMIT_REACHED",
                "message": "Completed-lessons limit reached for this course.",
            }
        progress.completed_lessons = [*completed, lesson_slug]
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
    response={
        200: ExamResultOut,
        400: ErrorResponse,
        403: ErrorResponse,
        404: ErrorResponse,
        429: ErrorResponse,
    },
    operation_id="submitModuleExam",
)
def submit_module_exam(
    request, course_slug: str, module_id: str, payload: ExamSubmissionIn
):
    if is_rate_limited(
        "exam-user", str(request.user.pk), settings.RATE_LIMIT_EXAM_PER_HOUR
    ):
        return _rate_limited_response()
    if not is_valid_slug(course_slug, 64) or module_number(module_id) is None:
        return _invalid_slug_response()
    if not exam_is_configured(course_slug, module_id):
        return 404, {
            "code": "EXAM_NOT_FOUND",
            "message": f"No active answer keys configured for {course_slug}/{module_id}.",
        }
    # Sequence lock: earlier modules (module-<n> order) must be passed
    # first, enforced here — not only by the lesson-page UI.
    if unpassed_module_ids(
        request.user, course_slug, before=module_number(module_id)
    ):
        return 403, {
            "code": "MODULE_LOCKED",
            "message": "Pass the earlier module exams before this one.",
        }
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
    response={
        200: FinalExamResultOut,
        400: ErrorResponse,
        403: ErrorResponse,
        404: ErrorResponse,
        429: ErrorResponse,
    },
    operation_id="submitFinalExam",
)
def submit_final_exam(request, course_slug: str, payload: ExamSubmissionIn):
    if is_rate_limited(
        "exam-user", str(request.user.pk), settings.RATE_LIMIT_EXAM_PER_HOUR
    ):
        return _rate_limited_response()
    if not is_valid_slug(course_slug, 64):
        return _invalid_slug_response()
    if not exam_is_configured(course_slug, FINAL_EXAM_KEY):
        return 404, {
            "code": "EXAM_NOT_FOUND",
            "message": (
                f"No active answer keys configured for "
                f"{course_slug}/{FINAL_EXAM_KEY}."
            ),
        }
    # A verifiable certificate must mean the whole course was passed:
    # every active module exam first, only then the final.
    if unpassed_module_ids(request.user, course_slug):
        return 403, {
            "code": "FINAL_EXAM_LOCKED",
            "message": "Pass every module exam before the final exam.",
        }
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
    response={
        200: PublicCertificateOut,
        404: ErrorResponse,
        429: ErrorResponse,
    },
    operation_id="verifyCertificate",
)
def verify_certificate(request, certificate_code: str):
    if is_rate_limited(
        "cert-verify-ip", client_ip(request), settings.RATE_LIMIT_VERIFY_PER_HOUR
    ):
        return _rate_limited_response()
    cert = Certificate.objects.filter(code=certificate_code.strip().upper()).first()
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
