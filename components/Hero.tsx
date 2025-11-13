import Image from "next/image";
import { RainbowButton } from "./ui/rainbow-button";

export default function Hero() {
  return (
    <section
      className="w-full min-h-screen h-full lg:p-4 relative pb-32 sm:pb-40 md:pb-48"
      aria-label="Hero section"
      itemScope
      itemType="https://schema.org/WebPage"
    >
      <div className="w-full relative rounded-b-4xl lg:rounded-4xl overflow-visible h-full">
        {/* Background Container with rounded corners */}
        <div className="relative rounded-b-4xl lg:rounded-4xl overflow-visible pt-24 sm:pt-32 md:pt-40 pb-24 sm:pb-60 md:pb-40 h-full">
          {/* Background Image */}
          <Image
            src={"/hero_bg.png"}
            fill
            style={{
              borderRadius: "inherit",
              objectFit: "cover",
              objectPosition: "center",
            }}
            className="w-full h-full absolute top-0 left-0 z-0"
            alt="Johuniq Software Agency - Custom Software Development and Digital Solutions"
            priority
            quality={85}
            sizes="100vw"
            title="Johuniq - Transforming Ideas Into Impactful Software"
          />
          <div className="relative z-20 pt-12 md:pt-20 lg:pt-28">
            <header className="text-center px-4 flex flex-col items-center justify-center space-y-2 max-w-6xl mx-auto">
              <h2
                className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white leading-tight md:leading-snug lg:leading-20 tracking-wide"
                data-wow-duration="0.8s"
                data-wow-delay="0.2s"
                itemProp="headline"
              >
                Transforming Ideas Into Impactful Software
              </h2>
              <p
                className="font-medium text-sm sm:text-base md:text-lg lg:text-xl text-white/90 mt-3 md:mt-4 lg:mt-6 tracking-wide px-2 font-bangla"
                itemProp="description"
              >
                We build custom software solutions that break the mold and drive
                real business results.
                <br className="hidden sm:block" />
                From concept to deployment, we transform your vision into
                powerful digital products that scale.
              </p>
            </header>
            <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-8 md:mt-12 mb-12 sm:mb-16 md:mb-20 px-4">
              <a
                href="/services"
                aria-label="Explore Johuniq Software Services"
                className="w-full sm:w-auto"
              >
                <RainbowButton variant={"outline"} size={"default"}>
                  Explore Our Services
                </RainbowButton>
              </a>
              <a
                href="https://cal.com/johuniq"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Schedule a consultation with Johuniq"
              >
                <RainbowButton size={"default"}>
                  Let&apos;s Build Together
                </RainbowButton>
              </a>
            </div>

            {/* Showcase Image - Inside but over the background */}
            {/* <figure className="w-full flex items-center justify-center px-4 absolute z-50">
              <div className="relative w-full max-w-5xl rounded-3xl">
                <Image
                  src="/showcase.png"
                  alt="MedixPOS ফার্মেসি সফটওয়্যার ইন্টারফেস - পস বিলিং, স্টক ম্যানেজমেন্ট, ইনভেন্টরি ট্র্যাকিং সিস্টেম বাংলাদেশ"
                  width={1902}
                  height={978}
                  loading="eager"
                  quality={90}
                  className="w-full h-auto object-contain drop-shadow-2xl rounded-3xl"
                  itemProp="image"
                  title="MedixPOS সফটওয়্যার ড্যাশবোর্ড ইন্টারফেস"
                />

                <figcaption className="sr-only">
                  MedixPOS ফার্মেসি ম্যানেজমেন্ট সফটওয়্যার ইন্টারফেস - স্টক
                  ব্যবস্থাপনা, বিলিং সিস্টেম এবং ইনভেন্টরি ট্র্যাকিং
                </figcaption>
              </div>
            </figure> */}
          </div>
        </div>
      </div>
    </section>
  );
}
