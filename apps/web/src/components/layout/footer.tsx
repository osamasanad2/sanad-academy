import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/container";

export async function Footer() {
  const t = await getTranslations("Footer");

  return (
    <footer className="border-t border-border bg-surface py-6">
      <Container>
        <p className="text-sm text-muted">{t("tagline")}</p>
      </Container>
    </footer>
  );
}
