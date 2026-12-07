import { aboutPage as copy, clients, officeMarkers as MARKERS, offices, site, stats, team, testimonials, timeline, values } from "@/content";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { CinematicHero } from "@/components/ui/cinematic-hero";
import { Container } from "@/components/ui/container";
import { GlassButton } from "@/components/ui/glass-button";
import { HoverRing } from "@/components/ui/hover-ring";
import { RevealGrid } from "@/components/ui/reveal-grid";
import { Section } from "@/components/ui/section";
import { CtaBand } from "@/features/cta/cta-band";
import { HeroScene } from "@/features/hero-scene/hero-scene";
import { LogoMarquee } from "@/features/logo-marquee/logo-marquee";
import { OfficeMap } from "@/features/office-map/office-map";
import { StatsBento } from "@/features/stats-bento/stats-bento";
import { Team } from "@/features/team/team";
import { Testimonials } from "@/features/testimonials/testimonials";
import { TimelineSection } from "@/features/timeline/timeline-section";
import { ValuesBento } from "@/features/values/values-bento";

// Fail the build (not the page) if a content id drifts.
const must = <T,>(value: T | undefined, what: string): T => {
  if (value === undefined) throw new Error(`about: missing ${what}`);
  return value;
};
const statById = (id: string) => must(stats.find((s) => s.id === id), `stat "${id}"`);

const brands = statById(copy.stats.collabStatId);
const projects = statById(copy.stats.dataStatId);
const countries = statById(copy.stats.reachStatId);
const quote = must(
  testimonials.find((t) => t.name === copy.stats.commitment.quoteAuthor),
  `testimonial "${copy.stats.commitment.quoteAuthor}"`,
);
const sisterTitle = copy.offices.sisterCompany.title.replace("{name}", site.parentCompany.name);
const sisterBody = copy.offices.sisterCompany.body.replace("{name}", site.parentCompany.name);
const sisterLocation = copy.offices.sisterCompany.locationLabel.replace(
  "{address}",
  site.parentCompany.address,
);

const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const AboutView = () => (
  <main id="main">
    <CinematicHero
      eyebrow={copy.hero.eyebrow}
      title={copy.hero.title}
      lead={site.about.story}
      scene={<HeroScene shape="helix" />}
      stats={stats.map((s) => ({ value: s.value, label: s.label }))}
      actions={
        <>
          <GlassButton href={copy.hero.primary.href} withArrow>
            {copy.hero.primary.label}
          </GlassButton>
          <GlassButton href={copy.hero.secondary.href} variant="secondary">
            {copy.hero.secondary.label}
          </GlassButton>
        </>
      }
    />

    <TimelineSection items={timeline} eyebrow={copy.timeline.eyebrow} heading={copy.timeline.heading} />

    <StatsBento
      content={{
        heading: site.about.missionTitle,
        lead: site.about.mission,
        photo: copy.stats.photo,
        collab: { value: brands.value, desc: copy.stats.collabDesc },
        commitment: {
          eyebrow: copy.stats.commitment.eyebrow,
          value: copy.stats.commitment.value,
          quote: quote.quote,
          author: quote.name,
          initials: copy.stats.commitment.initials,
        },
        data: { label: projects.label, value: projects.value, desc: projects.description },
        reach: { label: copy.stats.reachLabel, value: countries.value },
      }}
    />

    <ValuesBento values={values} heading={copy.values.heading} />

    <Section labelledBy="offices-title">
      <Container>
        <AnimatedHeading
          as="h2"
          id="offices-title"
          className="font-display text-display-sm font-semibold leading-title tracking-title text-fg"
        >
          {copy.offices.heading}
        </AnimatedHeading>
        <p className="mt-6 max-w-lead text-lead text-muted">{copy.offices.lead.text}</p>
        <OfficeMap
          className="mx-auto mt-12 max-w-5xl"
          markers={offices.flatMap((o) => (MARKERS[o.countryCode] ? [MARKERS[o.countryCode]] : []))}
        />
        <RevealGrid as="ul" itemAs="li" className="mt-12 grid gap-6 md:grid-cols-3">
          {offices.map((o) => (
            <HoverRing key={o.countryCode} className="h-full rounded-3xl">
              <article className="flex h-full flex-col rounded-3xl border border-line bg-surface-glass p-8 backdrop-blur-md">
                <p className="flex items-center gap-3 text-kicker text-muted">
                  <span aria-hidden="true" className="size-2 rounded-full bg-brand shadow-[0_0_0.5rem_var(--brand-glow)]" />
                  {MARKERS[o.countryCode]?.label ?? o.countryCode}
                </p>
                <h3 className="mt-4 font-display text-h3 font-semibold text-fg">{o.country}</h3>
                <address className="mt-3 not-italic text-muted">{o.address}</address>
                {o.phone && (
                  <p className="mt-auto pt-6">
                    <a
                      href={telHref(o.phone)}
                      className="text-fg transition-colors duration-200 hover:text-brand-glow"
                    >
                      {o.phone}
                    </a>
                  </p>
                )}
              </article>
            </HoverRing>
          ))}
        </RevealGrid>
        <div className="relative mt-10 overflow-hidden rounded-3xl border border-line bg-surface-raised p-8 md:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--brand)_18%,transparent),transparent_70%)] blur-2xl"
          />
          <div className="relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
            <div className="max-w-title-sm">
              <p className="text-kicker uppercase tracking-wider text-brand-glow">
                {copy.offices.sisterCompany.eyebrow}
              </p>
              <h3 className="mt-2 font-display text-h3 font-semibold tracking-title text-fg">
                {sisterTitle}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted">{sisterBody}</p>
            </div>
            <p className="shrink-0 text-xs text-muted md:text-right">{sisterLocation}</p>
          </div>
        </div>
      </Container>
    </Section>

    <LogoMarquee clients={clients} label={copy.clientsLabel} />
    <Testimonials items={testimonials} />
    <Team members={team} heading={copy.team.heading} />
    <CtaBand title={copy.cta.title} body={copy.cta.body} primary={copy.cta.primary} secondary={copy.cta.secondary} />
  </main>
);
