import Link from "next/link";
import { MAP_POINTS } from "@/data/cityGuides";

// Lightweight SVG service-area map: real coordinates, no third-party map embed
// (no extra requests, no cookies, no layout shift).
const W = 640;
const H = 420;
const PAD = 48;

const lats = MAP_POINTS.map((p) => p.lat);
const lons = MAP_POINTS.map((p) => p.lon);
const minLat = Math.min(...lats);
const maxLat = Math.max(...lats);
const minLon = Math.min(...lons);
const maxLon = Math.max(...lons);
// Keep the map's shape honest: scale longitude by cos(latitude).
const kx = Math.cos(((minLat + maxLat) / 2) * (Math.PI / 180));
const spanX = (maxLon - minLon) * kx;
const spanY = maxLat - minLat;
const scale = Math.min((W - PAD * 2) / spanX, (H - PAD * 2) / spanY);
const offX = (W - spanX * scale) / 2;
const offY = (H - spanY * scale) / 2;

function xy(lat: number, lon: number) {
  return { x: offX + (lon - minLon) * kx * scale, y: H - (offY + (lat - minLat) * scale) };
}

// Rough line of I-575 from I-75 north through Woodstock and Canton.
const I575 = [
  [34.005, -84.57],
  [34.06, -84.55],
  [34.1, -84.53],
  [34.17, -84.505],
  [34.235, -84.475],
  [34.33, -84.4],
].map(([la, lo]) => xy(la, lo));

export default function CityMap({ highlight }: { highlight: string }) {
  const base = MAP_POINTS.find((p) => p.name === "Marietta")!;
  const b = xy(base.lat, base.lon);
  return (
    <figure className="rounded-xl border border-gray-200 bg-[#f6f9fd] p-3">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="city-map-title" className="w-full h-auto">
        <title id="city-map-title">Map of the north metro Atlanta cities we serve, from our Marietta base</title>
        <polyline
          points={I575.map((p) => `${p.x},${p.y}`).join(" ")}
          fill="none"
          stroke="#9fb3cf"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="2 7"
        />
        <text x={I575[3].x + 10} y={I575[3].y + 4} fontSize="12" fill="#5b6b82" fontFamily="sans-serif">
          I-575
        </text>
        {MAP_POINTS.filter((p) => p.name !== "Marietta").map((p) => {
          const q = xy(p.lat, p.lon);
          return <line key={`l-${p.name}`} x1={b.x} y1={b.y} x2={q.x} y2={q.y} stroke="#d5deea" strokeWidth="1" />;
        })}
        {MAP_POINTS.map((p) => {
          const q = xy(p.lat, p.lon);
          const isBase = p.name === "Marietta";
          const isHi = p.slug === highlight;
          const r = isBase || isHi ? 9 : 5;
          const fill = isHi ? "#0066CC" : isBase ? "#1e3a8a" : "#6b7f99";
          const label = isBase ? "Marietta (our base)" : p.name;
          const node = (
            <g>
              <circle cx={q.x} cy={q.y} r={r} fill={fill} stroke="#fff" strokeWidth="2" />
              <text
                x={q.x + r + 5}
                y={q.y + 4}
                fontSize={isHi || isBase ? 15 : 12}
                fontWeight={isHi || isBase ? 700 : 500}
                fill={isHi ? "#0052a3" : "#24324a"}
                fontFamily="sans-serif"
              >
                {label}
              </text>
            </g>
          );
          return p.slug && !isHi ? (
            <Link key={p.name} href={`/service-areas/${p.slug}`} aria-label={`${p.name} guide`}>
              {node}
            </Link>
          ) : (
            <g key={p.name}>{node}</g>
          );
        })}
      </svg>
      <figcaption className="font-figtree text-xs text-gray-600 mt-2 px-1">
        Approximate locations. We&rsquo;re based in Marietta and work across Cobb, Cherokee and North Fulton.
      </figcaption>
    </figure>
  );
}
