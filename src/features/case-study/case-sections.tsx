// Case-study deep dive: one block per `sections` entry, laid out by its `kind` (stats grid,
// numbered steps, data table, bar chart, before/after, image gallery). Server component;
// CountUp is the only client leaf. Bars are static: heights come from the data.
import Image from "next/image";
import type { CaseSection } from "@/content/schemas";
import { CountUp } from "@/components/ui/count-up";
import { TrendingUpIcon } from "@/components/ui/icons";

export interface CaseSectionsCopy {
  takeaway: string;
  openImage: string;
}

const KICKER = "text-kicker uppercase tracking-widest";
const CARD = "rounded-3xl border border-line bg-surface";
const pad = (n: number) => String(n).padStart(2, "0");

const Stats = ({ s }: { s: Extract<CaseSection, { kind: "stats" }> }) => (
  <dl
    className={`grid gap-px overflow-clip rounded-3xl border border-line bg-line sm:grid-cols-2 ${
      s.items.length % 3 === 0 ? "xl:grid-cols-3" : ""
    }`}
  >
    {s.items.map((m) => (
      <div key={m.label} className="flex flex-col-reverse justify-end gap-3 bg-bg p-7 md:p-8">
        <dt className="flex flex-col gap-1">
          <span className="text-lead text-fg">{m.label}</span>
          {m.note && <span className="text-sm text-muted">{m.note}</span>}
        </dt>
        <dd className="font-display text-display-sm font-semibold leading-none tracking-title text-fg">
          <CountUp value={m.value} />
        </dd>
      </div>
    ))}
  </dl>
);

const Steps = ({ s }: { s: Extract<CaseSection, { kind: "steps" }> }) => (
  <ol className={`grid gap-4 md:grid-cols-2 ${s.items.length % 3 === 0 || s.items.length > 4 ? "xl:grid-cols-3" : ""}`}>
    {s.items.map((it, i) => (
      <li
        key={it.title}
        className={`${CARD} relative flex flex-col gap-4 overflow-hidden p-7 transition-colors duration-200 hover:border-line-strong md:p-8`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-line-strong to-transparent" />
        <span
          aria-hidden="true"
          className="inline-flex size-10 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-sm font-semibold tabular-nums text-brand-glow"
        >
          {pad(i + 1)}
        </span>
        <h3 className="font-display text-h3 font-semibold leading-snug text-fg">{it.title}</h3>
        <p className="text-muted">{it.body}</p>
        {it.metric && (
          <p className="mt-auto pt-2">
            <span className="inline-flex rounded-full border border-line-strong bg-surface-glass px-3.5 py-1.5 text-sm font-medium text-fg">
              {it.metric}
            </span>
          </p>
        )}
      </li>
    ))}
  </ol>
);

const Table = ({ s, id }: { s: Extract<CaseSection, { kind: "table" }>; id: string }) => (
  <div className="overflow-x-auto rounded-3xl border border-line [scrollbar-color:var(--line-strong)_transparent] [scrollbar-width:thin]">
    <table aria-labelledby={id} className="w-full min-w-max text-left tabular-nums">
      <thead className="bg-surface">
        <tr>
          {s.columns.map((c) => (
            <th key={c} scope="col" className={`${KICKER} whitespace-nowrap px-5 py-3.5 font-medium text-muted`}>
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {s.rows.map((row) => (
          <tr key={row.join("|")} className="border-t border-line transition-colors duration-200 hover:bg-surface-glass">
            {row.map((cell, i) =>
              i === 0 ? (
                <th key={i} scope="row" className="whitespace-nowrap px-5 py-3.5 font-medium text-fg">
                  {cell}
                </th>
              ) : (
                <td key={i} className={`whitespace-nowrap px-5 py-3.5 ${sign(cell) ? `font-semibold ${VALUE[sign(cell) ?? "none"]}` : "text-muted"}`}>
                  {cell}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
      {s.total && (
        <tfoot className="border-t border-line-strong bg-surface-glass">
          <tr>
            {s.total.map((cell, i) =>
              i === 0 ? (
                <th key={i} scope="row" className="whitespace-nowrap px-5 py-3.5 font-semibold text-fg">
                  {cell}
                </th>
              ) : (
                <td key={i} className={`whitespace-nowrap px-5 py-3.5 font-semibold ${VALUE[sign(cell) ?? "none"]}`}>
                  {cell}
                </td>
              ),
            )}
          </tr>
        </tfoot>
      )}
    </table>
  </div>
);

const Bars = ({ s }: { s: Extract<CaseSection, { kind: "bars" }> }) => {
  const max = Math.max(...s.items.map((b) => b.value)) || 1;
  return (
    <div className={`${CARD} p-6 md:p-8`}>
      {s.legend && (
        <p className="mb-8 flex items-center gap-3 text-sm text-muted">
          <span aria-hidden="true" className="size-3 rounded-sm bg-brand" />
          {s.legend}
        </p>
      )}
      <div className="overflow-x-auto [scrollbar-color:var(--line-strong)_transparent] [scrollbar-width:thin]">
        <ol className="flex h-72 min-w-max items-end gap-2 md:h-80 md:min-w-0 md:gap-3">
          {s.items.map((b) => (
            <li key={b.label} className="flex h-full min-w-14 flex-1 flex-col items-center justify-end gap-2">
              <span className={`text-sm font-semibold tabular-nums ${b.highlight ? "text-fg" : "text-muted"}`}>{b.display}</span>
              {/* Bar track excludes the labels, so the tallest bar never pushes its value out. */}
              <span aria-hidden="true" className="flex w-full flex-1 items-end">
                <span
                  className={`w-full rounded-t-lg ${b.highlight ? "border-t-2 border-brand-glow bg-brand" : "bg-line-strong"}`}
                  style={{ height: `${Math.max((b.value / max) * 100, 1)}%` }}
                />
              </span>
              <span className="whitespace-nowrap text-kicker text-muted">{b.label}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

/** Sign of a delta or cell: "+" is up, "−"/"-" is down, anything else (words, "3.1×") has none. */
const sign = (v: string) => (/^[+↑▲]/.test(v) ? "up" : /^[−-]/.test(v) ? "down" : null);

const CHIP = {
  up: "border-transparent text-success",
  down: "border-brand/40 bg-brand/10 text-brand-glow",
  none: "border-line-strong bg-surface-glass text-muted",
} as const;
const VALUE = { up: "text-success", down: "text-brand-glow", none: "text-fg" } as const;

const DeltaChip = ({ delta }: { delta: string }) => {
  const dir = sign(delta);
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-sm font-semibold tabular-nums ${CHIP[dir ?? "none"]}`}>
      {dir && (
        <svg aria-hidden="true" viewBox="0 0 12 12" className={`size-3 ${dir === "down" ? "rotate-180" : ""}`}>
          <path d="M6 2.5 10 8H2z" fill="currentColor" />
        </svg>
      )}
      {delta}
    </span>
  );
};

const Compare = ({ s }: { s: Extract<CaseSection, { kind: "compare" }> }) => (
  <div className="grid gap-4 xl:grid-cols-2">
    {([s.before, s.after] as const).map((side, i) => (
      <div
        key={side.label}
        className={`relative overflow-hidden rounded-3xl border p-7 md:p-8 ${i ? "border-brand/40 bg-surface-card shadow-card" : "border-line bg-surface"}`}
      >
        {i === 1 && (
          <>
            {/* Brand corner glow + hairline mark the "after" side. Decorative. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-[radial-gradient(circle,var(--brand)_0%,transparent_70%)] opacity-20"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand to-transparent" />
          </>
        )}
        <h3 className={`${KICKER} relative font-semibold ${i ? "text-brand-glow" : "text-muted"}`}>{side.label}</h3>
        <dl className="relative mt-6 flex flex-col">
          {side.rows.map((r) => (
            <div key={r.label} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line py-4">
              <dt className="text-muted">{r.label}</dt>
              <dd className="flex items-center gap-3 text-right">
                <span className={`font-display text-h3 font-semibold tabular-nums ${!i ? (sign(r.value) === "down" ? "text-brand-glow" : "text-fg/70") : VALUE[(r.delta && sign(r.delta)) || "none"]}`}>
                  {r.value}
                </span>
                {r.delta && <DeltaChip delta={r.delta} />}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    ))}
  </div>
);

const Gallery = ({ s, openLabel }: { s: Extract<CaseSection, { kind: "gallery" }>; openLabel: string }) => (
  <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
    {s.images.map((img) => (
      <li key={img.src}>
        <figure className="flex flex-col gap-3">
          <a
            href={img.src}
            target="_blank"
            rel="noopener"
            aria-label={`${openLabel}: ${img.alt}`}
            className="group relative block aspect-4/3 overflow-hidden rounded-2xl border border-line-strong bg-fg transition-colors duration-200 hover:border-brand"
          >
            <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" className="object-contain p-2" />
          </a>
          <figcaption className="text-sm text-muted">{img.caption}</figcaption>
        </figure>
      </li>
    ))}
  </ul>
);

/** Anchor id of deep-dive section `i`; the contents rail links to these. */
export const caseSectionId = (i: number) => `case-section-${i}`;

export const CaseSections = ({ sections, copy }: { sections: CaseSection[]; copy: CaseSectionsCopy }) => (
  <div className="flex flex-col gap-20 md:gap-28">
    {sections.map((s, i) => {
      const id = caseSectionId(i);
      return (
        <section key={s.title} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28">
          <header className="mb-8 flex flex-col gap-4 md:mb-10">
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-fit items-center rounded-full border border-brand/30 bg-brand/10 px-3 text-kicker font-semibold tabular-nums tracking-widest text-brand-glow"
            >
              {pad(i + 1)}
            </span>
            <h2 id={`${id}-title`} className="text-balance font-display text-h2 font-semibold leading-title tracking-title text-fg">
              {s.title}
            </h2>
            {s.intro && <p className="max-w-title text-lead text-muted">{s.intro}</p>}
          </header>

          {s.kind === "stats" && <Stats s={s} />}
          {s.kind === "steps" && <Steps s={s} />}
          {s.kind === "table" && <Table s={s} id={`${id}-title`} />}
          {s.kind === "bars" && <Bars s={s} />}
          {s.kind === "compare" && <Compare s={s} />}
          {s.kind === "gallery" && <Gallery s={s} openLabel={copy.openImage} />}

          {s.takeaway && (
            <aside className="relative mt-5 flex flex-col items-start gap-4 rounded-3xl border border-brand/40 bg-surface-card p-6 text-left shadow-card md:flex-row md:items-center md:gap-6 md:p-7">
              <span
                aria-hidden="true"
                className="relative inline-flex size-11 shrink-0 items-center justify-center rounded-2xl border border-brand/30 bg-brand/10 text-brand-glow"
              >
                <TrendingUpIcon className="size-5" />
              </span>
              <div className="relative">
                <p className={`${KICKER} font-medium text-brand-glow`}>{copy.takeaway}</p>
                <p className="mt-1.5 font-display text-h3 font-medium leading-snug text-fg">{s.takeaway}</p>
              </div>
            </aside>
          )}
        </section>
      );
    })}
  </div>
);
