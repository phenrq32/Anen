import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ConfigMissing } from "@/components/config-missing";
import { ButtonLink } from "@/components/ui";
import { getPublicEnv } from "@/lib/env";
import { getI18n } from "@/lib/i18n";
import { getSession } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return {
    title: { absolute: m.legal.landing.metaTitle },
    description: m.legal.landing.metaDescription,
    robots: { index: true, follow: true },
  };
}

// Ícones de traço (sem emojis), pela ordem de m.legal.landing.features.
const ICONS = [
  "M3 7h18M3 12h18M3 17h12M17 15l2 2 3-4",
  "M4 5h16v15H4zM4 10h16M9 3v4M15 3v4",
  "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  "M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8",
  "M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 6-6s6 2 6 6M16 4a4 4 0 0 1 0 7M18 15c2.5.5 4 2.5 4 6",
  "M4 20V10M10 20V4M16 20v-7M22 20H2",
];

/** Início: visitantes veem a apresentação da ANEN; quem tem sessão segue para o painel (ou para o onboarding). */
export default async function Home() {
  const { m } = await getI18n();
  if (!getPublicEnv()) return <ConfigMissing m={m} />;
  const session = await getSession();
  if (session) redirect(session.profile.onboarded_at ? "/painel" : "/boas-vindas");
  const t = m.legal.landing;
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-4 py-14 sm:px-6 sm:py-20">
      <section className="relative flex flex-col gap-7">
        <svg className="pointer-events-none absolute -right-6 -top-6 hidden w-[380px] opacity-[0.12] md:block" viewBox="0 0 120 104" aria-hidden>
          <polyline points="6,90 36,58 58,76" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="58" y1="76" x2="99" y2="25" stroke="#FF851B" strokeWidth="8" strokeLinecap="round" />
          <polygon points="112,10 106.7,34.5 88.5,18.9" fill="#FF851B" />
        </svg>
        <span className="self-start rounded-full border border-line px-3.5 py-1.5 text-sm text-muted">{t.badge}</span>
        <h1 className="max-w-3xl text-[40px] font-extrabold leading-[1.05] tracking-tight sm:text-[64px]">
          {t.title} <span className="text-brand">{t.titleAccent}</span>
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted">{t.subtitle}</p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/criar-conta" className="h-12 px-6 text-base">{t.cta}</ButtonLink>
          <ButtonLink href="/entrar" variant="secondary" className="h-12 px-6 text-base">{t.signIn}</ButtonLink>
        </div>
      </section>

      <section aria-labelledby="recursos" className="flex flex-col gap-6">
        <h2 id="recursos" className="text-2xl font-bold sm:text-3xl">{t.featuresTitle}</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.map((f, i) => (
            <li key={f.title} className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-graphite">
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="#FF851B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d={ICONS[i] ?? ICONS[0]} />
                </svg>
              </span>
              <h3 className="text-lg font-bold">{f.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-3 rounded-2xl border border-brand/50 bg-surface p-6 lg:col-span-2">
          <h2 className="text-2xl font-bold">{t.aiTitle}</h2>
          <p className="text-[15px] leading-relaxed text-muted">{t.aiText}</p>
        </div>
        <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-6">
          <h2 className="text-2xl font-bold">{t.plansTitle}</h2>
          <p className="text-[15px] leading-relaxed text-muted">{t.plansText}</p>
          <ButtonLink href="/criar-conta" variant="secondary" className="mt-auto self-start">{t.cta}</ButtonLink>
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-2xl border border-line p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-bold">{t.installTitle}</h2>
          <p className="text-[15px] text-muted">{t.installText}</p>
        </div>
        <ButtonLink href="/criar-conta" className="self-start sm:self-auto">{t.cta}</ButtonLink>
      </section>
    </div>
  );
}
