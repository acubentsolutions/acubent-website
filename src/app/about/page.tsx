import { createMetadata } from "@/lib/metadata";
import { PageHeader, CTASection } from "@/components/shared/section-header";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { coreValues } from "@/data/company";
import { siteConfig } from "@/lib/site-config";
import { Badge } from "@/components/ui/badge";

export const metadata = createMetadata({
  title: "About",
  description:
    "Learn about Acubent — our mission, vision, values, and approach to building intelligent software for modern businesses.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About"
        title="Engineering software that creates measurable business value"
        description="Acubent is a premium software engineering company focused on intelligent applications, AI-powered solutions, and enterprise-grade systems."
      />

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <FadeIn>
              <h2 className="font-display text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {siteConfig.mission}
              </p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="font-display text-2xl font-bold mb-4">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {siteConfig.vision}
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section-padding bg-muted/30">
        <div className="container-wide">
          <FadeIn>
            <h2 className="font-display text-3xl font-bold mb-4 text-center">Core Values</h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
              The principles that guide every architectural decision, every line of code, and every client conversation.
            </p>
          </FadeIn>
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value) => (
              <StaggerItem key={value.title}>
                <div className="rounded-xl border border-border/60 bg-card p-6 h-full">
                  <h3 className="font-display text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <FadeIn>
            <h2 className="font-display text-3xl font-bold mb-8">Brand Philosophy</h2>
            <blockquote className="border-l-4 border-primary pl-6 text-xl text-muted-foreground italic leading-relaxed max-w-3xl">
              &ldquo;{siteConfig.philosophy}&rdquo;
            </blockquote>
            <p className="mt-8 text-muted-foreground leading-relaxed max-w-3xl">
              At Acubent, we believe software is more than code — it&apos;s a strategic asset. Every product we build
              should be scalable, secure, maintainable, and focused on delivering measurable business value. We write
              like engineers, not marketers. We compete on quality, not price.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding bg-muted/30">
        <div className="container-wide">
          <FadeIn>
            <h2 className="font-display text-3xl font-bold mb-8 text-center">Global Reach</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <Badge className="mb-3">Phase 1</Badge>
                <p className="font-medium">{siteConfig.markets.phase1.join(", ")}</p>
              </div>
              <div className="text-center">
                <Badge variant="secondary" className="mb-3">Phase 2</Badge>
                <p className="font-medium">{siteConfig.markets.phase2.join(", ")}</p>
              </div>
              <div className="text-center">
                <Badge variant="outline" className="mb-3">Phase 3</Badge>
                <p className="font-medium">{siteConfig.markets.phase3.join(", ")}</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <CTASection
        title="Let's build something meaningful together"
        description="Whether you're launching a new product or modernizing existing systems, we'd like to hear about your engineering challenges."
      />
    </>
  );
}
