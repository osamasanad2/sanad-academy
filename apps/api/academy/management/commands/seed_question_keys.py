import json
from pathlib import Path

from django.core.management.base import BaseCommand, CommandError
from django.db import transaction

from academy.models import QuestionKey


class Command(BaseCommand):
    help = "Idempotently seed authoritative QuestionKey records from a JSON file."

    def add_arguments(self, parser) -> None:
        parser.add_argument(
            "json_file",
            type=str,
            help="Path to a JSON array of {course_slug, module_id, question_id, correct_option, is_active?}.",
        )
        parser.add_argument(
            "--dry-run",
            action="store_true",
            help="Validate entries without writing to the database.",
        )

    def handle(self, *args, **options) -> None:
        path = Path(options["json_file"])
        if not path.is_file():
            raise CommandError(f"File not found: {path}")

        try:
            payload = json.loads(path.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            raise CommandError(f"Invalid JSON: {exc}") from exc

        if not isinstance(payload, list):
            raise CommandError("Expected a JSON array of question key objects.")

        validated: list[dict] = []
        seen: set[tuple[str, str, str]] = set()
        for idx, item in enumerate(payload, start=1):
            if not isinstance(item, dict):
                raise CommandError(f"Entry #{idx} must be a JSON object.")

            course_slug = str(item.get("course_slug", "")).strip()
            module_id = str(item.get("module_id", "")).strip()
            question_id = str(item.get("question_id", "")).strip()
            correct_option = item.get("correct_option")
            is_active = bool(item.get("is_active", True))

            if not course_slug or not module_id or not question_id:
                raise CommandError(
                    f"Entry #{idx} is missing course_slug, module_id, or question_id."
                )
            if (
                not isinstance(correct_option, int)
                or isinstance(correct_option, bool)
                or correct_option < 0
                or correct_option > 10
            ):
                raise CommandError(
                    f"Entry #{idx} has invalid correct_option (must be int 0..10)."
                )

            key = (course_slug, module_id, question_id)
            if key in seen:
                raise CommandError(f"Duplicate key in input file: {key}")
            seen.add(key)

            validated.append(
                {
                    "course_slug": course_slug,
                    "module_id": module_id,
                    "question_id": question_id,
                    "correct_option": correct_option,
                    "is_active": is_active,
                }
            )

        if options["dry_run"]:
            self.stdout.write(
                self.style.SUCCESS(f"Validated {len(validated)} question keys (dry run).")
            )
            return

        created_count = 0
        updated_count = 0
        with transaction.atomic():
            for entry in validated:
                _, created = QuestionKey.objects.update_or_create(
                    course_slug=entry["course_slug"],
                    module_id=entry["module_id"],
                    question_id=entry["question_id"],
                    defaults={
                        "correct_option": entry["correct_option"],
                        "is_active": entry["is_active"],
                    },
                )
                if created:
                    created_count += 1
                else:
                    updated_count += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Seeded {len(validated)} question keys "
                f"(created={created_count}, updated={updated_count})."
            )
        )
