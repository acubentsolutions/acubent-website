export type Industry = {
  slug: string;
  title: string;
  description: string;
  challenges: string[];
  solutions: string[];
  technologies: string[];
};

export const industries: Industry[] = [
  {
    slug: "healthcare",
    title: "Healthcare",
    description:
      "Secure, compliant software for patient management, telehealth platforms, medical record systems, and healthcare workflow automation.",
    challenges: [
      "Strict data privacy and compliance requirements",
      "Complex interoperability between systems",
      "High availability for critical patient workflows",
    ],
    solutions: [
      "HIPAA-aware architecture patterns",
      "Secure patient data management systems",
      "Telehealth and appointment platforms",
      "Medical document digitization with OCR",
    ],
    technologies: ["ASP.NET Core", "Azure", "SQL Server", "OAuth 2.0", "Tesseract OCR"],
  },
  {
    slug: "insurance",
    title: "Insurance",
    description:
      "Claims processing automation, policy management systems, document intelligence for underwriting, and customer self-service portals.",
    challenges: [
      "High-volume document processing",
      "Complex claims adjudication workflows",
      "Legacy system integration requirements",
    ],
    solutions: [
      "Automated claims processing pipelines",
      "Document intelligence for policy documents",
      "Customer portals with self-service capabilities",
      "Workflow automation for underwriting",
    ],
    technologies: ["ASP.NET Core", "Semantic Kernel", "PdfPig", "PostgreSQL", "Redis"],
  },
  {
    slug: "finance",
    title: "Finance",
    description:
      "Payment systems, financial dashboards, secure transaction processing, and regulatory-compliant fintech applications.",
    challenges: [
      "Transaction security and fraud prevention",
      "Regulatory compliance and audit requirements",
      "Real-time processing at scale",
    ],
    solutions: [
      "Stripe and payment gateway integration",
      "Secure authentication with passkey support",
      "Financial reporting and analytics dashboards",
      "Audit-ready transaction logging",
    ],
    technologies: ["ASP.NET Core", "Stripe", "SQL Server", "Redis", "Azure"],
  },
  {
    slug: "logistics",
    title: "Logistics",
    description:
      "Fleet management, route optimization, real-time tracking systems, and supply chain visibility platforms.",
    challenges: [
      "Real-time data synchronization across systems",
      "Complex multi-party coordination",
      "Mobile-first field operations",
    ],
    solutions: [
      "Real-time tracking and notification systems",
      "Route optimization and dispatch platforms",
      "Mobile-responsive logistics dashboards",
      "API integrations with shipping partners",
    ],
    technologies: ["ASP.NET Core", "React", "Redis", "REST APIs", "Azure"],
  },
  {
    slug: "retail",
    title: "Retail",
    description:
      "E-commerce platforms, inventory management, point-of-sale integrations, and customer experience optimization.",
    challenges: [
      "Omnichannel inventory synchronization",
      "High-traffic e-commerce performance",
      "Customer experience personalization",
    ],
    solutions: [
      "Scalable e-commerce platforms",
      "Inventory and order management systems",
      "Payment processing integration",
      "Customer analytics dashboards",
    ],
    technologies: ["Next.js", "ASP.NET Core", "Stripe", "PostgreSQL", "Redis"],
  },
  {
    slug: "ecommerce",
    title: "E-commerce",
    description:
      "Full-featured online stores, marketplace platforms, and commerce engines with payment, inventory, and fulfillment integration.",
    challenges: [
      "Cart abandonment and conversion optimization",
      "Multi-vendor marketplace complexity",
      "Payment security and PCI considerations",
    ],
    solutions: [
      "Custom e-commerce platform development",
      "Multi-payment gateway integration",
      "Order management and fulfillment systems",
      "Admin dashboards and analytics",
    ],
    technologies: ["Next.js", "ASP.NET Core", "Stripe", "SQL Server", "Vercel"],
  },
  {
    slug: "education",
    title: "Education",
    description:
      "Learning management systems, student portals, assessment platforms, and educational content delivery systems.",
    challenges: [
      "Engaging digital learning experiences",
      "Scalable content delivery",
      "Student progress tracking and analytics",
    ],
    solutions: [
      "Custom LMS platform development",
      "Interactive assessment and quiz systems",
      "Student and admin portals",
      "AI-powered tutoring assistants",
    ],
    technologies: ["Next.js", "ASP.NET Core", "PostgreSQL", "Semantic Kernel", "Azure"],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    description:
      "Production monitoring, quality management systems, supply chain integration, and IoT data processing platforms.",
    challenges: [
      "Legacy shop floor system integration",
      "Real-time production data visibility",
      "Quality compliance documentation",
    ],
    solutions: [
      "Production monitoring dashboards",
      "Quality management workflow systems",
      "ERP integration APIs",
      "Document compliance automation",
    ],
    technologies: ["ASP.NET Core", "Azure IoT", "SQL Server", "REST APIs", "React"],
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    description:
      "Property management platforms, listing portals, tenant management systems, and real estate transaction workflows.",
    challenges: [
      "Complex multi-stakeholder workflows",
      "Document-heavy transaction processes",
      "Mobile access for field agents",
    ],
    solutions: [
      "Property listing and search platforms",
      "Tenant and lease management systems",
      "Document workflow automation",
      "Agent mobile applications",
    ],
    technologies: ["Next.js", "ASP.NET Core", "PostgreSQL", "Azure", "Stripe"],
  },
];

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}
