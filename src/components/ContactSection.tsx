"use client";

import { useState } from "react";
import { MapPinIcon, PhoneIcon } from "@/components/icons";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site-data";

const inputClass =
  "w-full bg-white border border-[#E5E5E5] px-[18px] py-[14px] " +
  "font-[family-name:var(--font-roboto)] text-[16px] text-[#1D1D1D] " +
  "placeholder:text-[#9a9a9a] focus:outline-none focus:border-[#004AAD] transition-colors";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="bg-white">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-12 py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <div className="font-[family-name:var(--font-bebas)] text-[20px] uppercase tracking-wider text-[#101010]">
            Contact Us
          </div>
          <div className="mt-2 mb-6 h-[3px] w-12 bg-[#004AAD]" aria-hidden="true" />
          <h2 className="font-[family-name:var(--font-bebas)] text-[44px] sm:text-[52px] lg:text-[56px] leading-[1.08] uppercase font-medium text-[#1D1D1D]">
            Get a free estimate
          </h2>
          <p className="mt-6 font-[family-name:var(--font-roboto)] text-[16px] leading-[28px] text-[#7A7A7A]">
            Have a question? Need a quick repair? Want a free estimate? We&apos;re here to help with
            all your door and window needs—fast, friendly, and reliable service is just a call or
            message away.
          </p>
          <div className="mt-8 space-y-4 font-[family-name:var(--font-roboto)] text-[18px] font-medium text-[#1D1D1D]">
            <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-3 hover:text-[#004AAD]">
              <span className="flex h-10 w-10 items-center justify-center bg-[#004AAD] text-white">
                <PhoneIcon className="h-4 w-4" />
              </span>
              {PHONE_DISPLAY}
            </a>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center bg-[#004AAD] text-white">
                <MapPinIcon className="h-4 w-4" />
              </span>
              Servicing All of Florida
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-[#F5F5F5] p-8 sm:p-10">
            {submitted ? (
              <div className="text-center py-16">
                <div className="font-[family-name:var(--font-bebas)] text-[32px] uppercase text-[#1D1D1D]">
                  Thanks!
                </div>
                <p className="mt-4 font-[family-name:var(--font-roboto)] text-[16px] text-[#7A7A7A]">
                  We&apos;ll be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <input
                    name="name"
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass}
                  />
                  <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <input
                  name="phone"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={handleChange}
                  className={inputClass}
                />
                <textarea
                  name="message"
                  placeholder="Message"
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  className={inputClass}
                />
                <button
                  type="submit"
                  className="w-full bg-[#004AAD] text-white py-4 font-[family-name:var(--font-bebas)] text-[18px] uppercase tracking-[0.18em] hover:bg-[#003a87] transition-colors"
                >
                  Send
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
