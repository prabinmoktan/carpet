import { ICarpet } from "../lib/models/product.model";

export function getSaleState(
  product: Pick<ICarpet, "price" | "sale">,
  now = new Date()
) {
  const noSale = { isActive: false, finalPrice: product.price, discountAmount: 0 };

  const { sale } = product;
  if (!sale) return noSale;

  const { discountPercent, startsAt, endsAt } = sale;
  const isActive =
    discountPercent > 0 &&
    !!startsAt &&
    !!endsAt &&
    now >= new Date(startsAt) &&
    now <= new Date(endsAt);

  if (!isActive) return noSale;

  const discountAmount = Math.round((product.price * discountPercent) / 100);
  return { isActive: true, finalPrice: product.price - discountAmount, discountAmount };
}