
interface SaleBadgeProps {
    discountPercent: number;
    variant?: "default" | "compact";
  }
  
  const SaleBadge = ({
    discountPercent,
    variant = "default",
  }: SaleBadgeProps) => {
    if (!discountPercent || discountPercent <= 0) return null;
  
    return (
      <span
        className={`inline-flex w-fit items-center gap-1.5 rounded-md bg-[#741F2B] font-semibold text-white ${
          variant === "compact"
            ? "px-2 py-1 text-[10px]"
            : "px-3 py-1.5 text-xs"
        }`}
      >
        <span className="text-amber-200">✦</span>
        {discountPercent}% OFF
      </span>
    );
  };
  
  export default SaleBadge;
  