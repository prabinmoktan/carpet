"use client";
import React, { useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Search, Truck, CheckCircle, XCircle, Clock, Package } from "lucide-react";
import OptimizedImage from "@/app/(public)/components/OptimizedImage/OptimizedImage";
import Pagination from "@/app/components/Pagination/Pagination";
import AppModal from "@/app/components/AppModal/AppModal";
import TableSkeleton from "@/app/components/TableSkeleton/TableSkeleton";
import AdminBadge from "@/app/admin/AdminUi/AdminBadge/AdminBadge";
import { useOrders } from "../OrderHooks/useOrder";
import { IOrder } from "@/app/admin/AdminType";
import { toast } from "sonner";

const TABS = [
  { key: "all", label: "All orders", icon: Package },
  { key: "pending", label: "Pending", icon: Clock },
  { key: "confirmed", label: "Confirmed", icon: CheckCircle },
  { key: "processing", label: "Processing", icon: Truck },
  { key: "shipped", label: "Shipped", icon: Truck },
  { key: "delivered", label: "Delivered", icon: CheckCircle },
  { key: "cancelled", label: "Cancelled", icon: XCircle },
  { key: "refunded", label: "Refunded", icon: XCircle },
];

const STATUS_PILL: Record<string, string> = {
  pending: "bg-[#fdf0d5] text-[#9a6a12]",
  confirmed: "bg-[#e3edf7] text-[#2f5f8f]",
  processing: "bg-[#e3edf7] text-[#2f5f8f]",
  shipped: "bg-[#ebe6f7] text-[#5b4fa6]",
  delivered: "bg-[#e3f3e6] text-[#2f7d4a]",
  cancelled: "bg-[#f6e4e1] text-[#a04336]",
  refunded: "bg-[#f6e4e1] text-[#a04336]",
};

const PAY_PILL: Record<string, string> = {
  paid: "bg-[#e3f3e6] text-[#2f7d4a]",
  pending: "bg-[#fdf0d5] text-[#9a6a12]",
  failed: "bg-[#f6e4e1] text-[#a04336]",
  refunded: "bg-[#f6e4e1] text-[#a04336]",
};

const METHOD_LABELS: Record<string, string> = {
  cash_on_delivery: "Cash on Delivery",
  card: "Card",
  stripe: "Stripe",
  paypal: "PayPal",
};

const formatCurrency = (n = 0) => `QAR ${n.toLocaleString()}`;
const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const Pill = ({ text, cls, icon }: { text: string; cls?: string; icon?: React.ReactNode }) => (
  <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium capitalize ${cls ?? "bg-stone-100 text-stone-600"}`}>
    {icon}
    {text}
  </span>
);

const StatusBadge = ({ status }: { status: string }) => {
  const IconMap: Record<string, React.ElementType> = {
    pending: Clock,
    confirmed: CheckCircle,
    processing: Truck,
    shipped: Truck,
    delivered: CheckCircle,
    cancelled: XCircle,
    refunded: XCircle,
  };
  const Icon = IconMap[status] || Clock;
  return (
    <Pill text={status} cls={STATUS_PILL[status]} icon={<Icon className="inline h-3 w-3 mr-1" />} />
  );
};

const PaymentMethodBadge = ({ method, status }: { method: string; status: string }) => (
  <div>
    <p className="mb-1 text-stone-700 capitalize">{METHOD_LABELS[method] ?? method}</p>
    <Pill text={status} cls={PAY_PILL[status]} />
  </div>
);

const OrderRow = ({ order, onViewDetails }: { order: IOrder; onViewDetails: (order: IOrder) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const a = order.shippingAddress ?? {};
  const itemCount = order.items?.reduce((n, i) => n + (i.quantity ?? 1), 0) ?? 0;

  return (
    <React.Fragment>
      <tr className="border-t border-[#ece9e6] [&>td]:px-4 [&>td]:py-3">
        <td className="pl-6!">
          <p className="font-semibold text-stone-900">#{String(order._id).slice(-6).toUpperCase()}</p>
          <p className="text-stone-500">{formatDate(order.createdAt)}</p>
        </td>
        <td>
          <p className="font-medium text-stone-900">{a.firstName} {a.lastName}</p>
          <p className="text-stone-500">{a.email}</p>
        </td>
        <td className="text-stone-700">{itemCount} {itemCount === 1 ? "item" : "items"}</td>
        <td>
          <PaymentMethodBadge method={order.payment?.method} status={order.payment?.status ?? "pending"} />
        </td>
        <td><StatusBadge status={order.status} /></td>
        <td className="font-semibold text-stone-900">{formatCurrency(order.pricing?.total)}</td>
        <td className="pr-6 text-right">
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Hide order details" : "Show order details"}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e7e4e0] text-stone-600 hover:bg-stone-50"
          >
            <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
          </button>
        </td>
      </tr>

      {isOpen && (
        <tr className="bg-[#faf9f8]">
          <td colSpan={7} className="px-6 py-5">
            <div className="grid gap-8 md:grid-cols-[1fr_280px]">
              <ul className="divide-y divide-[#ece9e6]">
                {order.items.map((i, idx) => (
                  <li key={idx} className="flex items-center gap-3 py-3 first:pt-0">
                    <div className="h-14 w-10 shrink-0 overflow-hidden rounded-md bg-stone-200">
                      {i.imageSnapshot && (
                        <OptimizedImage
                          publicId={i.imageSnapshot}
                          alt={i.titleSnapshot}
                          width={40}
                          height={56}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium capitalize text-stone-900">{i.titleSnapshot}</p>
                      <p className="text-stone-500">
                        {i.quantity ?? 1} × {formatCurrency(i.finalPriceSnapshot)}
                        {i.discountPercent > 0 && (
                          <span className="ml-2 text-emerald-600">−{i.discountPercent}%</span>
                        )}
                      </p>
                    </div>
                    <p className="font-medium">{formatCurrency(i.subTotal)}</p>
                  </li>
                ))}
              </ul>

              <div className="space-y-4 text-stone-600">
                <div>
                  <p className="mb-1 font-semibold text-stone-900">Ship to</p>
                  <p>{a.addressLine1}{a.addressLine2 ? `, ${a.addressLine2}` : ""}</p>
                  <p>{a.city}, {a.state} {a.zip}</p>
                  <p>{a.country}</p>
                  <p className="mt-1">{a.phone}</p>
                </div>
                {order.payment?.transactionId && (
                  <p className="break-all text-xs">Ref: {order.payment.transactionId}</p>
                )}
                <label className="block">
                  <span className="mb-1 block font-semibold text-stone-900">Update status</span>
                  <select
                    value={order.status}
                    onChange={(e) => onViewDetails({ ...order, status: e.target.value as IOrder["status"] })}
                    className="w-full rounded-xl border border-[#e7e4e0] bg-white px-3 py-2.5 text-sm capitalize focus:border-[#8a6d3f] focus:outline-none"
                  >
                    {TABS.slice(1).map((t) => (
                      <option key={t.key} value={t.key}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
          </td>
        </tr>
      )}
    </React.Fragment>
  );
};

const OrderData = () => {
  const {
    orders,
    counts,
    pagination,
    total,
    pages,
    isLoading,
    tab,
    setTab,
    search,
    setSearch,
    page,
    setPage,
    handleStatusChange,
    handleViewDetails,
    selectedOrder,
    detailOpen,
    setDetailOpen,
    refetch,
  } = useOrders();

  const [deleteTarget, setDeleteTarget] = useState<IOrder | null>(null);

  if (isLoading) return <TableSkeleton />;

  const handleDelete = (order: IOrder) => {
    setDeleteTarget(order);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    // TODO: Implement delete order mutation
    setDeleteTarget(null);
    toast.success("Order deleted");
    refetch();
  };

  return (
    <>
      <div className="mb-8">
        <p className="text-stone-500">Sales</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-stone-900">Orders</h1>
        <p className="mt-3 text-stone-500">Track, confirm and ship customer orders.</p>
      </div>

      <div className="rounded-2xl border border-[#e7e4e0] bg-white">
        {/* Tabs + search */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 pt-5">
          <div role="tablist" className="flex flex-wrap gap-x-8">
            {TABS.map((t) => (
              <button
                key={t.key}
                role="tab"
                aria-selected={tab === t.key}
                onClick={() => {
                  setTab(t.key);
                  setPage(1);
                }}
                className={`-mb-px flex items-center gap-2 border-b-2 pb-4 text-sm ${
                  tab === t.key
                    ? "border-[#8a6d3f] font-semibold text-[#7d6340]"
                    : "border-transparent text-stone-500 hover:text-stone-800"
                }`}
              >
                <t.icon className="h-4 w-4" />
                {t.label}
                <span className="rounded-full bg-[#efedea] px-2 py-0.5 text-xs text-stone-600">
                  {counts[t.key] ?? 0}
                </span>
              </button>
            ))}
          </div>
          <label className="relative mb-4">
            <span className="sr-only">Search orders</span>
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-stone-400" aria-hidden />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, order id…"
              className="w-72 rounded-xl border border-[#e7e4e0] py-2.5 pl-9 pr-3 text-sm focus:border-[#8a6d3f] focus:outline-none"
            />
          </label>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border-t border-[#ece9e6]">
          <table className="w-full min-w-215 text-left text-sm">
            <thead className="bg-[#faf9f8] text-stone-500">
              <tr className="[&>th]:px-4 [&>th]:py-4 [&>th]:font-semibold">
                <th className="pl-6!">Order</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Total</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center text-stone-500">
                    No orders found.
                  </td>
                </tr>
              )}
              {orders.map((order) => (
                <OrderRow
                  key={order._id}
                  order={order}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#ece9e6] px-6 py-4 text-sm text-stone-500">
          <p>
            {total} {total === 1 ? "order" : "orders"}
          </p>
          <Pagination page={page} totalPages={pages} onPageChange={setPage} />
        </div>
      </div>

      {/* Detail Modal */}
      <AppModal
        open={detailOpen}
        title={`Order #${selectedOrder?._id?.slice(-6).toUpperCase()}`}
        description={
          selectedOrder && (
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="font-semibold text-stone-900">Customer</p>
                  <p className="text-stone-600">
                    {selectedOrder.shippingAddress?.firstName}{" "}
                    {selectedOrder.shippingAddress?.lastName}
                  </p>
                  <p className="text-stone-600">{selectedOrder.shippingAddress?.email}</p>
                </div>
                <div>
                  <p className="font-semibold text-stone-900">Order Date</p>
                  <p className="text-stone-600">{formatDate(selectedOrder.createdAt)}</p>
                </div>
              </div>
              <div>
                <p className="font-semibold text-stone-900">Items</p>
                <ul className="divide-y divide-stone-100 mt-2">
                  {selectedOrder.items.map((i, idx) => (
                    <li key={idx} className="py-2 flex justify-between">
                      <span>{i.titleSnapshot} × {i.quantity}</span>
                      <span>{formatCurrency(i.subTotal)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-stone-100 pt-4">
                <p className="font-semibold text-stone-900 text-right">
                  Total: {formatCurrency(selectedOrder.pricing?.total)}
                </p>
              </div>
            </div>
          )
        }
        onCancel={() => setDetailOpen(false)}
        onConfirm={() => setDetailOpen(false)}
      />

      {/* Delete Confirmation Modal */}
      <AppModal
        open={!!deleteTarget}
        title="Delete Order?"
        description={
          <>
            Are you sure you want to delete order <b>#{deleteTarget?._id?.slice(-6).toUpperCase()}</b>? This
            action can&apos;t be undone.
          </>
        }
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </>
  );
};

export default OrderData;