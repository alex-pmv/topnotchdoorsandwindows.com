import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { ALL_SERVICES } from "@/lib/site-data";

export function ServicesSection() {
  return (
    <section id="services" className="bg-[#F5F5F5]">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-12 py-20 lg:py-24">
        <div className="text-center max-w-[900px] mx-auto">
          <div className="font-[family-name:var(--font-bebas)] text-[20px] uppercase tracking-wider text-[#101010]">
            Our Wide Range of Services
          </div>
          <div className="mx-auto mt-2 mb-6 h-[3px] w-12 bg-[#004AAD]" aria-hidden="true" />
          <h2 className="font-[family-name:var(--font-bebas)] text-[44px] sm:text-[52px] lg:text-[56px] leading-[1.05] uppercase font-medium text-[#1D1D1D]">
            Our Services
          </h2>
          <p className="mt-6 font-[family-name:var(--font-roboto)] text-[16px] leading-[28px] text-[#7A7A7A]">
            At Top Notch Doors & Windows, we specialize in a full range of residential and
            commercial door and window solutions. From expert, pocket, and barn door repairs and
            installations to precision glass cutting and impact window services, our team is
            equipped to handle it all. We also offer reliable screen door solutions and commercial
            door services to meet your every need. Quality work, guaranteed.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ALL_SERVICES.map((service) => (
            <article
              key={service.title}
              className="group bg-white shadow-[0_4px_16px_rgba(0,0,0,0.05)] transition-shadow hover:shadow-[0_12px_28px_rgba(0,0,0,0.12)]"
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-[family-name:var(--font-bebas)] text-[24px] leading-[1.1] text-[#1D1D1D]">
                  {service.title}
                </h3>
                <Link
                  href={service.href}
                  className="mt-4 inline-flex items-center gap-2 text-[13px] font-[family-name:var(--font-roboto)] font-medium uppercase tracking-wider text-[#004AAD] hover:gap-3 transition-all"
                >
                  Read More
                  <ArrowRightIcon className="h-3 w-3" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
