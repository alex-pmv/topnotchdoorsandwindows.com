const STATS = [
  { value: "0+", label: "Projects Completed" },
  { value: "0%", label: "Referral Rate" },
  { value: "0+", label: "Years Delivering Quality" },
];

export function CountersSection() {
  return (
    <section className="bg-white border-b border-[#E5E5E5]">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-12 py-10 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E5E5E5]">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col items-center justify-center text-center py-6 sm:py-2">
            <div className="font-[family-name:var(--font-bebas)] text-[60px] leading-none text-[#004AAD]">
              {s.value}
            </div>
            <div className="mt-2 font-[family-name:var(--font-roboto)] text-[14px] font-medium uppercase tracking-[0.06em] text-[#1D1D1D]">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
