import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { PwaRegister } from "@/components/pwa-register";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://ovy-app.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: "Ovy — Pare de ouvir áudio do WhatsApp",
    template: "%s | Ovy",
  },
  description:
    "Ovy transcreve áudios do WhatsApp em texto — no computador com a extensão pro WhatsApp Web, ou no celular compartilhando o áudio. Rápido e sem cartão de crédito.",
  openGraph: {
    title: "Ovy — Pare de ouvir áudio do WhatsApp",
    description:
      "Transcreva qualquer áudio do WhatsApp em texto, no computador ou no celular. Menos tempo ouvindo, mais tempo respondendo.",
    url: APP_URL,
    siteName: "Ovy",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/brand/ovy-logo.png", width: 1181, height: 1181, alt: "Ovy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ovy — Pare de ouvir áudio do WhatsApp",
    description:
      "Transcreva qualquer áudio do WhatsApp em texto, no computador ou no celular.",
    images: ["/brand/ovy-logo.png"],
  },
  appleWebApp: {
    capable: true,
    title: "Ovy",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#111B36",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-neutral-900">
        {children}
        <Toaster richColors position="top-center" />
        <PwaRegister />
      </body>
    </html>
  );
}
