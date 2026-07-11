import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { createMetadata, breadcrumbJsonLd } from "@/lib/metadata";
import { PageHeader } from "@/components/shared/section-header";
import { FadeIn } from "@/components/motion/fade-in";
import { CTASection } from "@/components/shared/section-header";
import { services, getServiceBySlug } from "@/data/services";
import { ServiceIcon } from "@/components/shared/cards";
import { Badge } from "@/components/ui/badge";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return createMetadata({
    title: service.title,
    description: service.shortDescription,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) notFound();

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: service.title, url: `/services/${slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <PageHeader
        label="Service"
        title={service.title}
        description={service.description}
      />

      <section className="section-padding">
        <div className="container-wide">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Services
          </Link>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              <FadeIn>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">The Business Problem</h2>
                  <p className="text-muted-foreground leading-relaxed">{service.problem}</p>
                </div>
              </FadeIn>

              <FadeIn>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">Our Solution</h2>
                  <p className="text-muted-foreground leading-relaxed">{service.solution}</p>
                </div>
              </FadeIn>

              <FadeIn>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">Our Process</h2>
                  <ul className="space-y-3">
                    {service.process.map((step, i) => (
                      <li key={step} className="flex items-start gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                          {i + 1}
                        </span>
                        <span className="text-muted-foreground">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>

              <FadeIn>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">Typical Use Cases</h2>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {service.useCases.map((useCase) => (
                      <li key={useCase} className="flex items-center gap-2 text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                        {useCase}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </div>

            <div className="space-y-6">
              <FadeIn>
                <div className="rounded-xl border border-border/60 bg-card p-6 sticky top-24">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                    <ServiceIcon name={service.icon} className="h-7 w-7" />
                  </div>
                  <h3 className="font-display font-semibold mb-4">Key Benefits</h3>
                  <ul className="space-y-3 mb-6">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <h3 className="font-display font-semibold mb-3">Technologies</h3>
                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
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
        title={`Ready to discuss ${service.title.toLowerCase()}?`}
        description="Tell us about your requirements and we'll provide an honest technical assessment."
      />
    </>
  );
}
