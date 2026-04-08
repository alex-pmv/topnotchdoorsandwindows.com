import { TESTIMONIALS } from "@/lib/site-data";

function Stars() {
  return (
    <div className="flex gap-1 text-[#FFC107]" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.78L10 14.77l-5.2 2.73.99-5.78L1.58 7.62l5.82-.85L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-12 py-20 lg:py-24">
        <div className="text-center max-w-[900px] mx-auto">
          <div className="font-[family-name:var(--font-bebas)] text-[20px] uppercase tracking-wider text-[#101010]">
            Testimonials
          </div>
          <div className="mx-auto mt-2 mb-6 h-[3px] w-12 bg-[#004AAD]" aria-hidden="true" />
          <h2 className="font-[family-name:var(--font-bebas)] text-[40px] sm:text-[44px] lg:text-[48px] leading-[1.08] uppercase font-medium text-[#1D1D1D]">
            What Our Clients Says About Us
          </h2>
          <p className="mt-6 font-[family-name:var(--font-roboto)] text-[16px] leading-[28px] text-[#7A7A7A]">
            From door repairs to full window installations, our team delivers expert craftsmanship
            and friendly service every step of the way. Discover how we've helped homeowners and
            businesses throughout South Florida with reliable, top-notch solutions they can count
            on.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="bg-[#F5F5F5] p-8 flex flex-col">
              <Stars />
              <blockquote className="mt-4 font-[family-name:var(--font-roboto)] italic text-[16px] leading-[28px] text-[#4D4D4D] flex-1">
                {t.quote}
              </blockquote>
              <div className="my-4 h-px w-full bg-[#E5E5E5]" />
              <figcaption>
                <div className="font-[family-name:var(--font-bebas)] text-[20px] uppercase text-[#1D1D1D]">
                  {t.name}
                </div>
                <div className="font-[family-name:var(--font-roboto)] text-[14px] text-[#7A7A7A]">
                  {t.location}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
