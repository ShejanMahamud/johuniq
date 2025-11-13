import { FAQSection } from "@/components/ui/faq";
import { faqsLeft, faqsRight } from "@/lib/data";

export default function FAQ() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <FAQSection
        title="Platform & Product Support"
        subtitle="Frequently Asked Questions"
        description="Everything you need to know about how our platform works, from setup and customization to integrations and updates."
        buttonLabel="See Full Help Center →"
        faqsLeft={faqsLeft}
        faqsRight={faqsRight}
      />
    </main>
  );
}
