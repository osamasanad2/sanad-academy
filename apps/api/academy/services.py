import secrets
from datetime import datetime, timezone

from django.contrib.auth.models import AbstractBaseUser
from django.db import transaction

from academy.models import FINAL_EXAM_KEY, Certificate, CourseProgress, ExamRecord

PASS_THRESHOLD = 60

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
    token = secrets.token_hex(4).upper()
    prefix = course_slug.upper().replace("-", "")[:6]
    return f"SA-{prefix}-{year}-{token}"


def serialize_course_progress(
    user: AbstractBaseUser, course_slug: str
) -> dict:
    progress, _ = CourseProgress.objects.get_or_create(
        user=user,
        course_slug=course_slug,
    )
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
        "completed_lessons": list(progress.completed_lessons),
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
