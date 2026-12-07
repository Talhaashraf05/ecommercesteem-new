import Image from "next/image";
import { clients, processSteps, stats, visibleServiceGroups, visibleServices } from "@/content";
import { serviceIcon } from "@/components/layout/service-icons";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { ButtonLink } from "@/components/ui/button";
import { CinematicHero } from "@/components/ui/cinematic-hero";
import { Container } from "@/components/ui/container";
import { GlassButton } from "@/components/ui/glass-button";
import { HoverRing } from "@/components/ui/hover-ring";
import { RevealGrid } from "@/components/ui/reveal-grid";
import { Section } from "@/components/ui/section";
import { CtaBand } from "@/features/cta/cta-band";
import { HeroScene } from "@/features/hero-scene/hero-scene";
import { LogoMarquee } from "@/features/logo-marquee/logo-marquee";
import { ProcessSteps } from "@/features/process/process-steps";

const H2 = "font-display text-display-sm font-semibold leading-title tracking-title text-fg";

export const ServicesView = () => (
  <main id="main">
    <CinematicHero
      eyebrow="Services"
      title="Everything your brand needs to grow on Amazon"
      lead="Account management, PPC and listings, run by one team as one growth engine."
      scene={<HeroScene shape="sphere" />}
      stats={stats.map((s) => ({ value: s.value, label: s.label }))}
      actions={
        <>
          <GlassButton href="#all-services" withArrow>
            Explore services
          </GlassButton>
          <GlassButton href="/contact" variant="secondary">
            Book a free audit
          </GlassButton>
        </>
      }
    />

    <div id="all-services">
      {visibleServiceGroups.map((group) => (
        <Section key={group.id} labelledBy={`group-${group.id}`}>
          <Container>
            <p className="mb-4 text-eyebrow font-medium uppercase tracking-wider text-brand-glow">What we run</p>
            <AnimatedHeading as="h2" id={`group-${group.id}`} className={H2}>
              {group.label}
            </AnimatedHeading>
            <RevealGrid as="ul" itemAs="li" className="mt-14 flex flex-col gap-8">
              {visibleServices
                .filter((s) => s.group === group.id)
                .map((s, i) => {
                  const Icon = serviceIcon[s.slug];
                  return (
                    <HoverRing key={s.slug} className="rounded-3xl">
                      <article className="grid overflow-hidden rounded-3xl border border-line bg-surface-glass backdrop-blur-md lg:grid-cols-2">
                        <div className={`relative aspect-3/2 lg:aspect-auto ${i % 2 ? "lg:order-last" : ""}`}>
                          <Image
                            src={s.image}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 45vw, 92vw"
                            className="object-cover"
                          />
                          <span aria-hidden="true" className="absolute inset-0 bg-bg/30" />
                        </div>
                        <div className="flex flex-col p-8 md:p-12">
                          <p className="flex items-center gap-3 text-kicker text-muted">
                            <Icon className="size-5 text-brand" aria-hidden="true" />
                            {String(i + 1).padStart(2, "0")} · {s.tagline}
                          </p>
                          <h3 className="mt-4 font-display text-h3 font-semibold text-fg">{s.name}</h3>
                          <p className="mt-4 text-muted">{s.summary}</p>
                          <ul className="mt-6 flex flex-col gap-3">
                            {s.included.slice(0, 4).map((item) => (
                              <li key={item} className="flex gap-3 text-sm text-fg">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 size-1.5 shrink-0 rounded-full bg-brand shadow-[0_0_0.5rem_var(--brand-glow)]"
                                />
                                {item}
                              </li>
                            ))}
                          </ul>
                          <ul className="mt-6 flex flex-wrap gap-2">
                            {s.tags.map((t) => (
                              <li key={t} className="rounded-full border border-line px-3 py-1 text-kicker text-muted">
                                {t}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-auto flex flex-wrap gap-4 pt-8">
                            <ButtonLink href={`/services/${s.slug}`} withArrow>
                              Learn more
                            </ButtonLink>
                            <ButtonLink href={`/contact?service=${s.slug}`} variant="secondary">
                              Get a quote
                            </ButtonLink>
                          </div>
                        </div>
                      </article>
                    </HoverRing>
                  );
                })}
            </RevealGrid>
          </Container>
        </Section>
      ))}
    </div>

    <Section id="process" labelledBy="process-title" className="pb-8!">
      <ProcessSteps steps={processSteps} />
    </Section>
    <LogoMarquee clients={clients} label="Brands we've grown" />
    <CtaBand
      title="Not sure where to start?"
      body="Book a free audit and we'll show you which channel will move your revenue fastest."
      primary={{ label: "Book a free audit", href: "/contact" }}
      secondary={{ label: "See our work", href: "/work" }}
    />
  </main>
);
