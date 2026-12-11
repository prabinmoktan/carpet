import { dbConnect } from "@/app/admin/lib/database/db";
import { getAuthenticatedUser } from "@/app/admin/lib/getAuthenticatedUser";
import Product from "@/app/admin/lib/models/product.model";
import { stripe } from "@/app/admin/lib/stripe";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";

// POST /api/checkout/create_payment
// Creates a Stripe Checkout Session for the given cart items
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
    
    const body = await req.json();
    const { items, currency = "qar" } = body;
    
    if (!items || items.length === 0) {
      return NextResponse.json(
        { success: false, message: "No items provided" },
        { status: 400 }
      );
    }

    // Validate product IDs
    const invalidItems = items.find(
      (item: { productId: string }) => !mongoose.Types.ObjectId.isValid(item.productId)
    );

    if (invalidItems) {
      return NextResponse.json(
        {
          success: false,
          message: `Invalid product id: ${invalidItems.productId}`,
        },
        { status: 400 }
      );
    }

    const productIds = items.map(
      (item: { productId: string }) => new mongoose.Types.ObjectId(item.productId)
    );

    const products = await Product.find({ _id: { $in: productIds } });
    if (products.length !== items.length) {
      return NextResponse.json(
        { success: false, message: "One or more products could not be found" },
        { status: 404 }
      );
    }

    // Build Stripe line items from server-side product data
    // Never trust price/title or product details sent from the client
    const line_items = items.map((item: { productId: string; quantity: number }) => {
      const product = products.find((p) => p._id.toString() === item.productId);
      if (!product) {
        throw new Error(`Product ${item.productId} not found`);
      }
      
      const price = product.price;
      const discountPercent = product.discountPercent || 0;
      const finalPrice = price - (price * discountPercent) / 100;
      
      return {
        price_data: {
          currency: currency.toLowerCase(),
          product_data: {
            name: product.title,
            images: product.images?.[0] ? [product.images[0]] : [],
            metadata: {
              productId: product._id.toString(),
            },
          },
          unit_amount: Math.round(finalPrice * 100), // Stripe expects amount in smallest currency unit
        },
        quantity: item.quantity,
      };
    });

    // Calculate total for metadata
    const totalAmount = line_items.reduce(
      (sum: number, item: { price_data: { unit_amount: number }; quantity: number }) => 
        sum + item.price_data.unit_amount * item.quantity, 0
    );

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items,
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout`,
      customer_creation: "always",
      billing_address_collection: "required",
      shipping_address_collection: {
        allowed_countries: [
          "NP", "US", "AE", "SA", "QA", "KW", "BH", "OM", "JO", "IL", "LB"
        ],
      },
      metadata: {
        userId: user.id,
        totalAmount: String(totalAmount),
        currency: currency.toUpperCase(),
        source: "website",
      },
      // Pre-fill customer email if available
      customer_email: user.email,
    });

    return NextResponse.json(
      { success: true, sessionId: session.id, url: session.url },
      { status: 200 }
    );
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to create checkout session" },
      { status: 500 }
    );
  }
};