import { Calendar } from "@/components/Calender";
import FAQ from "@/components/Faq";
import Hero from "@/components/Hero";
import { Testimonial } from "@/components/Testimonial";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <main>
      <Hero />
      <section
        className={cn(
          "[background-size:40px_40px]",
          "bg-[linear-gradient(to_right,rgba(228,228,231,0.3)_1px,transparent_1px),linear-gradient(to_bottom,rgba(228,228,231,0.5)_1px,transparent_1px)]",
          "dark:bg-[linear-gradient(to_right,rgba(38,38,38,0.3)_1px,transparent_1px),linear-gradient(to_bottom,rgba(38,38,38,0.5)_1px,transparent_1px)]"
        )}
      >
        <Testimonial />
        <Calendar />
        <FAQ />
      </section>
    </main>
  );
}
