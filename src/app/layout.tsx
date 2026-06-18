import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gestão de Pessoal · ISPMOXICO",
  description: "Sistema de Gestão de Recursos Humanos — Luena-Moxico, Angola",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body className="antialiased">{children}</body>
    </html>
  );
}
