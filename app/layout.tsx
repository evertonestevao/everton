import "./globals.css";
import { Geist, Newsreader } from "next/font/google";
import type { Metadata, Viewport } from "next";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Everton Estevão — Sistemas de Informação e pesquisa aplicada",
  description:
    "Arquitetura escalável e pesquisa aplicada: IoT, monitoramento em tempo real e arquitetura de software.",
};

export const viewport: Viewport = {
  themeColor: "#fbfaf7",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={cn("font-sans", geist.variable, newsreader.variable)}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
