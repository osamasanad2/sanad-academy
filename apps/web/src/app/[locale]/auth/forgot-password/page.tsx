import { setRequestLocale } from "next-intl/server";
import { AccountActions } from "@/components/auth/account-actions";
import { Container } from "@/components/ui/container";

export default async function ForgotPasswordPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <Container className="py-12 sm:py-16">
      <AccountActions locale={locale} mode="forgot-password" />
    </Container>
  );
}
