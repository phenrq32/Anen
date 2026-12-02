import Link from "next/link";
import { ButtonLink, Logo } from "@/components/ui";
import { getPublicEnv } from "@/lib/env";
import { getI18n } from "@/lib/i18n";
import { getSession } from "@/lib/session";

/** Páginas públicas (início, privacidade e termos): abrem sem sessão e sem configuração do Supabase. */
export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const { m } = await getI18n();
  const t = m.legal.nav;
  const session = getPublicEnv() ? await getSession() : null;
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-line">
        <nav className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6" aria-label="ANEN">
          <Link href="/" aria-label={t.home} className="rounded-lg">
            <Logo className="h-7 w-auto" />
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            {session ? (
              <ButtonLink href="/painel">{t.openApp}</ButtonLink>
            ) : (
              <>
                <ButtonLink href="/entrar" variant="ghost">{t.signIn}</ButtonLink>
                <ButtonLink href="/criar-conta">{t.signUp}</ButtonLink>
              </>
            )}
          </div>
        </nav>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>{m.legal.footer}</p>
          <div className="flex gap-5">
            <Link href="/privacidade" className="underline-offset-4 hover:text-paper hover:underline">{t.privacy}</Link>
            <Link href="/termos" className="underline-offset-4 hover:text-paper hover:underline">{t.terms}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
