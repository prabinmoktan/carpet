import { formatCompact, formatPrice } from "@/app/admin/lib/format";


export interface RevenuePoint {
  label: string; // e.g. "May 7"
  value: number;
}

const W = 640;
const H = 240;
const PAD = { top: 12, right: 12, bottom: 28, left: 44 };

function niceMax(n: number) {
  const pow = 10 ** Math.floor(Math.log10(n || 1));
  return Math.ceil(n / pow) * pow;
}

export default function RevenueChart({ data }: { data: RevenuePoint[] }) {
  if (data.length < 2) return <p className="text-sm text-stone-500">Not enough data yet.</p>;

  const max = niceMax(Math.max(...data.map((d) => d.value)));
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const x = (i: number) => PAD.left + (i / (data.length - 1)) * innerW;
  const y = (v: number) => PAD.top + innerH - (v / max) * innerH;

  const line = data.map((d, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(d.value)}`).join(" ");
  const area = `${line} L${x(data.length - 1)},${PAD.top + innerH} L${x(0)},${PAD.top + innerH} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * max);
  const labelEvery = Math.ceil(data.length / 5);
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Revenue over time, total ${formatPrice(total)}`}
      className="h-auto w-full"
    >
      {ticks.map((t) => (
        <g key={t}>
          <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} stroke="#e7e5e4" />
          <text x={PAD.left - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#78716c">
            {formatCompact(t)}
          </text>
        </g>
      ))}
      <path d={area} fill="#1c1917" fillOpacity="0.06" />
      <path d={line} fill="none" stroke="#1c1917" strokeWidth="2" strokeLinejoin="round" />
      {data.map((d, i) =>
        i % labelEvery === 0 ? (
          <text key={d.label} x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="#78716c">
            {d.label}
          </text>
        ) : null
      )}
    </svg>
  );
}