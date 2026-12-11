import Card from "@/app/components/AdminCard/AdminCard";
import ChannelBreakdown from "@/app/components/ChannelBreakdown/ChannelBreakdown";
import RevenueChart from "@/app/components/RevenueChart/RevenueChart";
import StatCard from "@/app/components/StatCard/StatCard";
import TopProducts, { TopProduct } from "@/app/components/TopProducts/TopProducts";
import Link from "next/link";
import { formatPrice } from "../../lib/format";
import AddProductButton from "@/app/components/AddProductButton/AddProductButton";


// ---- Replace this sample data with calls to your analytics endpoints ----
const stats = [
  { label: "Total revenue", value: formatPrice(247800), change: 12.8 },
  { label: "Orders", value: "1,284", change: 8.2 },
  { label: "Products sold", value: "3,642", change: 4.6 },
  { label: "Active customers", value: "842", change: 2.4 },
];
const revenue= Array.from({ length: 30 }, (_, i) => ({
  label: `May ${i + 1}`,
  value: 4000 + Math.round(Math.sin(i / 3) * 1500 + i * 120),
}));
const channels = [
  { name: "Online store", value: 168500 },
  { name: "Instagram", value: 52040 },
  { name: "In person", value: 27260 },
];
const top: TopProduct[] = [
  { id: "1", title: "royal blue mat", category: "prayer-mat", sold: 128, revenue: 576000, share: 18 },
];
// -------------------------------------------------------------------------

export default function OverviewPage() {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: "Asia/Kathmandu" }).format(new Date())
  );
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const today = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kathmandu",
  }).format(new Date());

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-stone-500">{today}</p>
          <h1 className="font-serif text-3xl text-stone-900">{greeting}, Jordan</h1>
          <p className="text-stone-600">Here&apos;s what&apos;s happening with your store today.</p>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-stone-300 bg-white px-4 py-2 text-sm hover:bg-stone-50">
            Export
          </button>
         <AddProductButton/>
          
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card title="Revenue over time" description="Last 30 days" className="lg:col-span-2">
          <RevenueChart data={revenue} />
        </Card>
        <Card title="Sales channels" description="Revenue by channel">
          <ChannelBreakdown channels={channels} />
        </Card>
      </div>

      <Card
        title="Top products"
        description="Your best performers this month"
        action={
          <Link href="/admin/products" className="text-sm text-stone-600 hover:underline">
            View all products
          </Link>
        }
      >
        <TopProducts products={top} />
      </Card>
    </div>
  );
}
