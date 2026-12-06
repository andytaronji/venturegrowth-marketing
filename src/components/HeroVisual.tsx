import Image from 'next/image';

/* Crafted, on-brand hero visual that replaces the old stock image.
   Brand gradient + logo + service pills + an abstract upward "growth"
   motif. No stock, no AI, and no fabricated metrics — the bars are
   decorative (no axis, no numbers). */

const BARS = [36, 50, 44, 62, 56, 74, 68, 88];
const PILLS = ['Web Design', 'SEO', 'Social', 'Strategy'];

export default function HeroVisual({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#1a3268] via-[#122247] to-[#0c1426] shadow-2xl ${className}`}
    >
      {/* ambient glows */}
      <div className="absolute -top-16 -right-10 h-56 w-56 rounded-full bg-accent/25 blur-3xl" />
      <div className="absolute -bottom-20 -left-12 h-64 w-64 rounded-full bg-[#89cff0]/10 blur-3xl" />
      {/* subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between gap-5 p-6 sm:p-8">
        {/* logo + wordmark */}
        <div className="flex items-center gap-3">
          <Image src="/dms-logo.png" alt="" width={44} height={44} className="rounded-xl shadow-md" />
          <span className="font-figtree text-sm font-bold text-white sm:text-base">Digital Mosaic Studios</span>
        </div>

        {/* service pills */}
        <div className="flex flex-wrap gap-2">
          {PILLS.map((p) => (
            <span
              key={p}
              className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-figtree text-[11px] font-semibold text-white/85"
            >
              {p}
            </span>
          ))}
        </div>

        {/* upward growth motif */}
        <div className="flex h-24 items-end gap-2 sm:h-32 sm:gap-2.5">
          {BARS.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md bg-gradient-to-t from-accent/40 to-[#89cff0]/80"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
