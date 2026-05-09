import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Recuperação de Contas Digitais | BSB Escritório de Advogados",
  description:
    "Advocacia em Direito Digital para contas hackeadas, bloqueadas ou banidas em Instagram, WhatsApp, Facebook, Google e plataformas de venda.",
  keywords: [
    "recuperar conta Instagram",
    "conta hackeada",
    "conta banida WhatsApp",
    "advogado direito digital",
    "recuperação de contas digitais",
    "BSB Escritório de Advogados",
    "Dr. Luiz Braz de Melo Machado Junior",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Recuperação de Contas Digitais | BSB Escritório de Advogados",
    description:
      "Atuação jurídica para recuperar contas bloqueadas, hackeadas ou banidas em plataformas digitais.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${playfair.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
