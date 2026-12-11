import { dbConnect } from "@/app/admin/lib/database/db";
import { getAuthenticatedUser } from "@/app/admin/lib/getAuthenticatedUser";
import { Cart } from "@/app/admin/lib/models/cart.model";
import Product from "@/app/admin/lib/models/product.model";
import { getSaleState } from "@/app/admin/utils/getSaleState";
import { NextResponse } from "next/server";

export const DELETE = async () => {
  await dbConnect();
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not available" },
        { status: 401 }
      );
    }
  
    await Cart.findOneAndDelete({ userId: user.id });
    // if (!cart) {
    //   return NextResponse.json(
    //     { success: false, message: "Cart not found." },
    //     { status: 404 }
    //   );
    // }
    return NextResponse.json(
      { success: true, message: "Cart cleared successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE /api/cart error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error." },
      { status: 500 }
    );
  }
};

export const GET = async () => {
  await dbConnect();
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User not available. please login again",
        },
        { status: 401 }
      );
    }
    // const cart = await Cart.findOne({ userId: user.id }).lean();
    // if (!cart) {
    //   return NextResponse.json({
    //     success: false,
    //     message: "Cart items not available",
    //   });
    // }
    const cart = await Cart.findOne({ userId: user.id }).lean();
if (!cart) {
  return NextResponse.json({ success: false, message: "Cart items not available" });
}
const products = await Product.find({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  _id: { $in: cart.items.map((i: any) => i.productId) },
}).lean();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const byId = new Map(products.map((p: any) => [String(p._id), p]));






// eslint-disable-next-line @typescript-eslint/no-explicit-any
const items = cart.items.map((i: any) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const p: any = byId.get(String(i.productId));
  if (!p) return i; // product was deleted; keep the saved snapshot
  const {  finalPrice } = getSaleState(p);
  return {
    ...i,
    priceSnapshot: p.price,
    finalPriceSnapshot: finalPrice,
    stock: p.stock,
    saleSnapshot:
      p.sale
        ? { discountPercent: p.sale.discountPercent, startsAt: p.sale.startsAt, endsAt: p.sale.endsAt }
        : undefined,
  };
});

let originalPrice = 0, totalAmount = 0, totalQuantity = 0;
for (const i of items) {
  originalPrice += i.priceSnapshot * i.quantity;
  totalAmount += i.finalPriceSnapshot * i.quantity;   // multiply by quantity
  totalQuantity += i.quantity;
}

return NextResponse.json({
  success: true,
  message: "cart items fetched successfully",
  cart: { ...cart, items },
  summary: { originalPrice, totalAmount, totalQuantity, totalSaving: originalPrice - totalAmount },
}, { status: 200 });


    // ✅ SAME SUMMARY LOGIC (use snapshot)
    // let totalAmount = 0;
    // let totalSaving = 0;
    // let originalPrice = 0;
    // let totalQuantity = 0;

    // for (const item of cart.items) {
    //   const original = item.priceSnapshot * item.quantity;
    //   const final = item.finalPriceSnapshot;
    //   originalPrice += original;
    //   totalAmount += final;
    //   totalSaving += original - final;
    //   totalQuantity += item.quantity;
    // }
    // await cart.save();
    // return NextResponse.json(
    //   {
    //     success: true,
    //     message: "cart items fetched successfully",
    //     cart,
    //     summary: {
    //       originalPrice,
    //       totalAmount,
    //       totalQuantity,
    //       totalSaving,
    //     },
    //   },
    //   { status: 200 }
    // );
  } catch (error) {
    console.log("error from server cart", error);
    return NextResponse.json(
      {
        success: false,
        message: "server error while fetching cart items.",
        error,
      },
      { status: 500 }
    );
  }
};
