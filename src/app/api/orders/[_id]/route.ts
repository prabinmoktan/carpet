// app/api/admin/orders/[id]/route.ts  — PATCH: change an order's status
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { dbConnect } from "@/app/admin/lib/database/db";
import { getAuthenticatedUser } from "@/app/admin/lib/getAuthenticatedUser";
import { Order } from "@/app/admin/lib/models/checkout.model";

// Make sure your Order schema's `status` enum allows all of these.
const STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

export const PATCH = async (req: NextRequest, { params }: { params: Promise<{ _id: string }> }) => {
  await dbConnect();
  try {
    const admin = await getAuthenticatedUser();
    if (!admin || admin.role !== "admin")
      return NextResponse.json({ success: false, message: "Admin only" }, { status: 403 });

    const { _id: id } = await params;
    const { status } = await req.json();

    if (!mongoose.Types.ObjectId.isValid(id))
      return NextResponse.json({ success: false, message: "Invalid order id" }, { status: 400 });
    if (!STATUSES.includes(status))
      return NextResponse.json({ success: false, message: "Invalid status" }, { status: 400 });

    const order = await Order.findById(id);
    if (!order) return NextResponse.json({ success: false, message: "Order not found" }, { status: 404 });

    order.status = status;
    // Cash on delivery is paid when the parcel arrives
    if (status === "delivered" && order.payment?.method === "cash_on_delivery") {
      order.payment.status = "paid";
      order.payment.paidAt = new Date();
    }
    await order.save();

    return NextResponse.json({ success: true, message: "Order updated", order });
  } catch (error) {
    console.error("PATCH /api/admin/orders/[id] error:", error);
    return NextResponse.json({ success: false, message: "Server error while updating the order" }, { status: 500 });
  }
};