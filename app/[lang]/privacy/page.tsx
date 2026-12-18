import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Policy, { policyMetadata } from "@/components/Policy";
import { getDictionary } from "@/lib/i18n";
import { hasLocale } from "@/lib/i18n/config";

// Privacy policy for this website. Nova's own policy is at /privacy/nova.
export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return policyMetadata(getDictionary(lang).privacy, lang, "/privacy");
}

export default async function Privacy({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <Policy
      doc={dict.privacy}
      dict={dict}
      locale={lang}
      path="/privacy"
      related={{ label: dict.novaPrivacy.title, path: "/privacy/nova" }}
    />
  );
}
