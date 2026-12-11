"use client";
import ProductTable from "@/app/admin/AdminUi/ProductTable/ProductTable";
import { ProductTableHeader } from "@/app/constant";
import React, { useState }  from "react";
import AppModal from "@/app/components/AppModal/AppModal";
import Pagination from "@/app/components/Pagination/Pagination";
import { ProductFormValues } from "@/app/admin/AdminType";
import { useProduct } from "../ProductHooks/useProduct";
import TableSkeleton from "@/app/components/TableSkeleton/TableSkeleton";

const ProductData = () => {
  const {
    data,
    isLoading,
    page,
    setPage,
    handleEdit,
    handleDelete,
    confirmDelete,
    open,
    setOpen,
  } = useProduct();

  const [selected, setSelected] = useState<ProductFormValues | null>()

  if(isLoading)return <TableSkeleton/>


  return (
    <>
      <ProductTable
        columns={ProductTableHeader}
        data={data?.response || []}
        onEdit={(product) => handleEdit(product)}
        onDelete={(product: ProductFormValues) => {
          setSelected(product)
          handleDelete(product)}
        }
      />
      <div className="flex w-full justify-center mt-4">
        <Pagination
          page={page}
          totalPages={data?.pagination?.pages || 1}
          onPageChange={setPage}
        />
      </div>
      <AppModal
        open={open}
        title={"Delete Product?"}
        description={
          <>
          Are you sure you want to delete <b className="capitalize">{selected?.title}</b>? This action can&apos;t be undone.
          </>
        }
        onCancel={() => setOpen(false)}
        onConfirm={() => confirmDelete()}
      />
    </>
  );
};

export default ProductData;
