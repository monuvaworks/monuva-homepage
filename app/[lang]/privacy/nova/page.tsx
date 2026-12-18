import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Policy, { policyMetadata } from "@/components/Policy";
import { getDictionary } from "@/lib/i18n";
import { hasLocale } from "@/lib/i18n/config";

// Privacy policy for the Nova app: the address to give when registering Nova with other services.
export async function generateMetadata({ params }: PageProps<"/[lang]/privacy/nova">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return policyMetadata(getDictionary(lang).novaPrivacy, lang, "/privacy/nova");
}

export default async function NovaPrivacy({ params }: PageProps<"/[lang]/privacy/nova">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <Policy
      doc={dict.novaPrivacy}
      dict={dict}
      locale={lang}
      path="/privacy/nova"
      related={{ label: dict.privacy.site, path: "/privacy" }}
    />
  );
}
