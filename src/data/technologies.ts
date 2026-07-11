export type TechCategory = {
  id: string;
  title: string;
  description: string;
  technologies: {
    name: string;
    description: string;
  }[];
};

export const technologyCategories: TechCategory[] = [
  {
    id: "backend",
    title: "Backend",
    description: "Robust server-side systems built for performance, security, and maintainability.",
    technologies: [
      { name: "ASP.NET Core", description: "High-performance web APIs and MVC applications" },
      { name: "C#", description: "Type-safe, enterprise-grade application development" },
      { name: "Node.js", description: "Event-driven JavaScript runtime for scalable services" },
      { name: "REST APIs", description: "Well-designed API contracts for system integration" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Modern, responsive interfaces engineered for performance and user experience.",
    technologies: [
      { name: "React", description: "Component-based UI development" },
      { name: "Next.js", description: "Full-stack React framework with SSR and SSG" },
      { name: "TypeScript", description: "Type-safe JavaScript for reliable frontends" },
      { name: "Tailwind CSS", description: "Utility-first CSS for consistent design systems" },
    ],
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    description: "Production AI systems with multi-model support and enterprise integration.",
    technologies: [
      { name: "OpenAI", description: "GPT models for conversational AI and content generation" },
      { name: "Azure OpenAI", description: "Enterprise OpenAI deployment on Azure infrastructure" },
      { name: "Google Gemini", description: "Multi-modal AI for diverse application requirements" },
      { name: "Semantic Kernel", description: "Microsoft AI orchestration and plugin framework" },
    ],
  },
  {
    id: "database",
    title: "Databases",
    description: "Relational and in-memory data stores optimized for application requirements.",
    technologies: [
      { name: "SQL Server", description: "Enterprise relational database for .NET applications" },
      { name: "PostgreSQL", description: "Advanced open-source relational database" },
      { name: "MySQL", description: "Widely-deployed relational database system" },
      { name: "Redis", description: "In-memory caching and session management" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud Platforms",
    description: "Cloud-native deployment and infrastructure across major providers.",
    technologies: [
      { name: "Microsoft Azure", description: "Enterprise cloud platform with AI and DevOps services" },
      { name: "Amazon Web Services", description: "Comprehensive cloud infrastructure and services" },
      { name: "Vercel", description: "Frontend-optimized deployment for Next.js applications" },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    description: "Automated pipelines, containerization, and development workflow tooling.",
    technologies: [
      { name: "Docker", description: "Containerization for consistent deployment environments" },
      { name: "GitHub", description: "Version control and collaborative development" },
      { name: "GitHub Actions", description: "CI/CD automation for build, test, and deploy" },
      { name: "CI/CD", description: "Continuous integration and delivery pipelines" },
    ],
  },
  {
    id: "file-processing",
    title: "File Processing",
    description: "Document parsing, OCR, and unstructured data extraction capabilities.",
    technologies: [
      { name: "PdfPig", description: "PDF text and metadata extraction" },
      { name: "OpenXML", description: "Microsoft Word document processing" },
      { name: "EPPlus", description: "Excel spreadsheet reading and writing" },
      { name: "Tesseract OCR", description: "Optical character recognition for images and scans" },
    ],
  },
  {
    id: "security",
    title: "Security & Auth",
    description: "Enterprise authentication, authorization, and security patterns.",
    technologies: [
      { name: "ASP.NET Core Identity", description: "User management and authentication framework" },
      { name: "OAuth 2.0", description: "Secure third-party authentication flows" },
      { name: "Google Sign-In", description: "Social authentication with enhanced security" },
      { name: "Passkeys", description: "Passwordless authentication with biometric support" },
      { name: "Single Sign-On", description: "Unified authentication across applications" },
    ],
  },
  {
    id: "payments",
    title: "Payments",
    description: "Secure payment processing and financial transaction integration.",
    technologies: [
      { name: "Stripe", description: "Payment processing and subscription billing" },
      { name: "Google Pay", description: "Mobile payment integration" },
      { name: "Payment Gateways", description: "Multi-provider payment orchestration" },
    ],
  },
];

export const techStackGrouped = technologyCategories.map((category) => ({
  title: category.title,
  items: category.technologies.map((t) => t.name),
}));

export const techStackAll = [
  ...new Set(technologyCategories.flatMap((c) => c.technologies.map((t) => t.name))),
];
