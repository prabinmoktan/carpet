import { Plus } from "lucide-react";
import Link from "next/link";
import React from "react";

const AddProductButton = () => {
  return (
    <Link
      href="/admin/products/addProducts"
      className=" w-fit rounded-md bg-amber-500 px-4 py-2 text-sm font-medium text-white hover:bg-amber-600 flex gap-3 items-center "
    >
      <Plus size={15} />
      Add product
    </Link>
  );
};

export default AddProductButton;
