"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import { Link } from "@/i18n/navigation";
import { Button, buttonClassName } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { apiClient, isApiConfigured } from "@/lib/api-client";

type Mode = "verify-email" | "forgot-password" | "reset-password";

function queryParam(name: string): string {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.search).get(name) ?? "";
}

const emptySubscribe = () => () => {};

function useTokenParam(): string {
  return useSyncExternalStore(
    emptySubscribe,
    () => queryParam("token"),
    () => "",
  );
}

/**
 * Email-link landing pages: verify address, request a reset, set a new
 * password. Text is Arabic/English like the certificate surface; other
 * locales fall back to English until these strings are translated.
 */
export function AccountActions({
  mode,
  locale,
}: {
  mode: Mode;
  locale: string;
}) {
  const ar = locale === "ar";
  const apiEnabled = isApiConfigured();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [state, setState] = useState<"idle" | "working" | "done" | "error">(
    "idle",
  );
  const token = useTokenParam();
  const missingToken = mode === "verify-email" && apiEnabled && !token;

  useEffect(() => {
    if (mode !== "verify-email" || !apiEnabled || !token) return;
    let cancelled = false;
    apiClient
      .verifyEmail(token)
      .then(() => {
        if (!cancelled) setState("done");
      })
      .catch(() => {
        if (!cancelled) setState("error");
      });
    return () => {
      cancelled = true;
    };
  }, [mode, apiEnabled, token]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!apiEnabled || state === "working") return;
    setState("working");
    try {
      if (mode === "forgot-password") {
        await apiClient.requestPasswordReset({ email: email.trim(), locale });
      } else if (mode === "reset-password") {
        await apiClient.confirmPasswordReset(token, password);
      }
      setState("done");
    } catch {
      setState("error");
    }
  }

  const title =
    mode === "verify-email"
      ? ar
        ? "تأكيد البريد الإلكتروني"
        : "Verify your email"
      : mode === "forgot-password"
        ? ar
          ? "نسيت كلمة المرور؟"
          : "Forgot your password?"
        : ar
          ? "تعيين كلمة مرور جديدة"
          : "Set a new password";

  const doneMessage =
    mode === "verify-email"
      ? ar
        ? "تم تأكيد بريدك الإلكتروني. يمكنك تسجيل الدخول الآن."
        : "Your email is verified. You can sign in now."
      : mode === "forgot-password"
        ? ar
          ? "إن كان هذا البريد مسجلًا لدينا، فسيصلك رابط إعادة التعيين قريبًا."
          : "If that email is registered, a reset link is on its way."
        : ar
          ? "تم تحديث كلمة المرور. سجّل الدخول بكلمة المرور الجديدة."
          : "Password updated. Sign in with your new password.";

  const errorMessage =
    mode === "verify-email"
      ? ar
        ? "رابط التأكيد غير صالح أو منتهي الصلاحية. اطلب رابطًا جديدًا من صفحة تسجيل الدخول."
        : "This verification link is invalid or expired. Request a new one from the sign-in page."
      : mode === "reset-password"
        ? ar
          ? "رابط إعادة التعيين غير صالح أو مستخدم أو منتهي الصلاحية، أو كلمة المرور ضعيفة."
          : "This reset link is invalid, used, or expired, or the password is too weak."
        : ar
          ? "تعذّر إتمام الطلب. حاول مرة أخرى لاحقًا."
          : "Could not complete the request. Please try again later.";

  return (
    <Card className="mx-auto w-full max-w-md p-6 sm:p-8">
      <h1 className="text-2xl font-bold text-foreground">{title}</h1>

      {!apiEnabled && (
        <p
          className="mt-4 text-sm leading-7 text-foreground-subtle"
          role="status"
        >
          {ar
            ? "خدمة الحسابات غير متصلة في هذه النسخة حاليًا."
            : "Accounts are not connected in this deployment yet."}
        </p>
      )}

      {apiEnabled && state === "done" && (
        <div className="mt-4 grid gap-4">
          <p className="text-sm leading-7 text-foreground" role="status">
            {doneMessage}
          </p>
          <Link className={`${buttonClassName()} w-full`} href="/auth/login">
            {ar ? "تسجيل الدخول" : "Sign in"}
          </Link>
        </div>
      )}

      {apiEnabled && mode === "verify-email" && state !== "done" && (
        <p
          className="mt-4 text-sm leading-7 text-foreground-subtle"
          role={state === "error" || missingToken ? "alert" : "status"}
        >
          {state === "error" || missingToken
            ? errorMessage
            : ar
              ? "جاري تأكيد بريدك الإلكتروني…"
              : "Verifying your email…"}
        </p>
      )}

      {apiEnabled && mode !== "verify-email" && state !== "done" && (
        <form className="mt-5 grid gap-4" noValidate onSubmit={handleSubmit}>
          {mode === "forgot-password" ? (
            <Input
              autoComplete="email"
              dir="ltr"
              id="account-email"
              label={ar ? "البريد الإلكتروني" : "Email"}
              onChange={(event) => setEmail(event.target.value)}
              required
              type="email"
              value={email}
            />
          ) : (
            <Input
              autoComplete="new-password"
              dir="ltr"
              helperText={
                ar
                  ? "استخدم 10 أحرف على الأقل تتضمن أحرفًا وأرقامًا."
                  : "Use at least 10 characters with letters and numbers."
              }
              id="account-new-password"
              label={ar ? "كلمة المرور الجديدة" : "New password"}
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
          )}
          {state === "error" && (
            <p className="text-sm text-error" role="alert">
              {errorMessage}
            </p>
          )}
          <Button
            className="w-full"
            disabled={state === "working"}
            type="submit"
          >
            {state === "working"
              ? ar
                ? "جاري المعالجة…"
                : "Working…"
              : mode === "forgot-password"
                ? ar
                  ? "إرسال رابط إعادة التعيين"
                  : "Send reset link"
                : ar
                  ? "حفظ كلمة المرور الجديدة"
                  : "Save new password"}
          </Button>
        </form>
      )}
    </Card>
  );
}
