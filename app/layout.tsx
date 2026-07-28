import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://clinica-thayse-mikaelli.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Clínica Thayse Mikaelli | Estética avançada em João Pessoa",
    template: "%s | Clínica Thayse Mikaelli",
  },
  description:
    "Clínica de estética avançada em João Pessoa com tecnologia, atendimento humanizado e protocolos personalizados para rosto e corpo. Agende sua avaliação.",
  keywords: [
    "clínica de estética em João Pessoa",
    "estética avançada João Pessoa",
    "ultrassom microfocado João Pessoa",
    "limpeza de pele João Pessoa",
    "tratamento corporal João Pessoa",
    "Clínica Thayse Mikaelli",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Clínica de Estética Thayse Mikaelli",
    title: "Clínica Thayse Mikaelli | Estética avançada em João Pessoa",
    description:
      "Ciência, tecnologia e escuta para cuidar da sua beleza com naturalidade.",
    images: [
      {
        url: "/assets/images/foto-hero.jpg",
        width: 1080,
        height: 1080,
        alt: "Dra. Thayse Mikaelli",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clínica Thayse Mikaelli",
    description: "Estética avançada em João Pessoa.",
    images: ["/assets/images/foto-hero.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  other: {
    "codex-preview": "development",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#303728",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
