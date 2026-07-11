import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { createMetadata, breadcrumbJsonLd } from "@/lib/metadata";
import { PageHeader } from "@/components/shared/section-header";
import { FadeIn } from "@/components/motion/fade-in";
import { CTASection } from "@/components/shared/section-header";
import { caseStudies, getCaseStudyBySlug } from "@/data/case-studies";
import { Badge } from "@/components/ui/badge";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};

  return createMetadata({
    title: `${study.title} — Case Study`,
    description: study.overview,
    path: `/case-studies/${slug}`,
  });
}

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) notFound();

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Case Studies", url: "/case-studies" },
    { name: study.title, url: `/case-studies/${slug}` },
  ]);

  const sections = [
    { title: "Overview", content: study.overview },
    { title: "The Challenge", content: study.challenge },
    { title: "Our Solution", content: study.solution },
    { title: "Architecture", content: study.architecture, mono: true },
  ];

  const listSections = [
    { title: "Key Features", items: study.features },
    { title: "Business Impact", items: study.businessImpact },
    { title: "Results", items: study.results },
    { title: "Future Scope", items: study.futureScope },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <PageHeader
        label={study.category}
        title={study.title}
        description={study.subtitle}
      />

      <section className="section-padding">
        <div className="container-wide">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Case Studies
          </Link>

          <div className="flex flex-wrap gap-2 mb-12">
            <Badge>{study.category}</Badge>
            <Badge variant="outline">{study.year}</Badge>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              {sections.map((section) => (
                <FadeIn key={section.title}>
                  <div>
                    <h2 className="font-display text-2xl font-bold mb-4">{section.title}</h2>
                    {section.mono ? (
                      <pre className="rounded-xl bg-brand-navy text-green-400 p-6 text-sm overflow-x-auto font-mono leading-relaxed">
                        {section.content}
                      </pre>
                    ) : (
                      <p className="text-muted-foreground leading-relaxed">{section.content}</p>
                    )}
                  </div>
                </FadeIn>
              ))}

              {listSections.map((section) => (
                <FadeIn key={section.title}>
                  <div>
                    <h2 className="font-display text-2xl font-bold mb-4">{section.title}</h2>
                    <ul className="space-y-3">
                      {section.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-muted-foreground">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-1" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeIn>
              ))}
            </div>

            <div>
              <FadeIn>
                <div className="rounded-xl border border-border/60 bg-card p-6 sticky top-24">
                  <h3 className="font-display font-semibold mb-4">Technology Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {study.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">{tech}</Badge>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Interested in a similar solution?"
        description="Tell us about your project requirements and we'll discuss how we can help."
      />
    </>
  );
}
