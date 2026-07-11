import { createMetadata, faqJsonLd } from "@/lib/metadata";
import { PageHeader, CTASection } from "@/components/shared/section-header";
import { FadeIn } from "@/components/motion/fade-in";
import { faqs } from "@/data/company";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata = createMetadata({
  title: "FAQ",
  description:
    "Frequently asked questions about Acubent's software engineering services, technology stack, process, and how to get started.",
  path: "/faq",
});

export default function FAQPage() {
  const jsonLd = faqJsonLd([...faqs]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader
        label="FAQ"
        title="Common questions about working with us"
        description="Everything you need to know about our services, process, and how we approach software engineering engagements."
      />

      <section className="section-padding">
        <div className="container-narrow">
          <FadeIn>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`item-${index}`}>
                  <AccordionTrigger className="text-left text-base">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-base">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>
        </div>
      </section>

      <CTASection
        title="Still have questions?"
        description="Reach out directly — we respond within one business day."
        primaryLabel="Contact Us"
      />
    </>
  );
}
