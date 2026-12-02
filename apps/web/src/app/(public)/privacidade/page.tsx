import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n";
import { LegalDocument } from "../legal-document";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return { title: m.legal.privacy.title, robots: { index: true, follow: true } };
}

export default async function PrivacyPage() {
  const { m } = await getI18n();
  return <LegalDocument m={m} doc={m.legal.privacy} />;
}
