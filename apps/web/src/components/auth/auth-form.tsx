"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { Button, buttonClassName } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ApiError, apiClient, isApiConfigured } from "@/lib/api-client";

type AuthMode = "login" | "register";

type FieldErrors = {
  fullName?: string;
  email?: string;
  password?: string;
};

export function AuthForm({ mode }: { mode: AuthMode }) {
  const t = useTranslations("Auth");
  const router = useRouter();
  const isRegister = mode === "register";
  const apiEnabled = isApiConfigured();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
    }
    return t("genericError");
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
        await apiClient.register({
          full_name: fullName.trim(),
          email: email.trim(),
          password,
        });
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

        {formError && (
          <p
            className="rounded-md border border-border bg-surface-soft px-3 py-2 text-sm text-error"
            role="alert"
          >
            {formError}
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
