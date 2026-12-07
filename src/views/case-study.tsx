import Link from "next/link";
import { caseStudies, caseStudyPage as copy, getService } from "@/content";
import type { CaseStudy } from "@/content/schemas";
import { Container } from "@/components/ui/container";
import { CountUp } from "@/components/ui/count-up";
import { Section } from "@/components/ui/section";
import { CaseSections, caseSectionId } from "@/features/case-study/case-sections";
import { CaseToc } from "@/features/case-study/case-toc";
import { NextCase } from "@/features/case-study/next-case";
import { ParallaxHero } from "@/features/case-study/parallax-hero";
import { CtaBand } from "@/features/cta/cta-band";

const KICKER = "text-kicker uppercase tracking-widest text-brand-glow";
const LABEL = "text-kicker font-medium uppercase tracking-widest text-brand-glow";
const CARD = "rounded-3xl border border-line bg-surface";

export const CaseStudyView = ({ study }: { study: CaseStudy }) => {
  const index = caseStudies.findIndex((c) => c.slug === study.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  return (
    <main id="main">
      <ParallaxHero
        image={study.hoverImage ?? study.image}
        alt={`${study.client} case study results`}
        eyebrow={`${study.category} · ${study.year}`}
        title={study.client}
        metric={study.headlineMetric}
        metricLabel={copy.headlineLabel}
      />

      <Section labelledBy="metrics-title" className="!pb-0 !pt-8 md:!pt-12">
        <Container>
          <h2 id="metrics-title" className={KICKER}>
            {copy.metricsHeading}
          </h2>
          <dl className="mt-8 grid gap-px overflow-clip rounded-3xl border border-line bg-line md:grid-cols-3">
            {study.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse justify-end gap-3 bg-bg p-8 md:p-10">
                <dt className="text-lead text-muted">{m.label}</dt>
                <dd className="font-display text-stat font-semibold leading-none tracking-title text-fg">
                  <CountUp value={m.value} />
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section labelledBy="glance-title" className="!pb-0">
        <Container>
          <h2 id="glance-title" className={KICKER}>
            {copy.glance}
          </h2>
          {/* Bento: brand + facts and the challenge on top; what we did and the outcome below. */}
          <div className="mt-8 grid gap-4 lg:grid-cols-12">
            <article className={`${CARD} p-7 md:p-9 lg:col-span-7`}>
              <h3 className={LABEL}>{copy.overview.heading}</h3>
              <p className="mt-4 text-lead text-fg">{study.brand}</p>
              <dl className="mt-8 grid gap-x-8 gap-y-5 border-t border-line pt-6 sm:grid-cols-2">
                {(
                  [
                    [copy.overview.marketplace, study.marketplace],
                    [copy.overview.period, study.period],
                    [copy.overview.category, study.category],
                    [copy.overview.goal, study.goal],
                  ] as const
                ).map(([label, value]) => (
                  <div key={label} className="flex flex-col gap-1.5">
                    <dt className="text-kicker uppercase tracking-widest text-muted">{label}</dt>
                    <dd className="text-fg">{value}</dd>
                  </div>
                ))}
              </dl>
            </article>

            <article className={`${CARD} p-7 md:p-9 lg:col-span-5`}>
              <h3 className={LABEL}>{copy.story.challenge}</h3>
              <p className="mt-4 font-display text-h3 font-medium leading-snug text-fg">{study.challenge}</p>
            </article>

            <article className={`${CARD} p-7 md:p-9 lg:col-span-7`}>
              <h3 className={LABEL}>{copy.story.approach}</h3>
              <ol className="mt-5 flex flex-col">
                {study.approach.map((step, i) => (
                  <li key={step} className="flex gap-4 border-t border-line py-4 first:border-t-0 first:pt-0 last:pb-0">
                    <span aria-hidden="true" className="w-6 shrink-0 pt-0.5 text-sm font-semibold tabular-nums text-brand-glow">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-fg">{step}</span>
                  </li>
                ))}
              </ol>
            </article>

            <article className="relative overflow-hidden rounded-3xl border border-line bg-surface-card p-7 shadow-card md:p-9 lg:col-span-5">
              <h3 className={`relative ${LABEL} !text-success`}>{copy.story.outcome}</h3>
              <p className="relative mt-4 font-display text-h3 font-medium leading-snug text-fg">{study.outcome}</p>
            </article>
          </div>
        </Container>
      </Section>

      <Section labelledBy="breakdown-title">
        <Container>
          <h2 id="breakdown-title" className={KICKER}>
            {copy.breakdown}
          </h2>
          <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-16">
            <div className="hidden lg:block">
              <CaseToc label={copy.toc} items={study.sections.map((s, i) => ({ id: caseSectionId(i), title: s.title }))} />
            </div>
            <CaseSections sections={study.sections} copy={copy.sections} />
          </div>
        </Container>
      </Section>

      <Section labelledBy="services-title" className="!pt-0 !pb-16 md:!pb-20">
        <Container>
          <div className="flex flex-col gap-6 rounded-3xl border border-line bg-surface p-7 md:flex-row md:items-center md:justify-between md:p-9">
            <h2 id="services-title" className={KICKER}>
              {copy.services}
            </h2>
            <ul className="flex flex-wrap gap-3">
              {study.services.map((s) => (
                <li key={s}>
                  <Link
                    href={`/services/${s}`}
                    className="inline-block rounded-full border border-line-strong bg-surface-glass px-5 py-2.5 text-fg transition-colors duration-200 hover:border-fg/60 hover:bg-surface-glass-hover"
                  >
                    {getService(s)?.name ?? s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {next.slug !== study.slug && (
        <NextCase
          slug={next.slug}
          client={next.client}
          metric={next.headlineMetric}
          image={next.hoverImage ?? next.image}
          label={copy.next}
        />
      )}

      <CtaBand title={copy.cta.title} body={copy.cta.body} primary={copy.cta.primary} secondary={copy.cta.secondary} />
    </main>
  );
};
