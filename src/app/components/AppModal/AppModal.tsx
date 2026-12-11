

"use client";

import { Trash2 } from "lucide-react";
import { ReactNode } from "react";

interface AppModalProps {
  open: boolean;
  title: string;
  description: ReactNode;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function AppModal({ open, title, description, onCancel, onConfirm }: AppModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onCancel}>
      <div
        className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fcefed] text-[#b9483b]">
          <Trash2 className="" size={18} />
        </span>

        <h2 className="mt-8  text-[#2b2724]">{title}</h2>
        <p className="mt-4 text-sm text-[#77726c]">{description}</p>

        <div className="mt-8 flex justify-end gap-3">
          <button
            autoFocus
            onClick={onCancel}
            className="rounded-lg border border-[#e2dfdb] px-6 py-3 text-sm font-semibold text-[#4a4640] hover:bg-stone-50 focus:outline  focus:outline-offset-2 focus:outline-[#a8884f]"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex items-center gap-2 rounded-lg bg-[#b04a40] px-5 py-3 text-sm font-semibold text-white hover:bg-[#9c4037]"
          >
            <Trash2 className="h-4 w-4" />
            Delete product
          </button>
        </div>
      </div>
    </div>
  );
}