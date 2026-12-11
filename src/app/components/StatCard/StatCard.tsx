import { ArrowDownRight, ArrowUpRight } from "lucide-react";

interface Props {
  label: string;
  value: string;
  change: number; // percent vs previous period; negative = decline
  caption?: string;
}

export default function StatCard({ label, value, change, caption = "vs. last month" }: Props) {
  const up = change >= 0;
  const Arrow = up ? ArrowUpRight : ArrowDownRight;

  return (
    <div className="rounded-xl border border-stone-200 bg-white p-5">
      <p className="text-sm text-stone-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold tabular-nums text-stone-900">{value}</p>
      <p className="mt-2 flex items-center gap-1.5 text-sm">
        <span
          className={`inline-flex items-center gap-0.5 font-medium ${
            up ? "text-emerald-700" : "text-red-700"
          }`}
        >
          <Arrow className="h-4 w-4" aria-hidden />
          {Math.abs(change)}%
          <span className="sr-only">{up ? "increase" : "decrease"}</span>
        </span>
        <span className="text-stone-500">{caption}</span>
      </p>
    </div>
  );
}