"use client";
import React, { useState } from "react";
import { Search, Mail, MapPin, Phone, Calendar, CreditCard, MoreVertical, Trash2, Eye } from "lucide-react";
import Pagination from "@/app/components/Pagination/Pagination";
import AppModal from "@/app/components/AppModal/AppModal";
import TableSkeleton from "@/app/components/TableSkeleton/TableSkeleton";
import AdminBadge from "@/app/admin/AdminUi/AdminBadge/AdminBadge";
import { useCustomers } from "../CustomerHooks/useCustomer";
import { ICustomer } from "@/app/admin/AdminType";

const formatCurrency = (n = 0) => `QAR ${n.toLocaleString()}`;
const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const RoleBadge = ({ role }: { role: ICustomer["role"] }) => {
  const statusMap: Record<ICustomer["role"], "active" | "scheduled" | "default" | "low"> = {
    admin: "active",
    moderator: "scheduled",
    user: "default",
  };
  return (
    <AdminBadge
      title={role.charAt(0).toUpperCase() + role.slice(1)}
      status={statusMap[role]}
    />
  );
};

const CustomerRow = ({
  customer,
  onViewDetails,
  onDelete,
}: {
  customer: ICustomer;
  onViewDetails: (customer: ICustomer) => void;
  onDelete: (customer: ICustomer) => void;
}) => {
  return (
    <tr className="border-t border-stone-100 hover:bg-stone-50">
      <td className="px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-semibold">
            {customer.firstName.charAt(0).toUpperCase()}{customer.lastName.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-medium text-stone-900 capitalize">
              {customer.firstName} {customer.lastName}
            </p>
            <p className="text-sm text-stone-500">{customer.email}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-4">
        <RoleBadge role={customer.role} />
      </td>
      <td className="px-4 py-4 text-stone-700">
        <div className="flex items-center gap-1">
          <Mail className="h-3.5 w-3.5 text-stone-400" />
          <span>{customer.ordersCount} orders</span>
        </div>
      </td>
      <td className="px-4 py-4 text-stone-700 font-medium">
        {formatCurrency(customer.totalSpent)}
      </td>
      <td className="px-4 py-4 text-stone-500">
        {customer.lastOrderAt ? formatDate(customer.lastOrderAt) : "—"}
      </td>
      <td className="px-4 py-4 text-stone-500">
        {formatDate(customer.createdAt)}
      </td>
      <td className="px-4 py-4">
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={() => onViewDetails(customer)}
            className="p-1.5 rounded-md text-stone-500 hover:text-stone-700 hover:bg-stone-100 transition-colors"
            aria-label="View details"
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(customer)}
            className="p-1.5 rounded-md text-red-500 hover:text-red-700 hover:bg-red-50 transition-colors"
            aria-label="Delete customer"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </td>
    </tr>
  );
};

const CustomerData = () => {
  const {
    customers,
    pagination,
    total,
    pages,
    isLoading,
    search,
    setSearch,
    page,
    setPage,
    handleViewDetails,
    handleDelete,
    selectedCustomer,
    detailOpen,
    setDetailOpen,
    deleteOpen,
    setDeleteOpen,
    confirmDelete,
  } = useCustomers();

  if (isLoading) return <TableSkeleton />;

  return (
    <>
      <div className="mb-8">
        <p className="text-stone-500">People</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-stone-900">Customers</h1>
        <p className="mt-3 text-stone-500">Manage customer accounts and view order history.</p>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white">
        {/* Header + search */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 border-b border-stone-100">
          <div>
            <h2 className="font-bold text-sm text-stone-900">All Customers</h2>
            <p className="text-xs text-stone-500 mt-1">{total} customers total</p>
          </div>
          <label className="relative">
            <span className="sr-only">Search customers</span>
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-stone-400" aria-hidden />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email…"
              className="w-72 rounded-xl border border-stone-200 py-2.5 pl-9 pr-3 text-sm focus:border-amber-600 focus:outline-none"
            />
          </label>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="bg-stone-50 text-stone-500 text-xs uppercase tracking-wider">
              <tr className="[&>th]:px-4 [&>th]:py-3 [&>th]:font-semibold">
                <th className="pl-4">Customer</th>
                <th>Role</th>
                <th>Orders</th>
                <th>Total Spent</th>
                <th>Last Order</th>
                <th>Joined</th>
                <th className="pr-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {customers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-stone-500">
                    No customers found.
                  </td>
                </tr>
              ) : (
                customers.map((customer) => (
                  <CustomerRow
                    key={customer._id}
                    customer={customer}
                    onViewDetails={handleViewDetails}
                    onDelete={handleDelete}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 px-6 py-4 text-sm text-stone-500">
          <p>{total} {total === 1 ? "customer" : "customers"}</p>
          <Pagination page={page} totalPages={pages} onPageChange={setPage} />
        </div>
      </div>

      {/* Detail Modal */}
      <AppModal
        open={detailOpen}
        title={`${selectedCustomer?.firstName} ${selectedCustomer?.lastName}`}
        description={
          selectedCustomer && (
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="font-semibold text-stone-900">Email</p>
                  <p className="text-stone-600 flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    {selectedCustomer.email}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-stone-900">Role</p>
                  <p className="text-stone-600 capitalize">{selectedCustomer.role}</p>
                </div>
                <div>
                  <p className="font-semibold text-stone-900">Orders</p>
                  <p className="text-stone-600 flex items-center gap-2">
                    <CreditCard className="h-4 w-4" />
                    {selectedCustomer.ordersCount}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-stone-900">Total Spent</p>
                  <p className="text-stone-600 font-medium">{formatCurrency(selectedCustomer.totalSpent)}</p>
                </div>
                <div className="md:col-span-2">
                  <p className="font-semibold text-stone-900">Member Since</p>
                  <p className="text-stone-600 flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {formatDate(selectedCustomer.createdAt)}
                  </p>
                </div>
                {selectedCustomer.lastOrderAt && (
                  <div className="md:col-span-2">
                    <p className="font-semibold text-stone-900">Last Order</p>
                    <p className="text-stone-600 flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {formatDate(selectedCustomer.lastOrderAt)}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )
        }
        onCancel={() => setDetailOpen(false)}
        onConfirm={() => setDetailOpen(false)}
      />

      {/* Delete Confirmation Modal */}
      <AppModal
        open={deleteOpen}
        title="Delete Customer?"
        description={
          <>
            Are you sure you want to delete <b>{selectedCustomer?.firstName} {selectedCustomer?.lastName}</b>? This
            action can&apos;t be undone and will remove all their data.
          </>
        }
        onCancel={() => setDeleteOpen(false)}
        onConfirm={confirmDelete}
      />
    </>
  );
};

export default CustomerData;