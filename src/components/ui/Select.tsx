"use client";

import type { SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  options: { value: string; label: string }[];
}

export function Select({ label, error, id, options, className = "", ...props }: SelectProps) {
  const selectId = id ?? label.toLowerCase().replace(/\s/g, "-");
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={selectId} className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
        {label}
      </label>
      <select
        id={selectId}
        className={`w-full px-3 py-2.5 rounded-lg border text-sm text-slate-800
          bg-white transition-all outline-none appearance-none cursor-pointer
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          ${error ? "border-red-400 bg-red-50" : "border-slate-200 hover:border-slate-300"}
          ${className}`}
        {...props}
      >
        <option value="">Selecionar...</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
