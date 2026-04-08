import { PrimaryButton } from "@/components/PrimaryButton";
import { PhoneIcon } from "@/components/icons";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site-data";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Background slideshow — two layers cross-fading */}
      <div className="absolute inset-0 -z-20 bg-cover bg-center bg-[url('/images/hero-banner-1.jpg')]" />
      <div className="absolute inset-0 -z-20 bg-cover bg-center bg-[url('/images/hero-banner-2.jpg')] hero-fade" />
      <div className="absolute inset-0 -z-10 bg-black/45" />

      <div className="mx-auto max-w-[1240px] px-5 lg:px-12 py-24 lg:py-36 min-h-[640px] flex items-center">
        <div className="max-w-[920px] text-white">
          <div className="mb-8 flex items-center gap-4">
            <span className="font-[family-name:var(--font-bebas)] text-[18px] uppercase tracking-[0.18em]">
              Fast, Reliable, Affordable
            </span>
            <span className="h-px w-16 bg-white" aria-hidden="true" />
          </div>
          <h1 className="font-[family-name:var(--font-bebas)] text-[48px] sm:text-[60px] lg:text-[75px] leading-[1] uppercase font-medium">
            #1 In Door Repair & Window Repair Solutions
          </h1>
          <p className="mt-6 max-w-[700px] text-white/90 text-[18px] leading-[28px] font-[family-name:var(--font-roboto)]">
            We specialize in all types of door and window services including installation, repair,
            replacement, and custom solutions.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <PrimaryButton href={`tel:${PHONE_TEL}`} variant="outline-white">
              <PhoneIcon className="h-4 w-4" />
              {PHONE_DISPLAY}
            </PrimaryButton>
            <PrimaryButton href="#contact">Free Estimate</PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
