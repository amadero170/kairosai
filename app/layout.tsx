import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kairos — Sistemas para empresas en operación",
  description:
    "Entendemos cómo opera tu empresa, encontramos contigo las oportunidades de mayor impacto y construimos el sistema para que tu empresa opere con datos.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

// <html> and <body> live in app/[locale]/layout.tsx so `lang` follows the page's locale
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
