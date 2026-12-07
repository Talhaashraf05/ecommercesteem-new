import { AnimatedHeading } from "@/components/ui/animated-heading";
import { Container } from "@/components/ui/container";
import { RevealGrid } from "@/components/ui/reveal-grid";
import type { ProcessStep } from "@/content/schemas";

import { ProcessCard } from "./process-card";

export const ProcessSteps = ({ steps }: { steps: ProcessStep[] }) => (
  <Container>
    <AnimatedHeading id="process-title" as="h2" className="font-display text-display-sm font-semibold leading-title tracking-title text-fg">
      How we work
    </AnimatedHeading>
    <p className="mt-6 max-w-lead text-lead text-muted">
      A hands-off approach: we audit, plan, create and manage — you watch the numbers.
    </p>
    <RevealGrid as="ol" itemAs="li" className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((s, i) => (
        <ProcessCard key={s.number} step={s} index={i} total={steps.length} />
      ))}
    </RevealGrid>
  </Container>
);
