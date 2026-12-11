"use client";
import { useMemo, useState } from "react";
import { useGetCustomersQuery, useGetCustomerByIdQuery, useDeleteCustomerMutation } from "../customer.api";
import { toast } from "sonner";
import { ICustomer } from "@/app/admin/AdminType";

export const useCustomers = () => {
  const limit = 10;
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<ICustomer | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const queryArgs = useMemo(
    () => ({ limit, page, q: debouncedSearch }),
    [limit, page, debouncedSearch]
  );

  const { data, isLoading, refetch } = useGetCustomersQuery(queryArgs, {
    refetchOnMountOrArgChange: true,
  });

  const [deleteCustomer] = useDeleteCustomerMutation();

  const handleSearchChange = (value: string) => {
    setSearch(value);
    const timer = setTimeout(() => {
      setDebouncedSearch(value);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  };

  const handleViewDetails = (customer: ICustomer) => {
    setSelectedCustomer(customer);
    setDetailOpen(true);
  };

  const handleDelete = (customer: ICustomer) => {
    setSelectedCustomer(customer);
    setDeleteOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedCustomer) return;
    try {
      await deleteCustomer(selectedCustomer._id).unwrap();
      toast.success("Customer deleted");
      setDeleteOpen(false);
      setSelectedCustomer(null);
      refetch();
    } catch (error) {
      const err = error as { data?: { message?: string } };
      toast.error(err.data?.message || "Failed to delete customer");
    }
  };

  return {
    // Data
    customers: data?.customers || [],
    pagination: data?.pagination,
    total: data?.pagination?.total || 0,
    pages: data?.pagination?.pages || 1,

    // Loading states
    isLoading,

    // Filters
    search,
    setSearch: handleSearchChange,
    page,
    setPage,

    // Actions
    handleViewDetails,
    handleDelete,

    // Modals
    selectedCustomer,
    detailOpen,
    setDetailOpen,
    deleteOpen,
    setDeleteOpen,
    confirmDelete,
  };
};

export const useCustomerById = (id: string) => {
  const { data, isLoading } = useGetCustomerByIdQuery(id, { skip: !id });
  return { customer: data?.customer, isLoading };
};