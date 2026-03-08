import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Empiric Brand Analysis",
  description:
    "Plataforma de análisis de marca basada en datos. Mide, analiza y optimiza el rendimiento de tu marca.",
  keywords: ["brand analysis", "análisis de marca", "empiric", "marketing analytics"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="font-sans antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
