"use client";

import { useEffect } from "react";

export type ToastTipo = "sucesso" | "erro" | "info";

interface ToastProps {
  mensagem: string;
  tipo: ToastTipo;
  visivel: boolean;
  onFechar: () => void;
}

const configs = {
  sucesso: { bg: "bg-green-600", icon: "✓" },
  erro: { bg: "bg-red-600", icon: "✕" },
  info: { bg: "bg-blue-600", icon: "i" },
};

export function Toast({ mensagem, tipo, visivel, onFechar }: ToastProps) {
  useEffect(() => {
    if (visivel) {
      const t = setTimeout(onFechar, 3500);
      return () => clearTimeout(t);
    }
  }, [visivel, onFechar]);

  if (!visivel) return null;

  const { bg, icon } = configs[tipo];

  return (
    <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-white text-sm font-medium ${bg} animate-in slide-in-from-bottom-2`}>
      <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">
        {icon}
      </span>
      {mensagem}
      <button onClick={onFechar} className="ml-2 opacity-70 hover:opacity-100 text-xs">✕</button>
    </div>
  );
}
