import type { Metadata } from "next";
import { Syne, Space_Grotesk } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Vortize — Consultora de Implementación de IA para Pymes",
  description:
    "Implementamos inteligencia artificial que transforma tu negocio. Agentes de voz, chat y dashboards inteligentes para pymes latinoamericanas.",
  openGraph: {
    title: "Vortize — Implementamos IA que transforma tu negocio",
    description: "Consultora de implementación de IA para pymes. Automatiza procesos, reduce costos y toma mejores decisiones.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${syne.variable} ${spaceGrotesk.variable} antialiased bg-[#06060f]`}>
        {children}
      </body>
    </html>
  );
}
