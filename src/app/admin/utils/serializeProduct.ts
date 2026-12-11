import { ICarpet } from "../lib/models/product.model";
import { getSaleState } from "./getSaleState";

const NEW_DAYS = 15;

export function serializeProduct(product: ICarpet) {
  const { isActive, finalPrice } = getSaleState(product);
  const { sale, __v, ...rest } = product;

  const isLatest =
    !!product.createdAt &&
    Date.now() - new Date(product.createdAt).getTime() <= NEW_DAYS * 24 * 60 * 60 * 1000;

    const hasEnded = !!sale && new Date(sale.endsAt) < new Date();

  return {
    ...rest,
    isLatest,
    onSale: isActive,
    finalPrice,
    ...(sale && !hasEnded ? { sale } : {}), // keep active and upcoming sales, drop expired one
  };
}