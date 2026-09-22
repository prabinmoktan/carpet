import { dbConnect } from "@/app/admin/lib/database/db";
import { getAuthenticatedUser } from "@/app/admin/lib/getAuthenticatedUser";
import Product from "@/app/admin/lib/models/product.model";
import { stripe } from "@/app/admin/lib/stripe";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";

//1. get user
//2.if user not found thrown error (handle carfeully);

export const POST = async (req: NextRequest) => {
  await dbConnect();
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized/User not found" },
        { status: 401 }
      );
    }
    const { items } = await req.json();
    if (!items || items.length === 0) {
      return NextResponse.json(
        { success: false, message: "No items provided" },
        { status: 401 }
      );
    }

    const invalidItems = items.find(
      (item) => !mongoose.Types.ObjectId.isValid(item.productId)
    );

    if (invalidItems) {
      return NextResponse.json(
        {
          success: false,
          message: `Invalid product id: ${invalidItems.productId}`,
        },
        { status: 401 }
      );
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const productIds = items.map(
      (item: any) => new mongoose.Types.ObjectId(item.productId)
    );

    const products = await Product.find({ _id: { $in: productIds } });
    if (products.length !== items.length) {
      return NextResponse.json(
        { success: false, message: "One or more products could not be found" },
        { status: 404 }
      );
    }

    //build stripe line items from server side product-data
    //never trust price/title or product details sent from the client for a payment session

    const line_items = items.map((item: any) => {
      const product = products.find((p) => p._id.toString() === item.productId);
      if (!product) {
        throw new Error(`Product ${item.productId} not found`);
      }
      return {
        price_data: {
            currency: 'usd',
            product_data: {
                name: product.name
            },
            unit_amount: Math.round(product.price * 100)
        },
        quantity: item.quantity
      }
    });

    const sessions = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["stripe"],
      line_items: line_items,
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,

      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout`,
      customer_creation: "always",
      billing_address_collection: "required",
      shipping_address_collection: {
        allowed_countries: ["NP", "US",
            "AE", // United Arab Emirates
            "SA", // Saudi Arabia
            "QA", // Qatar
            "KW", // Kuwait
            "BH", // Bahrain
            "OM", // Oman
            "JO", // Jordan
            "IL", // Israel
            "LB", // Lebanon
            ],
      },

      metadata: {
        orderId: order
        source: "website",
      },
    });

    return NextResponse.json(
      { success: true, sessionId: sessions.id, url: sessions.url },
      { status: 200 }
    );
  } catch (error) {
    console.log('stripe checkout error:',error)
    return NextResponse.json({success: false,message: "checkout failed" }, {status: 500})
  }
};
