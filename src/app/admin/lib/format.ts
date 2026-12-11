export const formatPrice = (n: number) => `Rs. ${n.toLocaleString("en-IN")}`;

export const formatCompact = (n: number) =>
  new Intl.NumberFormat("en-IN", { notation: "compact", maximumFractionDigits: 1 }).format(n);