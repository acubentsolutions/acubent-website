export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  tags: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "building-production-ai-with-semantic-kernel",
    title: "Building Production AI with Microsoft Semantic Kernel",
    excerpt:
      "Why Semantic Kernel matters for enterprise AI — and how we use it to build reliable, multi-model AI systems that survive production traffic.",
    content: `Most AI projects die at the prototype stage. The demo works beautifully — a clean chat interface, impressive responses, maybe a file upload feature. Then production arrives: concurrent users, session management, model failover, cost controls, security requirements, and the realization that \`fetch('/api/chat')\` isn't an architecture.

At Acubent, we've standardized on Microsoft Semantic Kernel as our AI orchestration layer. Here's why, and how we use it.

## The Problem with Direct API Integration

Calling OpenAI's API directly works for prototypes. For production systems, you need:

- **Multi-model routing** — Different tasks benefit from different models. Classification might use a fast, cheap model while complex reasoning needs a more capable one.
- **Plugin architecture** — AI assistants need to do things: query databases, call APIs, process files. Semantic Kernel's plugin system provides structured tool use.
- **Prompt management** — System prompts aren't strings in code files. They're versioned, testable configuration.
- **Provider abstraction** — Your client shouldn't care whether you're using OpenAI, Azure OpenAI, or Gemini. The interface should be consistent.

## Our ChatCompletionService Pattern

We've built a reusable ChatCompletionService on Semantic Kernel that provides:

1. A unified interface for chat completions across providers
2. Intelligent model routing based on task type
3. Streaming response support for responsive UX
4. Plugin registration for extending AI capabilities
5. Token usage tracking for cost management

This service powers ChatSphere, our production AI chat platform, and Butler Bot, our service automation assistant.

## Session Memory Architecture

Conversation continuity requires more than sending the last few messages. Our architecture uses IMemoryCache for development and Redis-ready distributed caching for production:

\`\`\`
User Message → Session Cache Lookup → Context Assembly → AI Router → Semantic Kernel → Stream Response → Cache Update
\`\`\`

The session cache stores conversation history, uploaded file context, and user preferences — ensuring the AI has full context without re-processing documents on every message.

## Lessons from Production

Three things we've learned building AI for production:

1. **Streaming is non-negotiable** — Users expect token-by-token responses. Batch responses feel broken in 2024.
2. **File intelligence needs pipelines** — PDF parsing, OCR, and document extraction should happen before the AI sees the content, not during the conversation.
3. **Security can't be an afterthought** — OAuth, passkey support, and identity-ready backends should be in the foundation, not bolted on later.

Semantic Kernel doesn't solve all of these — but it provides the orchestration layer that makes solving them systematically possible.`,
    category: "AI Engineering",
    author: "Acubent Engineering",
    publishedAt: "2024-11-15",
    readTime: "8 min read",
    tags: ["Semantic Kernel", "AI", "ASP.NET Core", "Production AI"],
  },
  {
    slug: "why-we-chose-aspnet-core-for-enterprise",
    title: "Why We Choose ASP.NET Core for Enterprise Software",
    excerpt:
      "Performance benchmarks matter less than maintainability, security, and long-term team productivity. Here's our perspective on backend technology selection.",
    content: `Technology choices generate strong opinions. At Acubent, we primarily build backends with ASP.NET Core and C#. This isn't dogma — it's the result of shipping production systems and learning what matters when software needs to survive years of evolution.

## Performance That Matters

ASP.NET Core consistently ranks among the fastest web frameworks in benchmarks. But raw throughput isn't why we choose it. What matters more:

- **Predictable performance** under load, not just peak benchmarks
- **Efficient memory management** reducing infrastructure costs at scale
- **Built-in async/await** patterns that make I/O-bound operations natural

## Security by Default

Enterprise clients care about security. ASP.NET Core provides:

- Built-in authentication and authorization frameworks
- CSRF protection, HTTPS enforcement, and security headers
- Identity integration with OAuth, OpenID Connect, and passkey support
- Regular security patches through Microsoft's LTS release cycle

We've implemented Google Sign-In, passkey authentication, and SSO for multiple clients — all leveraging ASP.NET Core Identity patterns rather than custom security code.

## Long-Term Maintainability

C#'s strong typing catches errors at compile time, not in production. For teams maintaining software over years:

- Refactoring is safer with IDE support and compiler checks
- NuGet ecosystem provides battle-tested libraries for every domain
- Microsoft's LTS policy gives predictable upgrade paths
- The language evolves thoughtfully without breaking existing code

## When We Choose Differently

We're pragmatic. Node.js makes sense for certain real-time applications. Python fits specific ML pipelines. Next.js is our frontend standard. The backend choice depends on the project's security requirements, team expertise, integration needs, and expected lifespan.

For enterprise applications that need to last — ASP.NET Core is our default recommendation, backed by systems we've built and maintained in production.`,
    category: "Engineering",
    author: "Acubent Engineering",
    publishedAt: "2024-10-28",
    readTime: "6 min read",
    tags: ["ASP.NET Core", "C#", "Enterprise", "Architecture"],
  },
  {
    slug: "document-intelligence-pipeline-design",
    title: "Designing Document Intelligence Pipelines",
    excerpt:
      "How we architect file processing systems that handle PDFs, Word documents, Excel spreadsheets, and images — turning unstructured data into AI-ready context.",
    content: `Document intelligence is one of the most immediately valuable AI applications for businesses. Invoices, contracts, reports, forms — organizations are drowning in unstructured documents that contain critical business data.

We've built document processing pipelines for multiple clients. Here's how we architect them.

## The Processing Pipeline

Every document intelligence system follows the same fundamental flow:

1. **Ingestion** — Upload, API receive, or batch import
2. **Classification** — Determine document type (invoice, contract, form, etc.)
3. **Extraction** — Parse content based on document type
4. **Validation** — Verify extracted data quality
5. **Output** — Structured JSON, database records, or AI context

## Technology Choices

For each format, we use specialized libraries rather than generic parsers:

- **PDF**: UglyToad.PdfPig for text extraction and metadata
- **Word**: DocumentFormat.OpenXml for .docx processing
- **Excel**: EPPlus for spreadsheet data extraction
- **Images**: Tesseract OCR with preprocessing (deskew, denoise, binarize)

## Preprocessing Matters

OCR accuracy depends heavily on image quality. Our preprocessing pipeline:

- Deskew rotated scans
- Remove noise and artifacts
- Binarize for optimal Tesseract input
- Detect and crop document boundaries

Clean preprocessing routinely improves OCR accuracy from 75% to 95%+.

## Feeding AI Context

For AI assistants like ChatSphere, processed documents become conversation context. The pipeline extracts text, structures it, and injects it into the AI's context window — enabling questions like "What was the total on invoice #4521?" without manual data entry.

## Production Considerations

- **Batch vs. real-time**: Design different paths for bulk imports and single uploads
- **Error handling**: Not every document parses cleanly — build retry and manual review queues
- **Storage**: Processed documents and extracted data need lifecycle management
- **Security**: Documents often contain PII — encrypt at rest and in transit

Document intelligence isn't glamorous engineering, but it delivers immediate, measurable business value. Every hour of manual data entry eliminated is an hour redirected to work that actually requires human judgment.`,
    category: "AI Engineering",
    author: "Acubent Engineering",
    publishedAt: "2024-09-12",
    readTime: "7 min read",
    tags: ["OCR", "Document Intelligence", "PdfPig", "AI"],
  },
  {
    slug: "scaling-saas-from-mvp-to-production",
    title: "Scaling SaaS from MVP to Production",
    excerpt:
      "The architectural decisions that matter when your SaaS product goes from first customer to hundreds — multi-tenancy, billing, and infrastructure patterns.",
    content: `Building a SaaS MVP is straightforward. Building a SaaS platform that survives growth is an engineering discipline.

We've helped clients navigate this transition multiple times. These are the architectural decisions that matter most.

## Multi-Tenancy Models

Three approaches, each with trade-offs:

1. **Shared database, shared schema** (tenant_id column) — Simplest, most cost-effective. Works until you need tenant-specific customization or compliance isolation.
2. **Shared database, separate schemas** — Better isolation, moderate complexity. Good for B2B SaaS with compliance requirements.
3. **Separate databases** — Maximum isolation, highest cost. Reserved for enterprise clients with strict data requirements.

We typically start with option 1 and architect migration paths to option 2 as compliance needs emerge.

## Billing Integration

Stripe is our default for subscription billing. Key integration points:

- Subscription lifecycle webhooks (created, updated, cancelled)
- Usage-based billing meters for API products
- Customer portal for self-service plan management
- Invoice generation and tax handling

Build billing logic as a service, not scattered across controllers. Subscription state should be a single source of truth.

## Infrastructure Scaling Patterns

- **Database**: Read replicas before sharding. Connection pooling from day one.
- **Caching**: Redis for sessions, frequently accessed data, and rate limiting.
- **CDN**: Static assets and API responses where appropriate.
- **Background jobs**: Queue-based processing for emails, reports, and data imports.

## The MVP Trap

The most common mistake: building MVP features without production foundations. Even at MVP stage, implement:

- Proper authentication and authorization
- Structured logging and error tracking
- Database migrations (not manual schema changes)
- Environment separation (dev, staging, production)
- Basic monitoring and alerting

These aren't "nice to have" — they're the difference between a demo and a product.

The goal isn't to over-engineer the MVP. It's to make architectural choices that don't need to be undone when growth arrives.`,
    category: "SaaS",
    author: "Acubent Engineering",
    publishedAt: "2024-08-05",
    readTime: "9 min read",
    tags: ["SaaS", "Architecture", "Stripe", "Scaling"],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
