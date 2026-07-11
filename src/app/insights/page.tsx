import { createMetadata } from "@/lib/metadata";
import { PageHeader, CTASection } from "@/components/shared/section-header";
import { StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { BlogCard } from "@/components/shared/cards";
import { blogPosts } from "@/data/blog";

export const metadata = createMetadata({
  title: "Insights",
  description:
    "Engineering insights from Acubent: AI architecture, ASP.NET Core, document intelligence, SaaS scaling, and production software engineering.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        label="Insights"
        title="Engineering perspectives from the field"
        description="Practical insights on AI architecture, software engineering, and building systems that survive production."
      />

      <section className="section-padding">
        <div className="container-wide">
          <StaggerContainer className="grid md:grid-cols-2 gap-6">
            {blogPosts.map((post) => (
              <StaggerItem key={post.slug}>
                <BlogCard
                  title={post.title}
                  excerpt={post.excerpt}
                  href={`/insights/${post.slug}`}
                  category={post.category}
                  readTime={post.readTime}
                  publishedAt={post.publishedAt}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTASection
        title="Have an engineering challenge to discuss?"
        description="Our insights come from real project experience. Let's talk about yours."
        primaryLabel="Get in Touch"
      />
    </>
  );
}
