import { formatCompact, formatPrice } from "@/app/admin/lib/format";


export interface Channel {
  name: string;
  value: number;
}

const COLORS = ["#1c1917", "#78716c", "#d6d3d1", "#a8a29e"];

export default function ChannelBreakdown({ channels }: { channels: Channel[] }) {
  const total = channels.reduce((s, c) => s + c.value, 0);
  const R = 52;
  const C = 2 * Math.PI * R;
  let offset = 0;

  return (
    <div>
      <div className="relative mx-auto h-36 w-36">
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" role="img" aria-label="Revenue by channel">
          <circle cx="60" cy="60" r={R} fill="none" stroke="#f5f5f4" strokeWidth="14" />
          {channels.map((c, i) => {
            const len = total ? (c.value / total) * C : 0;
            const el = (
              <circle
                key={c.name}
                cx="60"
                cy="60"
                r={R}
                fill="none"
                stroke={COLORS[i % COLORS.length]}
                strokeWidth="14"
                strokeDasharray={`${len} ${C - len}`}
                strokeDashoffset={-offset}
              />
            );
            offset += len;
            return el;
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-semibold">{formatCompact(total)}</span>
          <span className="text-xs text-stone-500">Total sales</span>
        </div>
      </div>

      <ul className="mt-5 space-y-2.5 text-sm">
        {channels.map((c, i) => (
          <li key={c.name} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
            <span className="flex-1 text-stone-700">{c.name}</span>
            <span className="font-medium tabular-nums">{formatPrice(c.value)}</span>
            <span className="w-10 text-right text-stone-500 tabular-nums">
              {total ? Math.round((c.value / total) * 100) : 0}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}