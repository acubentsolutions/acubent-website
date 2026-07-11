import { createMetadata } from "@/lib/metadata";
import { PageHeader, CTASection } from "@/components/shared/section-header";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { processSteps } from "@/data/company";
import { Badge } from "@/components/ui/badge";

export const metadata = createMetadata({
  title: "Our Process",
  description:
    "Acubent's software development process: discovery, architecture, development, QA, deployment, and ongoing support.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        label="Our Process"
        title="Transparent delivery from idea to production"
        description="Every engagement follows a structured methodology with clear milestones, documented decisions, and working software at every stage."
      />

      <section className="section-padding">
        <div className="container-wide max-w-4xl">
          <FadeIn>
            <p className="text-lg text-muted-foreground leading-relaxed mb-16 text-center">
              We don&apos;t disappear for months and return with a finished product. Our process is
              collaborative, iterative, and designed to surface risks early while delivering
              measurable progress at every milestone.
            </p>
          </FadeIn>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />
            <StaggerContainer className="space-y-0">
              {processSteps.map((step, index) => (
                <StaggerItem key={step.step}>
                  <div className="relative flex gap-8 pb-12 last:pb-0">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground font-display font-bold text-lg z-10 shadow-soft">
                      {step.step}
                    </div>
                    <div className="flex-1 pt-2">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <h2 className="font-display text-xl font-bold">{step.title}</h2>
                        <Badge variant="muted">{step.duration}</Badge>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                      {index < processSteps.length - 1 && (
                        <div className="mt-6 h-px bg-border/50" />
                      )}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      <section className="section-padding bg-muted/30">
        <div className="container-wide">
          <FadeIn>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <h3 className="font-display text-lg font-semibold mb-2">Transparent Communication</h3>
                <p className="text-sm text-muted-foreground">
                  Weekly updates, documented decisions, and direct access to the engineering team.
                </p>
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold mb-2">Working Software</h3>
                <p className="text-sm text-muted-foreground">
                  Deployable increments at every milestone — not wireframes or slide decks.
                </p>
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold mb-2">Quality Built In</h3>
                <p className="text-sm text-muted-foreground">
                  Code reviews, automated testing, and security checks throughout development.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <CTASection
        title="Ready to start with discovery?"
        description="The first step is understanding your requirements. Let's schedule a conversation."
      />
    </>
  );
}
