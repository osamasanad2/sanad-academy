from django.contrib.auth import get_user_model
from django.test import TestCase

from academy.models import FINAL_EXAM_KEY, Certificate
from academy.services import PASS_THRESHOLD, record_graded_exam

User = get_user_model()


class ExamGradingAndCertificateTests(TestCase):
    def setUp(self) -> None:
        self.user = User.objects.create_user(
            username="learner@example.com",
            email="learner@example.com",
            password="Str0ngTestPassword!",
            first_name="Amina",
        )

    def test_module_exam_enforces_60_percent_threshold(self) -> None:
        failed_record, cert = record_graded_exam(
            user=self.user,
            course_slug="html",
            module_id="module-1",
            correct=5,
            total=10,
        )
        self.assertFalse(failed_record.passed)
        self.assertEqual(failed_record.best_score, 50)
        self.assertEqual(failed_record.attempts, 1)
        self.assertIsNone(cert)

        passed_record, cert = record_graded_exam(
            user=self.user,
            course_slug="html",
            module_id="module-1",
            correct=6,
            total=10,
        )
        self.assertTrue(passed_record.passed)
        self.assertEqual(passed_record.best_score, PASS_THRESHOLD)
        self.assertEqual(passed_record.attempts, 2)
        self.assertIsNone(cert)

    def test_final_exam_issues_unique_verifiable_certificate(self) -> None:
        record, cert = record_graded_exam(
            user=self.user,
            course_slug="python",
            module_id=FINAL_EXAM_KEY,
            correct=9,
            total=10,
        )
        self.assertTrue(record.passed)
        self.assertIsNotNone(cert)
        assert cert is not None
        self.assertTrue(cert.code.startswith("SA-PYTHON-"))
        self.assertEqual(Certificate.objects.count(), 1)

        response = self.client.get(f"/api/v1/certificates/{cert.code}")
        self.assertEqual(response.status_code, 200)
        body = response.json()
        self.assertTrue(body["valid"])
        self.assertEqual(body["score"], 90)
        # Ensure public verification endpoint never leaks private email addresses.
        self.assertNotIn("email", body)

    def test_health_endpoint(self) -> None:
        response = self.client.get("/api/v1/health")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["status"], "ok")
