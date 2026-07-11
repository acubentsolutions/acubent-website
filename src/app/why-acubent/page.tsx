import { createMetadata } from "@/lib/metadata";
import { PageHeader, CTASection } from "@/components/shared/section-header";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { whyAcubent, statistics } from "@/data/company";
import { siteConfig } from "@/lib/site-config";
import { AnimatedCounter } from "@/components/motion/counter";
import { CheckCircle2 } from "lucide-react";

export const metadata = createMetadata({
  title: "Why Acubent",
  description:
    "Why choose Acubent: engineering excellence, AI expertise, full-stack depth, scalable architecture, and long-term partnership focus.",
  path: "/why-acubent",
});

const competitiveAdvantages = [
  "Engineering Quality over outsourcing",
  "Modern Technologies and AI expertise",
  "Performance and Scalability focus",
  "Long-Term Partnership approach",
  "Transparent, honest communication",
  "Production-ready delivery standards",
];

export default function WhyAcubentPage() {
  return (
    <>
      <PageHeader
        label="Why Acubent"
        title="We compete on engineering quality, not price"
        description="Our clients choose us for technical depth, honest delivery, and systems engineered to perform under real-world conditions."
      />

      <section className="section-padding">
        <div className="container-wide">
          <FadeIn>
            <blockquote className="text-2xl md:text-3xl font-display font-semibold text-center max-w-4xl mx-auto leading-relaxed text-balance">
              &ldquo;{siteConfig.usp}&rdquo;
            </blockquote>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding bg-brand-navy text-white">
        <div className="container-wide">
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {statistics.map((stat) => (
              <StaggerItem key={stat.label} className="text-center">
                <div className="font-display text-4xl md:text-5xl font-bold">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-sm text-white/60">{stat.label}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyAcubent.map((item) => (
              <StaggerItem key={item.title}>
                <div className="rounded-xl border border-border/60 bg-card p-6 h-full">
                  <h3 className="font-display text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="section-padding bg-muted/30">
        <div className="container-wide max-w-3xl">
          <FadeIn>
            <h2 className="font-display text-2xl font-bold mb-8 text-center">
              How We Differentiate
            </h2>
            <ul className="space-y-4">
              {competitiveAdvantages.map((advantage) => (
                <li key={advantage} className="flex items-center gap-3 text-muted-foreground">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  {advantage}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      <CTASection
        title="Experience the difference"
        description="Start with a conversation about your engineering challenges. No sales pressure — just an honest technical discussion."
      />
    </>
  );
}
