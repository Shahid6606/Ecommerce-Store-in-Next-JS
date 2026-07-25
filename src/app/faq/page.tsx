import { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { faqItems } from "@/data/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about AirSound Pro products, shipping, returns, and more.",
};

const categories = [...new Set(faqItems.map((item) => item.category))];

export default function FAQPage() {
  return (
    <>
      <PageHeader
        title="Frequently Asked Questions"
        description="Find answers to common questions about our products and services."
      />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        {categories.map((category) => (
          <div key={category} className="mb-12">
            <h2 className="text-lg font-semibold text-primary mb-4">{category}</h2>
            <Accordion type="single" collapsible>
              {faqItems
                .filter((item) => item.category === category)
                .map((item) => (
                  <AccordionItem key={item.id} value={item.id}>
                    <AccordionTrigger className="text-left">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent>{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
            </Accordion>
          </div>
        ))}

        <div className="mt-12 rounded-2xl border border-border/50 bg-muted/20 p-8 text-center">
          <h3 className="text-lg font-semibold">Still have questions?</h3>
          <p className="mt-2 text-muted-foreground">
            Our support team is ready to help you.
          </p>
          <Button className="mt-4 rounded-full" asChild>
            <Link href="/contact">Contact Support</Link>
          </Button>
        </div>
      </div>
    </>
  );
}
