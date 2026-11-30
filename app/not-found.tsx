import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// The root layout only passes children through (see app/layout.tsx),
// so routes outside [locale] need their own <html> and <body>
export default function NotFound() {
  return (
    <html lang="es" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>
        <main className="min-h-screen flex flex-col items-center justify-center gap-3 px-4 text-center text-ink">
          <p className="text-5xl font-semibold">404</p>
          <p className="text-ink-2">Esta página no existe.</p>
          <a href="/" className="underline text-ink-2 hover:text-ink">
            Volver al inicio
          </a>
        </main>
      </body>
    </html>
  );
}
