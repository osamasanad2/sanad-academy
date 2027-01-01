"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ApiError, apiClient, isApiConfigured } from "@/lib/api-client";
import type { PublicCertificateOut } from "@/lib/api-types";

type State =
  | { kind: "idle" }
  | { kind: "working" }
  | { kind: "found"; certificate: PublicCertificateOut }
  | { kind: "not-found" }
  | { kind: "error" };

/**
 * Public certificate verification. Results come only from the server record;
 * when no API is configured this page says so instead of implying validity.
 */
export function VerifyCertificate({ locale }: { locale: string }) {
  const ar = locale === "ar";
  const apiEnabled = isApiConfigured();
  const initialCode = useSyncExternalStore(
    () => () => {},
    () => new URLSearchParams(window.location.search).get("code") ?? "",
    () => "",
  );
  const [codeOverride, setCodeOverride] = useState<string | null>(null);
  const code = codeOverride ?? initialCode;
  const [state, setState] = useState<State>({ kind: "idle" });

  async function verify(rawCode: string) {
    const trimmed = rawCode.trim().toUpperCase();
    if (!trimmed || !apiEnabled) return;
    setState({ kind: "working" });
    try {
      const certificate = await apiClient.verifyCertificate(trimmed);
      setState({ kind: "found", certificate });
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        setState({ kind: "not-found" });
      } else {
        setState({ kind: "error" });
      }
    }
  }

  useEffect(() => {
    if (initialCode && apiEnabled) {
      let cancelled = false;
      apiClient
        .verifyCertificate(initialCode.trim().toUpperCase())
        .then((certificate) => {
          if (!cancelled) setState({ kind: "found", certificate });
        })
        .catch((error: unknown) => {
          if (cancelled) return;
          setState(
            error instanceof ApiError && error.status === 404
              ? { kind: "not-found" }
              : { kind: "error" },
          );
        });
      return () => {
        cancelled = true;
      };
    }
    // Run once on mount for shared verification links.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void verify(code);
  }

  return (
    <Card className="mx-auto w-full max-w-xl p-6 sm:p-8">
      <h1 className="text-2xl font-bold text-foreground">
        {ar ? "التحقق من شهادة" : "Verify a certificate"}
      </h1>
      <p className="mt-2 text-sm leading-7 text-foreground-subtle">
        {ar
          ? "أدخل رمز الشهادة كما هو مطبوع عليها للتحقق من صحتها من سجلات الأكاديمية."
          : "Enter the certificate code exactly as printed to check it against academy records."}
      </p>

      {!apiEnabled ? (
        <p
          className="mt-5 rounded-md border border-border bg-surface-soft p-4 text-sm leading-7 text-foreground"
          role="status"
        >
          {ar
            ? "خدمة التحقق من الشهادات غير متصلة في هذه النسخة حاليًا، ولا يمكن تأكيد صحة أي شهادة من هنا بعد."
            : "Certificate verification is not connected in this deployment yet, so no certificate can be confirmed here."}
        </p>
      ) : (
        <form className="mt-5 grid gap-4" noValidate onSubmit={handleSubmit}>
          <Input
            autoComplete="off"
            dir="ltr"
            id="certificate-code"
            label={ar ? "رمز الشهادة" : "Certificate code"}
            onChange={(event) => setCodeOverride(event.target.value)}
            placeholder="SA-HTML-2026-XXXXXXXX"
            required
            value={code}
          />
          <Button
            className="w-full"
            disabled={state.kind === "working" || !code.trim()}
            type="submit"
          >
            {state.kind === "working"
              ? ar
                ? "جاري التحقق…"
                : "Verifying…"
              : ar
                ? "تحقق"
                : "Verify"}
          </Button>
        </form>
      )}

      {state.kind === "found" && (
        <div
          className="mt-6 rounded-md border border-success/40 bg-success/10 p-5"
          role="status"
        >
          <p className="font-black text-success">
            {ar ? "شهادة صحيحة ومسجلة" : "Valid, recorded certificate"}
          </p>
          <dl className="mt-3 grid gap-2 text-sm text-foreground">
            <div>
              <dt className="font-bold">{ar ? "صاحب الشهادة" : "Holder"}</dt>
              <dd>{state.certificate.holder_name}</dd>
            </div>
            <div>
              <dt className="font-bold">{ar ? "الكورس" : "Course"}</dt>
              <dd>
                {ar
                  ? state.certificate.course_title_ar
                  : state.certificate.course_title_en}
              </dd>
            </div>
            <div>
              <dt className="font-bold">{ar ? "النتيجة" : "Score"}</dt>
              <dd dir="ltr">{state.certificate.score}%</dd>
            </div>
            <div>
              <dt className="font-bold">{ar ? "تاريخ الإصدار" : "Issued"}</dt>
              <dd>
                {new Date(state.certificate.issued_at).toLocaleDateString(
                  ar ? "ar-EG" : "en-GB",
                )}
              </dd>
            </div>
            <div>
              <dt className="font-bold">{ar ? "الرمز" : "Code"}</dt>
              <dd dir="ltr">{state.certificate.code}</dd>
            </div>
          </dl>
        </div>
      )}

      {state.kind === "not-found" && (
        <p className="mt-6 text-sm font-semibold text-error" role="alert">
          {ar
            ? "لا توجد شهادة مسجلة بهذا الرمز."
            : "No recorded certificate matches this code."}
        </p>
      )}
      {state.kind === "error" && (
        <p className="mt-6 text-sm font-semibold text-error" role="alert">
          {ar
            ? "تعذّر التحقق حاليًا. حاول مرة أخرى لاحقًا."
            : "Verification is unavailable right now. Please try again later."}
        </p>
      )}
    </Card>
  );
}
