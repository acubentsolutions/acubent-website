import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createMetadata, breadcrumbJsonLd } from "@/lib/metadata";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { CTASection } from "@/components/shared/section-header";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return createMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/insights/${slug}`,
  });
}

function renderMarkdownContent(content: string) {
  const blocks = content.split("\n\n");

  return blocks.map((block, index) => {
    if (block.startsWith("## ")) {
      return (
        <h2 key={index} className="font-display text-2xl font-bold mt-10 mb-4">
          {block.replace("## ", "")}
        </h2>
      );
    }
    if (block.startsWith("### ")) {
      return (
        <h3 key={index} className="font-display text-xl font-semibold mt-8 mb-3">
          {block.replace("### ", "")}
        </h3>
      );
    }
    if (block.startsWith("```")) {
      const code = block.replace(/```\w*\n?/, "").replace(/```$/, "");
      return (
        <pre
          key={index}
          className="rounded-xl bg-brand-navy text-green-400 p-6 text-sm overflow-x-auto font-mono my-6 leading-relaxed"
        >
          {code}
        </pre>
      );
    }
    if (block.startsWith("1. ") || block.startsWith("- ")) {
      const items = block.split("\n").filter(Boolean);
      const isOrdered = block.startsWith("1.");
      const ListTag = isOrdered ? "ol" : "ul";
      return (
        <ListTag
          key={index}
          className={`my-4 space-y-2 ${isOrdered ? "list-decimal" : "list-disc"} list-inside text-muted-foreground`}
        >
          {items.map((item, i) => (
            <li key={i} className="leading-relaxed">
              {item.replace(/^[\d]+\.\s|^-\s/, "").replace(/\*\*(.*?)\*\*/g, "$1")}
            </li>
          ))}
        </ListTag>
      );
    }
    const formatted = block
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, '<code class="rounded bg-muted px-1.5 py-0.5 text-sm font-mono">$1</code>');

    return (
      <p
        key={index}
        className="text-muted-foreground leading-relaxed my-4"
        dangerouslySetInnerHTML={{ __html: formatted }}
      />
    );
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Insights", url: "/insights" },
    { name: post.title, url: `/insights/${slug}` },
  ]);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: { "@type": "Organization", name: post.author },
    datePublished: post.publishedAt,
    publisher: { "@type": "Organization", name: "Acubent" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="section-padding pt-32">
        <div className="container-narrow">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Insights
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Badge>{post.category}</Badge>
            <span className="text-sm text-muted-foreground">{post.readTime}</span>
            <time className="text-sm text-muted-foreground" dateTime={post.publishedAt}>
              {formatDate(post.publishedAt)}
            </time>
          </div>

          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance mb-6">
            {post.title}
          </h1>

          <p className="text-xl text-muted-foreground leading-relaxed mb-10">{post.excerpt}</p>

          <div className="prose-custom">{renderMarkdownContent(post.content)}</div>

          <div className="mt-12 pt-8 border-t border-border flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline">{tag}</Badge>
            ))}
          </div>
        </div>
      </article>

      <CTASection
        title="Want to discuss this topic?"
        description="Our engineering team applies these principles in every project. Let's talk about your requirements."
        primaryLabel="Contact Us"
      />
    </>
  );
}
