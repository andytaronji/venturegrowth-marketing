import Image from 'next/image';

/* Premium, on-brand visual panel that replaces the old AI decorative art.
   A subtle mosaic of brand-colored tiles behind the real logo + wordmark —
   crafted, no AI, and it reinforces the "Digital Mosaic Studios" name. */

const PATTERN = [
  'w', 'n', 'n', 'a', 'n',
  'n', 'a', 'n', 'n', 'b',
  'b', 'n', 'n', 'a', 'n',
  'n', 'n', 'b', 'n', 'w',
];

const TILE: Record<string, string> = {
  n: 'bg-white/5',
  w: 'bg-white/10',
  a: 'bg-accent/40',
  b: 'bg-[#89cff0]/25',
};

export default function BrandMosaic({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden rounded-lg bg-gradient-to-br from-[#16294d] via-[#102143] to-[#0d1526] min-h-[22rem] ${className}`}
    >
      {/* soft brand glow */}
      <div className="absolute -top-12 -right-12 w-52 h-52 rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute -bottom-16 -left-10 w-56 h-56 rounded-full bg-[#89cff0]/10 blur-3xl" />

      {/* mosaic tile grid */}
      <div className="absolute inset-0 grid grid-cols-5 grid-rows-4 gap-2.5 p-6">
        {PATTERN.map((k, i) => (
          <div key={i} className={`rounded-md border border-white/5 ${TILE[k]}`} />
        ))}
      </div>

      {/* brand lockup */}
      <div className="relative z-10 flex h-full min-h-[22rem] w-full flex-col items-center justify-center gap-3 p-8 text-center">
        <Image src="/dms-logo.png" alt="" width={76} height={76} className="rounded-2xl shadow-lg" />
        <span className="font-figtree text-xl font-bold tracking-tight text-white">Digital Mosaic Studios</span>
        <span className="font-figtree text-[11px] uppercase tracking-[0.22em] text-white/50">Strategy · Design · Growth</span>
      </div>
    </div>
  );
}
