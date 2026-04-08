import Image from "next/image";
import Link from "next/link";
import { ChevronDownIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { NAV, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site-data";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top utility bar */}
      <div className="bg-[#004AAD] text-white">
        <div className="mx-auto flex max-w-[1240px] items-center justify-end gap-8 px-5 lg:px-12 py-2 text-[14px] font-[family-name:var(--font-roboto)]">
          <span className="hidden sm:inline-flex items-center gap-2">
            <MapPinIcon className="h-4 w-4" />
            Serving Florida & New York
          </span>
          <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 hover:opacity-90">
            <PhoneIcon className="h-4 w-4" />
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-white shadow-[0_1px_0_rgba(0,0,0,0.06)]">
        <div className="mx-auto flex h-[100px] max-w-[1240px] items-center justify-between px-5 lg:px-12">
          <Link href="/" aria-label="Top Notch Doors & Windows" className="flex items-center">
            <Image
              src="/images/logo.png"
              alt="Top Notch Doors & Windows"
              width={300}
              height={100}
              className="h-[64px] w-auto"
              priority
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-9 font-[family-name:var(--font-roboto)] text-[14px] font-medium uppercase tracking-wider text-[#1D1D1D]">
            {NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="inline-flex items-center gap-1 transition-colors hover:text-[#004AAD]"
              >
                {item.label}
                {item.children && <ChevronDownIcon className="h-3 w-3" />}
              </Link>
            ))}
          </nav>

          {/* Mobile menu placeholder */}
          <button
            type="button"
            aria-label="Menu"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center text-[#1D1D1D]"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
