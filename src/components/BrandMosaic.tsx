import BrowserFrame from './BrowserFrame';

/* About-page visual: a collage of real client sites we built, in browser frames.
   Replaces the old mosaic tiles — reinforces credibility with real proof. */

export default function BrandMosaic({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#1a3268] via-[#122247] to-[#0c1426] ${className}`}
    >
      {/* ambient glows */}
      <div aria-hidden="true" className="absolute -top-16 -left-10 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-16 -right-10 h-56 w-56 rounded-full bg-[#89cff0]/10 blur-3xl" />

      {/* real client sites, collaged */}
      <div className="absolute inset-0">
        <BrowserFrame
          src="/work/gardening-thyme.jpg"
          className="absolute left-[7%] top-[12%] z-10 w-[58%]"
        />
        <BrowserFrame
          src="/work/novelli.jpg"
          className="absolute bottom-[12%] right-[6%] w-[56%] opacity-95"
        />
      </div>
    </div>
  );
}
