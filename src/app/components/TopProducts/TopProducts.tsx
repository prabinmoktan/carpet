import OptimizedImage from "@/app/(public)/components/OptimizedImage/OptimizedImage";
import { formatPrice } from "@/app/admin/lib/format";
import Link from "next/link";

export interface TopProduct {
  id: string;
  title: string;
  category: string;
  image?: string; // Cloudinary public ID
  sold: number;
  revenue: number;
  share: number; // percent of revenue
}

export default function TopProducts({ products }: { products: TopProduct[] }) {
  return (
    <ul className="divide-y divide-stone-100">
      {products.map((p) => (
        <li key={p.id} className="flex items-center gap-4 py-3">
          {p.image ? (
          
            <OptimizedImage publicId={p?.image?.[0]} alt={p.title} width={30} height={40}/>
          ) : (
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-stone-200 text-xs font-medium text-stone-600">
              {p.title.slice(0, 2).toUpperCase()}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <Link href={`/admin/products/${p.id}/edit`} className="block truncate font-medium capitalize hover:underline">
              {p.title}
            </Link>
            <p className="text-sm capitalize text-stone-500">
              {p.category.replace("-", " ")} · {p.sold} sold
            </p>
          </div>
          <div className="text-right">
            <p className="font-medium tabular-nums">{formatPrice(p.revenue)}</p>
            <p className="text-sm text-stone-500">{p.share}%</p>
          </div>
        </li>
      ))}
    </ul>
  );
}