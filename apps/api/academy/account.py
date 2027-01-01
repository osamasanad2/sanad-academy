"""Email verification and password-reset tokens and messages.

Tokens are signed with Django's signing framework (keyed by SECRET_KEY) and
carry an expiry. Reset tokens embed a fingerprint of the current password
hash, so a used or superseded link stops working after any password change.
"""

import hashlib
import json
import logging
from urllib.error import URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from django.conf import settings
from django.core import signing
from django.core.mail import send_mail

logger = logging.getLogger(__name__)

VERIFY_SALT = "sanad.email-verify.v1"
RESET_SALT = "sanad.password-reset.v1"
VERIFY_MAX_AGE = 60 * 60 * 24 * 3
RESET_MAX_AGE = 60 * 60


def _password_fingerprint(user) -> str:
    return hashlib.sha256(user.password.encode()).hexdigest()[:16]


def make_email_verification_token(user) -> str:
    return signing.dumps(
        {"uid": user.pk, "email": user.email}, salt=VERIFY_SALT, compress=True
    )


def read_email_verification_token(token: str) -> dict | None:
    try:
        data = signing.loads(token, salt=VERIFY_SALT, max_age=VERIFY_MAX_AGE)
    except signing.BadSignature:
        return None
    return data if isinstance(data, dict) else None


def make_password_reset_token(user) -> str:
    return signing.dumps(
        {"uid": user.pk, "fp": _password_fingerprint(user)},
        salt=RESET_SALT,
        compress=True,
    )


def read_password_reset_token(token: str) -> dict | None:
    try:
        data = signing.loads(token, salt=RESET_SALT, max_age=RESET_MAX_AGE)
    except signing.BadSignature:
        return None
    return data if isinstance(data, dict) else None


def reset_token_matches_user(data: dict, user) -> bool:
    return data.get("uid") == user.pk and data.get("fp") == _password_fingerprint(user)


def _frontend_link(path: str, token: str, locale: str) -> str:
    safe_locale = locale if locale in {"ar", "en"} else "ar"
    return f"{settings.FRONTEND_ORIGIN}/{safe_locale}{path}?token={token}"


def send_verification_email(user, locale: str = "ar") -> None:
    link = _frontend_link(
        "/auth/verify-email", make_email_verification_token(user), locale
    )
    if locale == "en":
        subject = "Verify your Sanad Academy email"
        body = (
            "Welcome to Sanad Academy.\n\n"
            f"Confirm your email address within 3 days:\n{link}\n\n"
            "If you did not create this account, ignore this message."
        )
    else:
        subject = "تأكيد بريدك الإلكتروني في أكاديمية سند"
        body = (
            "أهلًا بك في أكاديمية سند.\n\n"
            f"أكّد بريدك الإلكتروني خلال 3 أيام من هذا الرابط:\n{link}\n\n"
            "إن لم تنشئ هذا الحساب، تجاهل هذه الرسالة."
        )
    try:
        send_mail(subject, body, settings.DEFAULT_FROM_EMAIL, [user.email])
    except Exception:  # noqa: BLE001 - mail failure must not break registration
        logger.warning("Verification email could not be sent.")


def send_existing_account_email(user, locale: str = "ar") -> None:
    """
    Tell the mailbox owner a registration was attempted for their address.

    Registration answers identically whether or not the email is taken, so
    this message — visible only to the owner — is where the truth goes.
    """
    safe_locale = locale if locale in {"ar", "en"} else "ar"
    login_link = f"{settings.FRONTEND_ORIGIN}/{safe_locale}/auth/login"
    reset_link = _frontend_link(
        "/auth/reset-password", make_password_reset_token(user), locale
    )
    if locale == "en":
        subject = "You already have a Sanad Academy account"
        body = (
            "Someone just tried to register a Sanad Academy account with "
            "this email address, but an account already exists.\n\n"
            f"Sign in here: {login_link}\n"
            f"Forgot your password? Set a new one within 1 hour: {reset_link}\n\n"
            "If this was not you, ignore this message; nothing changed."
        )
    else:
        subject = "لديك حساب في أكاديمية سند بالفعل"
        body = (
            "حاول شخص ما للتو إنشاء حساب في أكاديمية سند بهذا البريد "
            "الإلكتروني، لكن الحساب موجود بالفعل.\n\n"
            f"سجّل الدخول من هنا: {login_link}\n"
            f"نسيت كلمة المرور؟ عيّن كلمة جديدة خلال ساعة: {reset_link}\n\n"
            "إن لم تكن أنت، تجاهل هذه الرسالة؛ لم يتغير شيء."
        )
    try:
        send_mail(subject, body, settings.DEFAULT_FROM_EMAIL, [user.email])
    except Exception:  # noqa: BLE001 - never reveal delivery state to callers
        logger.warning("Existing-account email could not be sent.")


def send_password_reset_email(user, locale: str = "ar") -> None:
    link = _frontend_link(
        "/auth/reset-password", make_password_reset_token(user), locale
    )
    if locale == "en":
        subject = "Reset your Sanad Academy password"
        body = (
            "A password reset was requested for your Sanad Academy account.\n\n"
            f"Set a new password within 1 hour:\n{link}\n\n"
            "If you did not request this, ignore this message; "
            "your password stays unchanged."
        )
    else:
        subject = "إعادة تعيين كلمة مرور أكاديمية سند"
        body = (
            "طُلبت إعادة تعيين كلمة مرور حسابك في أكاديمية سند.\n\n"
            f"عيّن كلمة مرور جديدة خلال ساعة واحدة من هذا الرابط:\n{link}\n\n"
            "إن لم تطلب ذلك، تجاهل هذه الرسالة وستبقى كلمة مرورك كما هي."
        )
    try:
        send_mail(subject, body, settings.DEFAULT_FROM_EMAIL, [user.email])
    except Exception:  # noqa: BLE001 - never reveal delivery state to callers
        logger.warning("Password reset email could not be sent.")


def verify_turnstile_token(token: str | None, remote_ip: str) -> bool:
    """True when Turnstile is unconfigured or the token verifies."""
    secret = settings.TURNSTILE_SECRET_KEY
    if not secret:
        return True
    if not token:
        return False
    body = urlencode(
        {"secret": secret, "response": token, "remoteip": remote_ip}
    ).encode()
    request = Request(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        data=body,
        headers={"Content-Type": "application/x-www-form-urlencoded"},
        method="POST",
    )
    try:
        with urlopen(request, timeout=10) as response:
            data = json.loads(response.read().decode("utf-8"))
    except (URLError, ValueError):
        return False
    return data.get("success") is True
