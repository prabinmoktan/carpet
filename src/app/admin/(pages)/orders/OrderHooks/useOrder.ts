"use client";
import { useMemo, useState } from "react";
import { useGetOrdersQuery, useGetOrderByIdQuery, useUpdateOrderStatusMutation } from "../order.api";
import { toast } from "sonner";
import { IOrder } from "@/app/admin/AdminType";

export const useOrders = () => {
  const limit = 10;
  const [page, setPage] = useState(1);
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<IOrder | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const queryArgs = useMemo(
    () => ({ limit, page, status: tab, q: debouncedSearch }),
    [limit, page, tab, debouncedSearch]
  );

  const { data, isLoading, refetch } = useGetOrdersQuery(queryArgs, {
    refetchOnMountOrArgChange: true,
  });

  const [updateOrderStatus] = useUpdateOrderStatusMutation();

  const handleStatusChange = async (orderId: string, status: IOrder["status"]) => {
    try {
      await updateOrderStatus({ id: orderId, payload: { status } }).unwrap();
      toast.success("Order status updated");
      refetch();
    } catch (error) {
      const err = error as { data?: { message?: string } };
      toast.error(err.data?.message || "Failed to update status");
    }
  };

  const handleViewDetails = (order: IOrder) => {
    setSelectedOrder(order);
    setDetailOpen(true);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    const timer = setTimeout(() => {
      setDebouncedSearch(value);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  };

  return {
    // Data
    orders: data?.orders || [],
    counts: data?.counts || {},
    pagination: data?.pagination,
    total: data?.pagination?.total || 0,
    pages: data?.pagination?.pages || 1,

    // Loading states
    isLoading,

    // Filters
    tab,
    setTab,
    search,
    setSearch: handleSearchChange,
    page,
    setPage,

    // Actions
    handleStatusChange,
    handleViewDetails,

    // Detail modal
    selectedOrder,
    detailOpen,
    setDetailOpen,
    refetch,
  };
};

export const useOrderById = (id: string) => {
  const { data, isLoading } = useGetOrderByIdQuery(id, { skip: !id });
  return { order: data?.order, isLoading };
};