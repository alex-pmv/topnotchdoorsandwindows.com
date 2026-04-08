import { PrimaryButton } from "@/components/PrimaryButton";
import { PhoneIcon } from "@/components/icons";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site-data";

export function CtaBannerSection() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-20 bg-cover bg-center bg-[url('/images/hero-banner-2.jpg')]" />
      <div className="absolute inset-0 -z-10 bg-[#004AAD]/85" />

      <div className="mx-auto max-w-[1100px] px-5 lg:px-12 py-24 lg:py-28 text-center text-white">
        <div className="flex items-center justify-center gap-4">
          <span className="h-px w-16 bg-white" aria-hidden="true" />
          <span className="font-[family-name:var(--font-bebas)] text-[18px] uppercase tracking-[0.18em]">
            Get Started Today
          </span>
          <span className="h-px w-16 bg-white" aria-hidden="true" />
        </div>
        <h2 className="mt-6 font-[family-name:var(--font-bebas)] text-[44px] sm:text-[52px] lg:text-[56px] leading-[1.08] uppercase font-medium">
          Schedule your free consultation today.
        </h2>
        <p className="mt-6 mx-auto max-w-[800px] font-[family-name:var(--font-roboto)] text-[16px] leading-[28px] text-white/90">
          Ready to upgrade your doors and windows? Whether you need a quick repair or a full
          installation, our expert team is here to help. With free estimates, quality
          craftsmanship, and friendly service you can count on, there's no better time to take the
          next step.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <PrimaryButton href={`tel:${PHONE_TEL}`} variant="outline-white">
            <PhoneIcon className="h-4 w-4" />
            {PHONE_DISPLAY}
          </PrimaryButton>
          <PrimaryButton href="#contact" variant="solid-white">
            Free Estimate
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}
