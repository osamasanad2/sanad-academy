import json

from django.contrib.auth import get_user_model
from django.test import TestCase

from academy.models import FINAL_EXAM_KEY, Certificate, QuestionKey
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

    def test_module_exam_api_grades_server_side_and_prevents_cheating(self) -> None:
        self.client.force_login(self.user)
        for idx, correct_opt in enumerate([1, 2, 0, 3, 1], start=1):
            QuestionKey.objects.create(
                course_slug="html",
                module_id="module-1",
                question_id=f"html-m1-q{idx}",
                correct_option=correct_opt,
            )

        # Unconfigured exam returns 404.
        missing = self.client.post(
            "/api/v1/courses/html/modules/module-99/exam/submit",
            data=json.dumps({"answers": [{"question_id": "q1", "selected_option": 0}]}),
            content_type="application/json",
        )
        self.assertEqual(missing.status_code, 404)

        # Duplicate question_id returns 400.
        dup = self.client.post(
            "/api/v1/courses/html/modules/module-1/exam/submit",
            data=json.dumps(
                {
                    "answers": [
                        {"question_id": "html-m1-q1", "selected_option": 1},
                        {"question_id": "html-m1-q1", "selected_option": 1},
                    ]
                }
            ),
            content_type="application/json",
        )
        self.assertEqual(dup.status_code, 400)

        # Unknown question_id returns 400.
        unknown = self.client.post(
            "/api/v1/courses/html/modules/module-1/exam/submit",
            data=json.dumps(
                {"answers": [{"question_id": "not-in-exam", "selected_option": 0}]}
            ),
            content_type="application/json",
        )
        self.assertEqual(unknown.status_code, 400)

        # Submitting only 2 correct answers out of 5 counts as 2/5 (40%) — omitted questions count wrong.
        partial = self.client.post(
            "/api/v1/courses/html/modules/module-1/exam/submit",
            data=json.dumps(
                {
                    "answers": [
                        {"question_id": "html-m1-q1", "selected_option": 1},
                        {"question_id": "html-m1-q2", "selected_option": 2},
                    ]
                }
            ),
            content_type="application/json",
        )
        self.assertEqual(partial.status_code, 200)
        self.assertFalse(partial.json()["passed"])
        self.assertEqual(partial.json()["score"], 40)
        self.assertEqual(partial.json()["total"], 5)

        # Submitting 3/5 correct passes at exactly 60%.
        passed = self.client.post(
            "/api/v1/courses/html/modules/module-1/exam/submit",
            data=json.dumps(
                {
                    "answers": [
                        {"question_id": "html-m1-q1", "selected_option": 1},
                        {"question_id": "html-m1-q2", "selected_option": 2},
                        {"question_id": "html-m1-q3", "selected_option": 0},
                        {"question_id": "html-m1-q4", "selected_option": 0},
                        {"question_id": "html-m1-q5", "selected_option": 0},
                    ]
                }
            ),
            content_type="application/json",
        )
        self.assertEqual(passed.status_code, 200)
        self.assertTrue(passed.json()["passed"])
        self.assertEqual(passed.json()["score"], 60)
        self.assertEqual(passed.json()["attempts"], 2)

    def test_final_exam_api_issues_certificate_on_pass(self) -> None:
        self.client.force_login(self.user)
        for idx in range(1, 3):
            QuestionKey.objects.create(
                course_slug="python",
                module_id=FINAL_EXAM_KEY,
                question_id=f"py-final-q{idx}",
                correct_option=2,
            )

        res = self.client.post(
            "/api/v1/courses/python/final-exam/submit",
            data=json.dumps(
                {
                    "answers": [
                        {"question_id": "py-final-q1", "selected_option": 2},
                        {"question_id": "py-final-q2", "selected_option": 2},
                    ]
                }
            ),
            content_type="application/json",
        )
        self.assertEqual(res.status_code, 200)
        body = res.json()
        self.assertTrue(body["passed"])
        self.assertEqual(body["score"], 100)
        self.assertIsNotNone(body["certificate"])
        self.assertTrue(body["certificate"]["code"].startswith("SA-PYTHON-"))

    def test_seed_question_keys_command_is_idempotent_and_validates(self) -> None:
        import tempfile
        from io import StringIO

        from django.core.management import call_command
        from django.core.management.base import CommandError

        sample = [
            {
                "course_slug": "java",
                "module_id": "module-1",
                "question_id": "java-m1-q1",
                "correct_option": 2,
            },
            {
                "course_slug": "java",
                "module_id": "module-1",
                "question_id": "java-m1-q2",
                "correct_option": 0,
            },
        ]

        with tempfile.NamedTemporaryFile(
            mode="w", suffix=".json", encoding="utf-8"
        ) as handle:
            json.dump(sample, handle)
            handle.flush()

            # Dry run writes nothing.
            out = StringIO()
            call_command("seed_question_keys", handle.name, "--dry-run", stdout=out)
            self.assertEqual(QuestionKey.objects.filter(course_slug="java").count(), 0)

            # First seed creates 2 rows.
            call_command("seed_question_keys", handle.name, stdout=out)
            self.assertEqual(QuestionKey.objects.filter(course_slug="java").count(), 2)

            # Second seed is idempotent (updates rather than duplicates).
            sample[0]["correct_option"] = 1
            handle.seek(0)
            handle.truncate()
            json.dump(sample, handle)
            handle.flush()
            call_command("seed_question_keys", handle.name, stdout=out)
            self.assertEqual(QuestionKey.objects.filter(course_slug="java").count(), 2)
            self.assertEqual(
                QuestionKey.objects.get(question_id="java-m1-q1").correct_option, 1
            )

        with tempfile.NamedTemporaryFile(
            mode="w", suffix=".json", encoding="utf-8"
        ) as dup_handle:
            json.dump([sample[0], sample[0]], dup_handle)
            dup_handle.flush()
            with self.assertRaises(CommandError):
                call_command("seed_question_keys", dup_handle.name, stdout=StringIO())


class GoogleOAuthTests(TestCase):
    def test_google_start_returns_503_when_unconfigured(self) -> None:
        from django.test import override_settings

        with override_settings(
            GOOGLE_OAUTH_CLIENT_ID="",
            GOOGLE_OAUTH_CLIENT_SECRET="",
            GOOGLE_OAUTH_REDIRECT_URI="",
        ):
            res = self.client.get("/api/v1/auth/google/start")
            self.assertEqual(res.status_code, 503)
            self.assertEqual(res.json()["code"], "GOOGLE_AUTH_NOT_CONFIGURED")

    def test_google_start_and_callback_flow_with_state_protection(self) -> None:
        from unittest.mock import patch
        from urllib.parse import parse_qs, urlparse

        from django.test import override_settings

        oauth_settings = dict(
            FRONTEND_ORIGIN="http://localhost:3000",
            GOOGLE_OAUTH_CLIENT_ID="test-client-id",
            GOOGLE_OAUTH_CLIENT_SECRET="test-client-secret",
            GOOGLE_OAUTH_REDIRECT_URI="http://127.0.0.1:8000/api/v1/auth/google/callback",
        )

        with override_settings(**oauth_settings):
            start_res = self.client.get("/api/v1/auth/google/start?locale=ar")
            self.assertEqual(start_res.status_code, 302)
            location = start_res["Location"]
            parsed = urlparse(location)
            self.assertEqual(parsed.netloc, "accounts.google.com")
            state = parse_qs(parsed.query)["state"][0]

            # Wrong state is rejected with 400 (CSRF protection).
            bad_state = self.client.get(
                "/api/v1/auth/google/callback?code=abc&state=tampered"
            )
            self.assertEqual(bad_state.status_code, 400)
            self.assertEqual(bad_state.json()["code"], "INVALID_OAUTH_STATE")

            # Re-start and test unverified email rejection (403).
            start_res_2 = self.client.get("/api/v1/auth/google/start?locale=en")
            state_2 = parse_qs(urlparse(start_res_2["Location"]).query)["state"][0]
            with patch(
                "academy.api.exchange_google_code_for_profile",
                return_value={"email": "unverified@example.com", "email_verified": False},
            ):
                unverified = self.client.get(
                    f"/api/v1/auth/google/callback?code=abc&state={state_2}"
                )
                self.assertEqual(unverified.status_code, 403)
                self.assertEqual(unverified.json()["code"], "UNVERIFIED_GOOGLE_EMAIL")

            # Re-start and complete verified Google login.
            start_res_3 = self.client.get("/api/v1/auth/google/start?locale=ar")
            state_3 = parse_qs(urlparse(start_res_3["Location"]).query)["state"][0]
            with patch(
                "academy.api.exchange_google_code_for_profile",
                return_value={
                    "email": "sara.google@example.com",
                    "email_verified": True,
                    "name": "Sara Al-Mansoor",
                },
            ):
                cb = self.client.get(
                    f"/api/v1/auth/google/callback?code=valid-code&state={state_3}"
                )
                self.assertEqual(cb.status_code, 302)
                self.assertEqual(cb["Location"], "http://localhost:3000/ar/dashboard")

            me = self.client.get("/api/v1/auth/me")
            self.assertEqual(me.status_code, 200)
            self.assertEqual(me.json()["email"], "sara.google@example.com")
            self.assertEqual(me.json()["full_name"], "Sara Al-Mansoor")
            created_user = User.objects.get(email="sara.google@example.com")
            self.assertFalse(created_user.has_usable_password())





class AccountFlowTests(TestCase):
    def _register(self, email="new@example.com"):
        return self.client.post(
            "/api/v1/auth/register",
            data=json.dumps(
                {
                    "full_name": "New Learner",
                    "email": email,
                    "password": "Str0ng-Password-42",
                }
            ),
            content_type="application/json",
        )

    def test_register_sends_verification_and_token_verifies(self) -> None:
        from django.core import mail
        from django.test import override_settings

        from academy.account import make_email_verification_token
        from academy.models import UserProfile

        with override_settings(
            EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend"
        ):
            res = self._register()
            self.assertEqual(res.status_code, 201)
            self.assertFalse(res.json()["email_verified"])
            self.assertEqual(len(mail.outbox), 1)
            self.assertIn("/auth/verify-email?token=", mail.outbox[0].body)

        user = User.objects.get(email="new@example.com")
        token = make_email_verification_token(user)
        bad = self.client.post(
            "/api/v1/auth/verify-email",
            data=json.dumps({"token": token + "x"}),
            content_type="application/json",
        )
        self.assertEqual(bad.status_code, 400)
        ok = self.client.post(
            "/api/v1/auth/verify-email",
            data=json.dumps({"token": token}),
            content_type="application/json",
        )
        self.assertEqual(ok.status_code, 200)
        self.assertTrue(UserProfile.objects.get(user=user).email_verified)

    def test_verification_gate_blocks_login_until_verified(self) -> None:
        from django.test import override_settings

        from academy.account import make_email_verification_token

        with override_settings(REQUIRE_EMAIL_VERIFICATION=True):
            res = self._register("gated@example.com")
            self.assertEqual(res.status_code, 201)
            self.assertTrue(res.json()["email_verification_required"])
            blocked = self.client.post(
                "/api/v1/auth/login",
                data=json.dumps(
                    {"email": "gated@example.com", "password": "Str0ng-Password-42"}
                ),
                content_type="application/json",
            )
            self.assertEqual(blocked.status_code, 403)
            self.assertEqual(blocked.json()["code"], "EMAIL_NOT_VERIFIED")

            user = User.objects.get(email="gated@example.com")
            self.client.post(
                "/api/v1/auth/verify-email",
                data=json.dumps({"token": make_email_verification_token(user)}),
                content_type="application/json",
            )
            allowed = self.client.post(
                "/api/v1/auth/login",
                data=json.dumps(
                    {"email": "gated@example.com", "password": "Str0ng-Password-42"}
                ),
                content_type="application/json",
            )
            self.assertEqual(allowed.status_code, 200)

    def test_password_reset_is_generic_and_token_single_use(self) -> None:
        from django.core import mail
        from django.test import override_settings

        mail.outbox.clear()
        self._register("reset@example.com")
        self.client.logout()
        mail.outbox.clear()
        with override_settings(
            EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend"
        ):
            known = self.client.post(
                "/api/v1/auth/password-reset",
                data=json.dumps({"email": "reset@example.com"}),
                content_type="application/json",
            )
            unknown = self.client.post(
                "/api/v1/auth/password-reset",
                data=json.dumps({"email": "ghost@example.com"}),
                content_type="application/json",
            )
            self.assertEqual(known.status_code, unknown.status_code)
            self.assertEqual(known.json(), unknown.json())
            self.assertEqual(len(mail.outbox), 1)
            token = mail.outbox[0].body.split("token=")[1].split()[0]

        confirm = self.client.post(
            "/api/v1/auth/password-reset/confirm",
            data=json.dumps({"token": token, "new_password": "An0ther-Strong-99"}),
            content_type="application/json",
        )
        self.assertEqual(confirm.status_code, 200)
        reuse = self.client.post(
            "/api/v1/auth/password-reset/confirm",
            data=json.dumps({"token": token, "new_password": "Th1rd-Strong-77"}),
            content_type="application/json",
        )
        self.assertEqual(reuse.status_code, 400)

    def test_delete_account_requires_confirmation_and_cascades(self) -> None:
        self._register("delete@example.com")
        user = User.objects.get(email="delete@example.com")
        record_graded_exam(
            user=user, course_slug="html", module_id=FINAL_EXAM_KEY, correct=9, total=10
        )
        self.assertEqual(Certificate.objects.filter(user=user).count(), 1)

        wrong = self.client.delete(
            "/api/v1/auth/me",
            data=json.dumps({"password": "wrong-password"}),
            content_type="application/json",
        )
        self.assertEqual(wrong.status_code, 400)
        self.assertTrue(User.objects.filter(email="delete@example.com").exists())

        ok = self.client.delete(
            "/api/v1/auth/me",
            data=json.dumps({"password": "Str0ng-Password-42"}),
            content_type="application/json",
        )
        self.assertEqual(ok.status_code, 204)
        self.assertFalse(User.objects.filter(email="delete@example.com").exists())
        self.assertEqual(Certificate.objects.count(), 0)

    def test_login_rate_limit_returns_429(self) -> None:
        from django.core.cache import cache
        from django.test import override_settings

        cache.clear()
        with override_settings(RATE_LIMIT_AUTH_PER_HOUR=3):
            statuses = [
                self.client.post(
                    "/api/v1/auth/login",
                    data=json.dumps(
                        {"email": "nobody@example.com", "password": "whatever-123"}
                    ),
                    content_type="application/json",
                ).status_code
                for _ in range(5)
            ]
        cache.clear()
        self.assertIn(429, statuses)

    def test_readiness_and_cors_preflight(self) -> None:
        ready = self.client.get("/api/v1/health/ready")
        self.assertEqual(ready.status_code, 200)
        preflight = self.client.options(
            "/api/v1/auth/login",
            HTTP_ORIGIN="http://localhost:3000",
            HTTP_ACCESS_CONTROL_REQUEST_METHOD="POST",
            HTTP_ACCESS_CONTROL_REQUEST_HEADERS="content-type,x-csrftoken",
        )
        self.assertEqual(
            preflight.headers.get("Access-Control-Allow-Origin"),
            "http://localhost:3000",
        )
        self.assertEqual(
            preflight.headers.get("Access-Control-Allow-Credentials"), "true"
        )
        evil = self.client.options(
            "/api/v1/auth/login",
            HTTP_ORIGIN="https://evil.example.com",
            HTTP_ACCESS_CONTROL_REQUEST_METHOD="POST",
        )
        self.assertNotEqual(
            evil.headers.get("Access-Control-Allow-Origin"),
            "https://evil.example.com",
        )
