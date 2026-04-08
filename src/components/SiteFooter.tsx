import Image from "next/image";
import Link from "next/link";
import { MapPinIcon, PhoneIcon } from "@/components/icons";
import { COMPANY, PHONE_DISPLAY, PHONE_TEL, SERVICE_CATEGORIES } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="bg-[#1D1D1D] text-white">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-12 pt-20 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <Image
              src="/images/logo.png"
              alt={COMPANY}
              width={300}
              height={100}
              className="h-16 w-auto brightness-0 invert"
            />
            <p className="mt-6 font-[family-name:var(--font-roboto)] text-[14px] leading-[26px] text-white/70">
              Proudly serving Florida & New York with expert door and window solutions you can rely
              on. Quality craftsmanship, honest pricing, and service that&apos;s truly Top Notch.
            </p>
            <div className="mt-6 space-y-3 font-[family-name:var(--font-roboto)] text-[14px]">
              <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-2 text-white hover:text-[#6EC1E4]">
                <PhoneIcon className="h-4 w-4" />
                {PHONE_DISPLAY}
              </a>
              <div className="flex items-center gap-2 text-white/80">
                <MapPinIcon className="h-4 w-4" />
                Servicing Florida & New York
              </div>
            </div>
          </div>

          {SERVICE_CATEGORIES.slice(0, 4).map((cat) => (
            <div key={cat.label} className="lg:col-span-2">
              <h3 className="font-[family-name:var(--font-bebas)] text-[20px] uppercase mb-4">
                {cat.label}
              </h3>
              <ul className="space-y-2 font-[family-name:var(--font-roboto)] text-[14px]">
                {cat.services.map((s) => (
                  <li key={s.title}>
                    <Link href={s.href} className="text-white/70 hover:text-white">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Second row: remaining categories */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {SERVICE_CATEGORIES.slice(4).map((cat) => (
            <div key={cat.label} className="lg:col-span-3">
              <h3 className="font-[family-name:var(--font-bebas)] text-[20px] uppercase mb-4">
                {cat.label}
              </h3>
              <ul className="space-y-2 font-[family-name:var(--font-roboto)] text-[14px]">
                {cat.services.map((s) => (
                  <li key={s.title}>
                    <Link href={s.href} className="text-white/70 hover:text-white">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="lg:col-span-3">
            <h3 className="font-[family-name:var(--font-bebas)] text-[20px] uppercase mb-4">More</h3>
            <ul className="space-y-2 font-[family-name:var(--font-roboto)] text-[14px]">
              <li>
                <Link href="#" className="text-white/70 hover:text-white">Blog</Link>
              </li>
              <li>
                <Link href="#contact" className="text-white/70 hover:text-white">Contact Us</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-6 text-center font-[family-name:var(--font-roboto)] text-[14px] text-white/60">
          © 2025 {COMPANY}. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
