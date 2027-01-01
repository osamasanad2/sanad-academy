import { setRequestLocale } from "next-intl/server";
import { VerifyCertificate } from "@/components/course/verify-certificate";
import { Container } from "@/components/ui/container";

export default async function VerifyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <Container className="py-12 sm:py-16">
      <VerifyCertificate locale={locale} />
    </Container>
  );
}
