// app/api/admin/orders/route.ts  — GET: paginated order list for the admin portal
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { dbConnect } from "@/app/admin/lib/database/db";
import { getAuthenticatedUser } from "@/app/admin/lib/getAuthenticatedUser";
import { Order } from "@/app/admin/lib/models/checkout.model";

const LIMIT = 10;

export const GET = async (req: NextRequest) => {
  await dbConnect();
  try {
    const admin = await getAuthenticatedUser();
    if (!admin || admin.role !== "admin")
      return NextResponse.json({ success: false, message: "Admin only" }, { status: 403 });

    const { searchParams } = new URL(req.url);
    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const status = searchParams.get("status");
    const q = searchParams.get("q")?.trim();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const filter: Record<string, any> = {};
    if (status && status !== "all") filter.status = status;
    if (q) {
      const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      filter.$or = [
        { "shippingAddress.firstName": rx },
        { "shippingAddress.lastName": rx },
        { "shippingAddress.email": rx },
        { "payment.transactionId": rx },
        ...(mongoose.Types.ObjectId.isValid(q) ? [{ _id: q }] : []),
      ];
    }

    const [orders, total, grouped] = await Promise.all([
      Order.find(filter).sort({ createdAt: -1 }).skip((page - 1) * LIMIT).limit(LIMIT).lean(),
      Order.countDocuments(filter),
      Order.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]), // tab counts ignore the filters
    ]);

    const counts: Record<string, number> = { all: 0 };
    for (const g of grouped) {
      counts[g._id] = g.count;
      counts.all += g.count;
    }

    return NextResponse.json({
      success: true,
      orders,
      counts,
      pagination: { total, page, pages: Math.max(1, Math.ceil(total / LIMIT)) },
    });
  } catch (error) {
    console.error("GET /api/admin/orders error:", error);
    return NextResponse.json({ success: false, message: "Server error while fetching orders" }, { status: 500 });
  }
};