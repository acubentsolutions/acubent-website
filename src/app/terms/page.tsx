import { createMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/shared/section-header";
import { siteConfig } from "@/lib/site-config";

export const metadata = createMetadata({
  title: "Terms of Service",
  description: "Acubent's terms of service governing the use of our website and services.",
  path: "/terms",
});

export default function TermsPage() {
  const lastUpdated = "July 11, 2025";

  return (
    <>
      <PageHeader
        label="Legal"
        title="Terms of Service"
        description={`Last updated: ${lastUpdated}`}
      />

      <section className="section-padding">
        <div className="container-narrow prose-custom space-y-8 text-muted-foreground leading-relaxed">
          <div>
            <h2 className="font-display text-xl font-bold text-foreground mb-3">Agreement to Terms</h2>
            <p>
              By accessing or using the {siteConfig.name} website, you agree to be bound by these Terms
              of Service. If you do not agree to these terms, please do not use our website.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-foreground mb-3">Services</h2>
            <p>
              {siteConfig.name} provides software engineering, AI solutions, and related technology
              services. Specific terms for service engagements are defined in separate agreements
              between {siteConfig.name} and the client.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-foreground mb-3">Intellectual Property</h2>
            <p>
              All content on this website — including text, graphics, logos, and software — is the
              property of {siteConfig.name} or its content suppliers and is protected by applicable
              intellectual property laws. You may not reproduce, distribute, or create derivative
              works without our written permission.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-foreground mb-3">Limitation of Liability</h2>
            <p>
              {siteConfig.name} shall not be liable for any indirect, incidental, special, consequential,
              or punitive damages arising from your use of this website. Our total liability shall not
              exceed the amount paid by you, if any, for accessing our services.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-foreground mb-3">Governing Law</h2>
            <p>
              These terms shall be governed by and construed in accordance with the laws of India.
              Any disputes shall be subject to the exclusive jurisdiction of the courts in India.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-foreground mb-3">Contact</h2>
            <p>
              For questions about these terms, contact us at{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">
                {siteConfig.email}
              </a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
