import Image from 'next/image';
import BrowserFrame from './BrowserFrame';

/* Homepage hero visual: real screenshots of sites we built, in browser frames.
   Replaces the old abstract graphic — shows real work, which is the point. */

export default function HeroVisual({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#1a3268] via-[#122247] to-[#0c1426] shadow-2xl ${className}`}
    >
      {/* ambient glows */}
      <div aria-hidden="true" className="absolute -top-16 -right-10 h-56 w-56 rounded-full bg-accent/25 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-20 -left-12 h-64 w-64 rounded-full bg-[#89cff0]/10 blur-3xl" />
      {/* subtle grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* label */}
      <div className="absolute left-5 top-5 z-20 flex items-center gap-2">
        <Image src="/dms-logo.png" alt="" width={28} height={28} className="rounded-lg" />
        <span className="font-figtree text-xs font-semibold uppercase tracking-wider text-white/75">
          Recent work
        </span>
      </div>

      {/* real work, stacked */}
      <div className="absolute inset-0">
        <BrowserFrame
          src="/work/novelli.jpg"
          className="absolute right-[5%] top-[15%] w-[58%] opacity-95"
        />
        <BrowserFrame
          src="/work/towne-lake.jpg"
          className="absolute bottom-[11%] left-[5%] z-10 w-[64%]"
          priority
        />
      </div>
    </div>
  );
}
