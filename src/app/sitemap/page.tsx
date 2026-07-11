import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/shared/section-header";
import { navLinks, footerLinks } from "@/lib/site-config";
import { services } from "@/data/services";
import { caseStudies } from "@/data/case-studies";
import { blogPosts } from "@/data/blog";

export const metadata = createMetadata({
  title: "Sitemap",
  description: "Complete sitemap of the Acubent website.",
  path: "/sitemap",
});

export default function SitemapPage() {
  const sections = [
    { title: "Main Pages", links: [{ label: "Home", href: "/" }, ...navLinks, { label: "Contact", href: "/contact" }, { label: "FAQ", href: "/faq" }, { label: "Why Acubent", href: "/why-acubent" }] },
    { title: "Services", links: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })) },
    { title: "Case Studies", links: caseStudies.map((c) => ({ label: c.title, href: `/case-studies/${c.slug}` })) },
    { title: "Insights", links: blogPosts.map((p) => ({ label: p.title, href: `/insights/${p.slug}` })) },
    { title: "Legal", links: [...footerLinks.legal] },
  ];

  return (
    <>
      <PageHeader
        label="Sitemap"
        title="Site navigation"
        description="A complete overview of all pages on the Acubent website."
      />

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="font-display text-lg font-semibold mb-4">{section.title}</h2>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
