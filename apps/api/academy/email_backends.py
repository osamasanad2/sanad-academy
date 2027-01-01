"""HTTPS email backends for Brevo and Resend.

Free Render web services block outbound SMTP ports 25/465/587, so
transactional mail must go through the provider's HTTPS API (port 443).
Both backends use only the standard library and never log API keys or
message bodies.
"""

import json
from email.utils import parseaddr
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from django.conf import settings
from django.core.mail.backends.base import BaseEmailBackend


class _HttpsEmailBackend(BaseEmailBackend):
    api_url = ""
    api_key_setting = ""

    def _headers(self, api_key: str) -> dict[str, str]:
        raise NotImplementedError

    def _payload(self, message) -> dict:
        raise NotImplementedError

    def send_messages(self, email_messages) -> int:
        api_key = getattr(settings, self.api_key_setting, "")
        if not api_key:
            if self.fail_silently:
                return 0
            raise RuntimeError(
                f"{self.api_key_setting} is required for this email provider."
            )
        sent = 0
        for message in email_messages:
            request = Request(
                self.api_url,
                data=json.dumps(self._payload(message)).encode("utf-8"),
                headers=self._headers(api_key),
                method="POST",
            )
            try:
                with urlopen(request, timeout=settings.EMAIL_TIMEOUT) as response:
                    if 200 <= response.status < 300:
                        sent += 1
                    elif not self.fail_silently:
                        raise RuntimeError(
                            f"Email provider returned HTTP {response.status}."
                        )
            except (HTTPError, URLError) as exc:
                if not self.fail_silently:
                    raise RuntimeError("Email provider request failed.") from exc
        return sent


def _sender(message) -> tuple[str, str]:
    name, address = parseaddr(message.from_email or settings.DEFAULT_FROM_EMAIL)
    return name or "Sanad Academy", address


class BrevoEmailBackend(_HttpsEmailBackend):
    api_url = "https://api.brevo.com/v3/smtp/email"
    api_key_setting = "BREVO_API_KEY"

    def _headers(self, api_key: str) -> dict[str, str]:
        return {
            "api-key": api_key,
            "Content-Type": "application/json",
            "Accept": "application/json",
        }

    def _payload(self, message) -> dict:
        name, address = _sender(message)
        return {
            "sender": {"name": name, "email": address},
            "to": [{"email": recipient} for recipient in message.to],
            "subject": message.subject,
            "textContent": message.body,
        }


class ResendEmailBackend(_HttpsEmailBackend):
    api_url = "https://api.resend.com/emails"
    api_key_setting = "RESEND_API_KEY"

    def _headers(self, api_key: str) -> dict[str, str]:
        return {
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        }

    def _payload(self, message) -> dict:
        return {
            "from": message.from_email or settings.DEFAULT_FROM_EMAIL,
            "to": list(message.to),
            "subject": message.subject,
            "text": message.body,
        }
