/**
 * Shared chrome for the interior informational pages (admissions, about, faq,
 * contact, legal). The header is solid white and in normal flow on these
 * routes, so pages start with a light `PageHero` band rather than the navy hero
 * the home and programme pages carry. Section matches the programme page's
 * white/chapel rhythm so the whole site reads as one system.
 */

export function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
}) {
  return (
    <section className="border-b border-[color:var(--color-line)] bg-[color:var(--color-chapel)]">
      <div className="mx-auto max-w-[1200px] px-5 pt-16 pb-12">
        {eyebrow ? (
          <p className="mb-3 text-[0.95rem] font-bold tracking-wide text-[color:var(--color-laurel)] uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 style={{ fontSize: "var(--text-display)", lineHeight: 1.04 }}>
          {title}
        </h1>
        {lead ? (
          <p className="mt-5 max-w-[60ch] text-[length:var(--text-lead)] text-[color:var(--color-slate)]">
            {lead}
          </p>
        ) : null}
      </div>
    </section>
  );
}

export function Section({
  title,
  tone = "white",
  children,
}: {
  title?: string;
  tone?: "white" | "chapel";
  children: React.ReactNode;
}) {
  const bg = tone === "chapel" ? "bg-[color:var(--color-chapel)]" : "";
  return (
    <section className={bg}>
      <div className="mx-auto max-w-[1200px] px-5 py-14">
        {title ? <h2 style={{ fontSize: "var(--text-h2)" }}>{title}</h2> : null}
        <div className={title ? "mt-8" : ""}>{children}</div>
      </div>
    </section>
  );
}

/** A small italic note for a value the client has yet to confirm (TODO_CLIENT). */
export function PendingNote({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[color:var(--color-slate)] italic opacity-80">
      {children}
    </span>
  );
}
