"use client";
import { Eye, FileSearchCorner, SlidersHorizontal,   Trash2  } from "lucide-react";

import React, { ReactNode } from "react";


export interface Column<T> {
  header: string;
  accessor: keyof T | ((item: T) => ReactNode);
}

interface DynamicTableProps<T> {
  columns: Column<T>[];
  data: T[];
  onEdit: (item: T) => void;
  onDelete: (item: T) => void;
}

const ProductTable = <T,>({
  columns,
  data,
  onDelete,
  onEdit,
}: DynamicTableProps<T>) => {
  return (
    <>
      <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
        <div className="flex justify-between px-4 py-5 border-b border-accent">
            <div>
              <h1 className="font-bold text-sm">All Products </h1>
            </div>
            <div className="flex gap-5">
              <div className="flex border rounded-md border-accent items-center">
                <FileSearchCorner size={20} />
                <input
                  type="search"
                  placeholder="Search Products..."
                  className="w-56 border-none border-stone-300 bg-white py-1.5 pl-8 pr-3 text-sm focus:border-stone-900 focus:outline-none"
                />
              </div>
              <div className="border-accent border  p-1 rounded-md flex gap-2 items-center">
                <SlidersHorizontal size={20} />
                <p className="font-semibold text-xs ">Filter</p>
              </div>
            </div>
          </div>
        <table className="w-full  text-left text-sm">
          <thead className="border-b border-stone-200 text-stone-500 text-xs bg-stone-100">
            <tr>
              {columns?.map((col, i) => (
                <th
                  key={i}
                  className="px-4 py-3 text-left font-medium text-gray-700"
                >
                  {col.header}
                </th>
              ))}
              <th className="px-4 py-3 text-left font-medium text-gray-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {data?.map((item, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-gray-50">
                {columns.map((col, colIndex) => {
                  let cellContent: ReactNode;

                  if (typeof col.accessor === "function") {
                    cellContent = col.accessor(item);
                  } else {
                    cellContent = item[col.accessor] as ReactNode;
                  }

                  return (
                    <td
                      key={colIndex}
                      className="px-4 py-3"
                    >
                      {cellContent}
                    </td>
                  );
                })}
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onEdit(item)}
                      className="p-1.5 rounded-md  transition-colors cursor-pointer"
                      aria-label="Edit"
                    >
                     <Eye size={18} />
                    </button>
                    <button
                      onClick={() => onDelete(item)}
                      className="p-1.5 rounded-md text-red-600 transition-colors cursor-pointer"
                      aria-label="Delete"
                    >
                      <Trash2 className="text-md" size={18}/>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {data?.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="px-4 py-4 text-center text-gray-500"
                >
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
       
      
    </>
  );
};
export default ProductTable;
