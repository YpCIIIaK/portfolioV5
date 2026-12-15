"use client";

import { Printer } from "lucide-react";

export function PrintButton({ en }: { en: boolean }) {
  return (
    <button
      onClick={() => window.print()}
      className="flex items-center gap-1.5 rounded bg-teal-700 px-3 py-1.5 text-[13px] text-white hover:bg-teal-800"
    >
      <Printer size={14} /> {en ? "Print full resume" : "Печать полной версии"}
    </button>
  );
}
