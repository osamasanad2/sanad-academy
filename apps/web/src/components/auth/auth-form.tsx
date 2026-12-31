"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { Button, buttonClassName } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  ApiError,
  apiClient,
  getGoogleAuthStartUrl,
  isApiConfigured,
} from "@/lib/api-client";

type AuthMode = "login" | "register";

type FieldErrors = {
  fullName?: string;
  email?: string;
  password?: string;
};

const emptySubscribe = () => () => {};

function useGoogleAuthErrorParam(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () =>
      new URLSearchParams(window.location.search).get("error") ===
      "google_auth_failed",
    () => false,
  );
}

function GoogleLogoIcon() {
  return (
    <svg aria-hidden="true" className="size-5 shrink-0" viewBox="0 0 24 24">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

export function AuthForm({ mode }: { mode: AuthMode }) {
  const t = useTranslations("Auth");
  const locale = useLocale();
  const router = useRouter();
  const isRegister = mode === "register";
  const apiEnabled = isApiConfigured();
  const googleStartUrl = getGoogleAuthStartUrl(locale);
  const hasGoogleError = useGoogleAuthErrorParam();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [verificationNotice, setVerificationNotice] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const visibleFormError =
    formError ?? (hasGoogleError ? t("googleAuthFailedError") : null);

  function validate(): FieldErrors {
    const errors: FieldErrors = {};
    if (isRegister && fullName.trim().length < 2) {
      errors.fullName = t("invalidNameError");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = t("invalidEmailError");
    }
    if (isRegister) {
      if (password.length < 10) {
        errors.password = t("invalidPasswordError");
      }
    } else if (password.length === 0) {
      errors.password = t("missingPasswordError");
    }
    return errors;
  }

  function mapApiError(error: unknown): string {
    if (error instanceof ApiError) {
      if (error.code === "INVALID_CREDENTIALS") {
        return t("invalidCredentialsError");
      }
      if (error.code === "EMAIL_TAKEN") {
        return t("emailTakenError");
      }
      if (error.code === "WEAK_PASSWORD") {
        return t("weakPasswordError");
      }
      if (error.code === "EMAIL_NOT_VERIFIED") {
        return t("emailNotVerifiedError");
      }
      if (error.code === "RATE_LIMITED") {
        return t("rateLimitedError");
      }
    }
    return t("genericError");
  }

  function handleGoogleContinue() {
    if (!googleStartUrl || isSubmitting) {
      return;
    }
    setIsSubmitting(true);
    window.location.assign(googleStartUrl);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!apiEnabled || isSubmitting) {
      return;
    }

    setFormError(null);
    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      if (isRegister) {
        const user = await apiClient.register({
          full_name: fullName.trim(),
          email: email.trim(),
          password,
          locale,
        });
        if (user.email_verification_required) {
          setVerificationNotice(true);
          return;
        }
      } else {
        await apiClient.login({
          email: email.trim(),
          password,
        });
      }
      router.push("/dashboard");
    } catch (error) {
      setFormError(mapApiError(error));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="mx-auto w-full max-w-md p-6 sm:p-8">
      <div className="mb-6 grid gap-2 text-start">
        <h1 className="text-2xl font-bold text-foreground">
          {isRegister ? t("registerTitle") : t("loginTitle")}
        </h1>
        <p className="text-sm text-foreground-subtle">
          {isRegister ? t("registerSubtitle") : t("loginSubtitle")}
        </p>
      </div>

      {!apiEnabled && (
        <div
          className="mb-6 rounded-md border border-border bg-surface-soft p-4 text-sm text-foreground"
          role="status"
        >
          <p className="font-semibold">{t("localModeTitle")}</p>
          <p className="mt-1 text-foreground-subtle">{t("localModeBody")}</p>
          <Link
            className={`${buttonClassName("secondary")} mt-3 w-full`}
            href="/dashboard"
          >
            {t("backToDashboard")}
          </Link>
        </div>
      )}

      <div className="mb-5">
        <Button
          className="w-full justify-center"
          disabled={!apiEnabled || !googleStartUrl || isSubmitting}
          onClick={handleGoogleContinue}
          type="button"
          variant="secondary"
        >
          <GoogleLogoIcon />
          <span>{t("continueWithGoogle")}</span>
        </Button>

        <div className="my-5 flex items-center gap-3 text-xs text-muted">
          <span aria-hidden="true" className="h-px flex-1 bg-border" />
          <span>{t("orContinueWithEmail")}</span>
          <span aria-hidden="true" className="h-px flex-1 bg-border" />
        </div>
      </div>

      <form className="grid gap-4" noValidate onSubmit={handleSubmit}>
        {isRegister && (
          <Input
            autoComplete="name"
            disabled={!apiEnabled || isSubmitting}
            errorMessage={fieldErrors.fullName}
            id="auth-full-name"
            label={t("fullNameLabel")}
            name="fullName"
            onChange={(event) => setFullName(event.target.value)}
            placeholder={t("fullNamePlaceholder")}
            required
            type="text"
            value={fullName}
          />
        )}

        <Input
          autoComplete="email"
          dir="ltr"
          disabled={!apiEnabled || isSubmitting}
          errorMessage={fieldErrors.email}
          id="auth-email"
          label={t("emailLabel")}
          name="email"
          onChange={(event) => setEmail(event.target.value)}
          placeholder={t("emailPlaceholder")}
          required
          type="email"
          value={email}
        />

        <Input
          autoComplete={isRegister ? "new-password" : "current-password"}
          dir="ltr"
          disabled={!apiEnabled || isSubmitting}
          errorMessage={fieldErrors.password}
          helperText={isRegister ? t("passwordHint") : undefined}
          id="auth-password"
          label={t("passwordLabel")}
          name="password"
          onChange={(event) => setPassword(event.target.value)}
          required
          type="password"
          value={password}
        />

        {verificationNotice && (
          <p
            className="rounded-md border border-border bg-surface-soft px-3 py-2 text-sm text-foreground"
            role="status"
          >
            {t("verificationSentNotice")}
          </p>
        )}

        {visibleFormError && (
          <p
            className="rounded-md border border-border bg-surface-soft px-3 py-2 text-sm text-error"
            role="alert"
          >
            {visibleFormError}
          </p>
        )}

        <Button
          className="mt-2 w-full"
          disabled={!apiEnabled || isSubmitting}
          type="submit"
        >
          {isSubmitting
            ? t("submitting")
            : isRegister
              ? t("registerSubmit")
              : t("loginSubmit")}
        </Button>
      </form>

      {!isRegister && (
        <p className="mt-4 text-center text-sm">
          <Link
            className="font-semibold text-primary underline-offset-4 hover:underline"
            href="/auth/forgot-password"
          >
            {t("forgotPasswordLink")}
          </Link>
        </p>
      )}

      <p className="mt-6 text-center text-sm text-foreground-subtle">
        {isRegister ? t("switchToLogin") : t("switchToRegister")}{" "}
        <Link
          className="font-semibold text-primary underline-offset-4 hover:underline"
          href={isRegister ? "/auth/login" : "/auth/register"}
        >
          {isRegister ? t("loginLink") : t("registerLink")}
        </Link>
      </p>
    </Card>
  );
}
