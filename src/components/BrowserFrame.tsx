import Image from 'next/image';

/* A small browser-window frame showing a real screenshot of a site we built.
   Used in the homepage hero and about visuals to prove real work. */

export default function BrowserFrame({
  src,
  alt = 'Website designed and built by Digital Mosaic Studios',
  className = '',
  priority = false,
}: {
  src: string;
  alt?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-lg border border-white/15 bg-[#0c1426] shadow-2xl ${className}`}
    >
      <div className="flex items-center gap-1.5 bg-[#243247] px-2.5 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#53657e]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#53657e]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#53657e]" />
      </div>
      <div className="relative aspect-[16/10]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 90vw, 40vw"
          className="object-cover object-top"
          priority={priority}
        />
      </div>
    </div>
  );
}
