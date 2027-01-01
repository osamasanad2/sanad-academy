import re
import secrets
from datetime import datetime, timezone

from django.contrib.auth.models import AbstractBaseUser
from django.db import transaction

from academy.models import (
    FINAL_EXAM_KEY,
    Certificate,
    CourseProgress,
    ExamRecord,
    QuestionKey,
)

PASS_THRESHOLD = 60

# Slug shape shared with docs/api-contract/openapi.yaml. Course slugs are
# capped by the model (64); lesson slugs get the contract's 100. Anything
# else is rejected before it can create progress rows or exam records.
_SLUG_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
_MODULE_RE = re.compile(r"^module-([0-9]+)$")
MAX_COMPLETED_LESSONS = 300


def is_valid_slug(value: str, max_length: int) -> bool:
    return len(value) <= max_length and bool(_SLUG_RE.match(value))


def module_number(module_id: str) -> int | None:
    match = _MODULE_RE.match(module_id)
    return int(match.group(1)) if match else None


def active_module_ids(course_slug: str) -> list[str]:
    """Module ids with active answer keys, excluding the final exam."""
    return list(
        QuestionKey.objects.filter(course_slug=course_slug, is_active=True)
        .exclude(module_id=FINAL_EXAM_KEY)
        .values_list("module_id", flat=True)
        .distinct()
    )


def exam_is_configured(course_slug: str, module_id: str) -> bool:
    return QuestionKey.objects.filter(
        course_slug=course_slug, module_id=module_id, is_active=True
    ).exists()


def unpassed_module_ids(
    user: AbstractBaseUser, course_slug: str, before: int | None = None
) -> list[str]:
    """
    Active modules the learner has not passed yet. With ``before`` set, only
    modules ordered earlier than that number count (module sequence lock);
    module ids follow the platform-wide ``module-<n>`` convention, and any
    id outside it only gates the final exam, never the sequence.
    """
    passed = set(
        ExamRecord.objects.filter(
            user=user, course_slug=course_slug, passed=True
        ).values_list("module_id", flat=True)
    )
    locked = []
    for module_id in active_module_ids(course_slug):
        if module_id in passed:
            continue
        if before is not None:
            number = module_number(module_id)
            if number is None or number >= before:
                continue
        locked.append(module_id)
    return locked


class ExamNotConfiguredError(Exception):
    """Raised when no active server-side answer keys exist for an exam."""


class InvalidSubmissionError(Exception):
    """Raised when submitted answers contain duplicates or unknown question IDs."""


COURSE_TITLES: dict[str, tuple[str, str]] = {
    "html": ("تعلم HTML", "Learn HTML"),
    "css": ("تعلم CSS", "Learn CSS"),
    "javascript": ("تعلم JavaScript", "Learn JavaScript"),
    "react": ("React للتطبيقات", "React applications"),
    "python": ("Python للمبتدئين", "Python fundamentals"),
    "angular": ("Angular للمؤسسات", "Angular for applications"),
    "java": ("Java للأنظمة", "Java for systems"),
}


def generate_certificate_code(course_slug: str) -> str:
    year = datetime.now(timezone.utc).year
    token = secrets.token_hex(16).upper()
    prefix = course_slug.upper().replace("-", "")[:6]
    return f"SA-{prefix}-{year}-{token}"


def serialize_course_progress(
    user: AbstractBaseUser, course_slug: str
) -> dict:
    # Read-only: a GET must never create rows for arbitrary slugs.
    progress = CourseProgress.objects.filter(
        user=user,
        course_slug=course_slug,
    ).first()
    exam_records = ExamRecord.objects.filter(
        user=user,
        course_slug=course_slug,
    )
    module_exams: dict[str, dict] = {}
    final_exam: dict | None = None

    for record in exam_records:
        payload = {
            "best_score": record.best_score,
            "last_score": record.last_score,
            "correct": record.correct,
            "total": record.total,
            "attempts": record.attempts,
            "passed": record.passed,
            "updated_at": record.updated_at,
        }
        if record.module_id == FINAL_EXAM_KEY:
            final_exam = payload
        else:
            module_exams[record.module_id] = payload

    return {
        "course_slug": course_slug,
        "completed_lessons": (
            [
                slug
                for slug in progress.completed_lessons
                if isinstance(slug, str)
            ]
            if progress is not None
            else []
        ),
        "module_exams": module_exams,
        "final_exam": final_exam,
    }


def record_graded_exam(
    *,
    user: AbstractBaseUser,
    course_slug: str,
    module_id: str,
    correct: int,
    total: int,
) -> tuple[ExamRecord, Certificate | None]:
    if total <= 0 or not (0 <= correct <= total):
        raise ValueError("Invalid exam score bounds.")

    score = round((correct / total) * 100)
    passed = score >= PASS_THRESHOLD

    with transaction.atomic():
        record, _ = ExamRecord.objects.select_for_update().get_or_create(
            user=user,
            course_slug=course_slug,
            module_id=module_id,
            defaults={"total": total},
        )
        record.last_score = score
        record.best_score = max(record.best_score, score)
        record.correct = correct
        record.total = total
        record.attempts += 1
        record.passed = record.passed or passed
        record.save()

        certificate: Certificate | None = None
        if module_id == FINAL_EXAM_KEY and record.passed:
            title_ar, title_en = COURSE_TITLES.get(
                course_slug, (course_slug, course_slug)
            )
            holder_name = (
                user.get_full_name().strip()
                or getattr(user, "email", "")
                or "Sanad Academy Learner"
            )
            certificate, created = Certificate.objects.get_or_create(
                user=user,
                course_slug=course_slug,
                defaults={
                    "code": generate_certificate_code(course_slug),
                    "course_title_ar": title_ar,
                    "course_title_en": title_en,
                    "holder_name": holder_name,
                    "score": record.best_score,
                },
            )
            if not created and record.best_score > certificate.score:
                certificate.score = record.best_score
                certificate.save(update_fields=["score"])

    return record, certificate


def grade_exam_submission(
    *,
    course_slug: str,
    module_id: str,
    answers: list[tuple[str, int]],
) -> tuple[int, int]:
    """
    Grade submitted (question_id, selected_option) pairs against authoritative
    active QuestionKey records stored server-side. Omitted questions count as incorrect.
    """
    answer_keys = dict(
        QuestionKey.objects.filter(
            course_slug=course_slug,
            module_id=module_id,
            is_active=True,
        ).values_list("question_id", "correct_option")
    )
    if not answer_keys:
        raise ExamNotConfiguredError(
            f"No active answer keys configured for {course_slug}/{module_id}."
        )

    seen_ids: set[str] = set()
    correct = 0
    for question_id, selected_option in answers:
        if question_id in seen_ids:
            raise InvalidSubmissionError(
                f"Duplicate answer submitted for question '{question_id}'."
            )
        if question_id not in answer_keys:
            raise InvalidSubmissionError(
                f"Unknown question_id '{question_id}' for this exam."
            )
        seen_ids.add(question_id)
        if selected_option == answer_keys[question_id]:
            correct += 1

    return correct, len(answer_keys)


GOOGLE_AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth"
GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token"
GOOGLE_USERINFO_URL = "https://openidconnect.googleapis.com/v1/userinfo"


class GoogleOAuthError(Exception):
    """Raised when Google OAuth code exchange or userinfo lookup fails."""


def build_google_authorize_url(
    *,
    client_id: str,
    redirect_uri: str,
    state: str,
) -> str:
    from urllib.parse import urlencode

    params = urlencode(
        {
            "client_id": client_id,
            "redirect_uri": redirect_uri,
            "response_type": "code",
            "scope": "openid email profile",
            "state": state,
            "prompt": "select_account",
        }
    )
    return f"{GOOGLE_AUTH_URL}?{params}"


def exchange_google_code_for_profile(
    *,
    code: str,
    client_id: str,
    client_secret: str,
    redirect_uri: str,
) -> dict:
    """
    Exchange an authorization code server-side for a Google OIDC user profile.
    Never logs or exposes access tokens.
    """
    import json
    from urllib.error import URLError
    from urllib.parse import urlencode
    from urllib.request import Request, urlopen

    token_body = urlencode(
        {
            "code": code,
            "client_id": client_id,
            "client_secret": client_secret,
            "redirect_uri": redirect_uri,
            "grant_type": "authorization_code",
        }
    ).encode("utf-8")

    token_req = Request(
        GOOGLE_TOKEN_URL,
        data=token_body,
        headers={"Content-Type": "application/x-www-form-urlencoded"},
        method="POST",
    )
    try:
        with urlopen(token_req, timeout=10) as resp:
            token_data = json.loads(resp.read().decode("utf-8"))
    except (URLError, ValueError) as exc:
        raise GoogleOAuthError("Failed to exchange Google authorization code.") from exc

    access_token = token_data.get("access_token")
    if not isinstance(access_token, str) or not access_token:
        raise GoogleOAuthError("Google token response did not include an access token.")

    profile_req = Request(
        GOOGLE_USERINFO_URL,
        headers={"Authorization": f"Bearer {access_token}"},
        method="GET",
    )
    try:
        with urlopen(profile_req, timeout=10) as resp:
            profile = json.loads(resp.read().decode("utf-8"))
    except (URLError, ValueError) as exc:
        raise GoogleOAuthError("Failed to fetch Google user profile.") from exc

    if not isinstance(profile, dict):
        raise GoogleOAuthError("Unexpected Google userinfo payload.")
    return profile


