import { createMetadata } from "@/lib/metadata";
import { PageHeader, CTASection } from "@/components/shared/section-header";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { ServiceCard } from "@/components/shared/cards";
import { services, serviceCategories } from "@/data/services";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const metadata = createMetadata({
  title: "Services",
  description:
    "Custom software development, AI solutions, enterprise applications, SaaS platforms, cloud engineering, and digital transformation services.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        label="Services"
        title="Engineering services built for production"
        description="From custom software to AI integration and cloud infrastructure — we deliver end-to-end engineering across the full product lifecycle."
      />

      <section className="section-padding">
        <div className="container-wide">
          <Tabs defaultValue="all" className="w-full">
            <FadeIn>
              <TabsList className="mb-8 flex-wrap h-auto gap-1">
                <TabsTrigger value="all">All Services</TabsTrigger>
                {serviceCategories.map((cat) => (
                  <TabsTrigger key={cat.id} value={cat.id}>
                    {cat.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </FadeIn>

            <TabsContent value="all">
              <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service) => (
                  <StaggerItem key={service.slug}>
                    <ServiceCard
                      title={service.title}
                      description={service.shortDescription}
                      href={`/services/${service.slug}`}
                      icon={service.icon}
                    />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </TabsContent>

            {serviceCategories.map((cat) => (
              <TabsContent key={cat.id} value={cat.id}>
                <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {services
                    .filter((s) => s.category === cat.id)
                    .map((service) => (
                      <StaggerItem key={service.slug}>
                        <ServiceCard
                          title={service.title}
                          description={service.shortDescription}
                          href={`/services/${service.slug}`}
                          icon={service.icon}
                        />
                      </StaggerItem>
                    ))}
                </StaggerContainer>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <CTASection
        title="Not sure which service fits your project?"
        description="Describe your challenge and we'll recommend the right approach — no obligation, no generic sales pitch."
        primaryLabel="Discuss Your Project"
        secondaryLabel="View Case Studies"
        secondaryHref="/case-studies"
      />
    </>
  );
}
