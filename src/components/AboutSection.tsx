import Image from "next/image";
import { PrimaryButton } from "@/components/PrimaryButton";

export function AboutSection() {
  return (
    <section id="about" className="bg-white">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-12 py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <Image
            src="/images/about.png"
            alt="Top Notch Doors & Windows installation"
            width={952}
            height={1024}
            className="w-full h-auto"
          />
        </div>
        <div className="lg:col-span-7">
          <div className="font-[family-name:var(--font-bebas)] text-[20px] uppercase text-[#101010] tracking-wider">
            About Us
          </div>
          <div className="mt-2 mb-6 h-[3px] w-12 bg-[#004AAD]" aria-hidden="true" />
          <h2 className="font-[family-name:var(--font-bebas)] text-[36px] sm:text-[44px] lg:text-[48px] leading-[1.05] uppercase text-[#1D1D1D] font-medium">
            Discover Unmatched Door Solutions at Top Notch Doors & Windows
          </h2>
          <p className="mt-6 font-[family-name:var(--font-roboto)] text-[16px] leading-[28px] text-[#7A7A7A]">
            At Top Notch Doors & Windows, we are dedicated to providing affordable, high-quality
            service for all your door and window needs. Whether it's installation, repair, or
            maintenance, our team ensures every project is completed with the highest standards of
            craftsmanship and customer care. We offer warranties and free estimates for every
            service we provide, so you can have peace of mind knowing you're getting the best
            value. Simply give us a call at (954) 932-0764 to get started and experience the Top
            Notch difference!
          </p>
          <div className="mt-8">
            <PrimaryButton href="#contact">Know More About Us</PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
