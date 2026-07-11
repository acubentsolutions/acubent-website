import { createMetadata } from "@/lib/metadata";
import { PageHeader, CTASection } from "@/components/shared/section-header";
import { FadeIn } from "@/components/motion/fade-in";
import { industries } from "@/data/industries";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";

export const metadata = createMetadata({
  title: "Industries",
  description:
    "Acubent serves healthcare, insurance, finance, logistics, retail, e-commerce, education, manufacturing, and real estate with tailored software engineering.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        label="Industries"
        title="Domain expertise where compliance and performance matter"
        description="We understand the regulatory, operational, and technical requirements unique to each industry we serve."
      />

      <section className="section-padding">
        <div className="container-wide space-y-16">
          {industries.map((industry, index) => (
            <FadeIn key={industry.slug} delay={index * 0.05}>
              <article id={industry.slug} className="scroll-mt-24">
                <div className="rounded-2xl border border-border/60 bg-card overflow-hidden">
                  <div className="p-8 md:p-10 border-b border-border/60">
                    <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
                      {industry.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed max-w-3xl">
                      {industry.description}
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-8 p-8 md:p-10">
                    <div>
                      <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">
                        Key Challenges
                      </h3>
                      <ul className="space-y-3">
                        {industry.challenges.map((challenge) => (
                          <li key={challenge} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                            {challenge}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">
                        Our Solutions
                      </h3>
                      <ul className="space-y-3">
                        {industry.solutions.map((solution) => (
                          <li key={solution} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            {solution}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="px-8 md:px-10 pb-8 md:pb-10">
                    <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground">
                      Technologies
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {industry.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary">{tech}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      <CTASection
        title="Building for your industry?"
        description="Share your domain requirements and we'll outline how our engineering approach addresses your specific challenges."
      />
    </>
  );
}
