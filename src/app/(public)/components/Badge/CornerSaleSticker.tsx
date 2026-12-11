
interface CornerSaleStickerProps {
  discountPercent: number;
}

const CornerSaleSticker = ({
  discountPercent,
}: CornerSaleStickerProps) => {
  if (!discountPercent || discountPercent <= 0) return null;

  return (
    <div className="absolute right-0 top-0 z-20 h-32 w-32 overflow-hidden rounded-tr-xl pointer-events-none">
      <div className="absolute -right-12 top-7 w-44 rotate-45 rounded-full bg-[#741F2B] py-2 text-center shadow-lg ring-1 ring-[#FDE8BD]/30">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#FDE8BD]">
          Sale {discountPercent}% OFF
        </span>
      </div>
    </div>
  );
};

export default CornerSaleSticker;
