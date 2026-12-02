import { format, type Messages } from "@anen/i18n";
import { Alert } from "@/components/ui";
import { getLegalEntity, isLegalEntityComplete } from "@/lib/legal";

type Doc = Messages["legal"]["privacy"];

/** Corpo comum da política de privacidade e dos termos: responsável, data e secções. */
export function LegalDocument({ m, doc }: { m: Messages; doc: Doc }) {
  const t = m.legal;
  const entity = getLegalEntity();
  const rows = [
    [t.controller.name, entity.name],
    [t.controller.taxId, entity.taxId],
    [t.controller.address, entity.address],
    [t.controller.email, entity.email],
  ].filter((r): r is [string, string] => Boolean(r[1]));
  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14">
      <header className="flex flex-col gap-3">
        <h1 className="text-[32px] font-extrabold leading-tight tracking-tight sm:text-[40px]">{doc.title}</h1>
        <p className="text-sm text-subtle">{format(t.updated, { date: t.updatedOn })}</p>
        <p className="text-[15px] leading-relaxed text-muted">{doc.intro}</p>
      </header>
      <section aria-labelledby="responsavel" className="rounded-2xl border border-line bg-surface p-5">
        <h2 id="responsavel" className="text-base font-bold">{t.controller.title}</h2>
        {isLegalEntityComplete(entity) ? (
          <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
            {rows.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="text-subtle">{label}</dt>
                <dd className="text-paper">
                  {label === t.controller.email ? <a href={`mailto:${value}`} className="underline underline-offset-4">{value}</a> : value}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <div className="mt-3">
            <Alert tone="info">{t.draftNotice}</Alert>
          </div>
        )}
      </section>
      {doc.sections.map((s) => (
        <section key={s.title} className="flex flex-col gap-3">
          <h2 className="text-xl font-bold">{s.title}</h2>
          {s.body.map((p) => (
            <p key={p} className="text-[15px] leading-relaxed text-muted">{p}</p>
          ))}
        </section>
      ))}
    </article>
  );
}
