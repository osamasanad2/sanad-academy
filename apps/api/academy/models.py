import uuid

from django.conf import settings
from django.db import models

FINAL_EXAM_KEY = "__final__"


class UserProfile(models.Model):
    """Account state that does not belong on Django's built-in user."""

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="academy_profile",
    )
    email_verified = models.BooleanField(default=False)
    email_verified_at = models.DateTimeField(null=True, blank=True)

    def __str__(self) -> str:
        return f"profile:{self.user_id}"


class CourseProgress(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="course_progress",
    )
    course_slug = models.SlugField(max_length=64)
    completed_lessons = models.JSONField(default=list)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["user", "course_slug"],
                name="unique_user_course_progress",
            )
        ]

    def __str__(self) -> str:
        return f"{self.user_id}:{self.course_slug}"


class ExamRecord(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="exam_records",
    )
    course_slug = models.SlugField(max_length=64)
    module_id = models.CharField(max_length=32)
    best_score = models.PositiveSmallIntegerField(default=0)
    last_score = models.PositiveSmallIntegerField(default=0)
    correct = models.PositiveIntegerField(default=0)
    total = models.PositiveIntegerField(default=1)
    attempts = models.PositiveIntegerField(default=0)
    passed = models.BooleanField(default=False)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["user", "course_slug", "module_id"],
                name="unique_user_course_module_exam",
            )
        ]

    def __str__(self) -> str:
        return f"{self.user_id}:{self.course_slug}:{self.module_id} ({self.best_score}%)"


class Certificate(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    code = models.CharField(max_length=40, unique=True, db_index=True)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="certificates",
    )
    course_slug = models.SlugField(max_length=64)
    course_title_ar = models.CharField(max_length=120)
    course_title_en = models.CharField(max_length=120)
    holder_name = models.CharField(max_length=120)
    score = models.PositiveSmallIntegerField()
    issued_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["user", "course_slug"],
                name="unique_user_course_certificate",
            )
        ]

    def __str__(self) -> str:
        return f"{self.code} ({self.course_slug})"


class QuestionKey(models.Model):
    course_slug = models.SlugField(max_length=64, db_index=True)
    module_id = models.CharField(max_length=32, db_index=True)
    question_id = models.CharField(max_length=120)
    correct_option = models.PositiveSmallIntegerField()
    is_active = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["course_slug", "module_id", "question_id"],
                name="unique_course_module_question_key",
            )
        ]

    def __str__(self) -> str:
        return f"{self.course_slug}:{self.module_id}:{self.question_id}"

