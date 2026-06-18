import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "V4mos · O Sistema Nervoso do seu Marketing",
  description:
    "Plataforma de inteligência de marketing que transforma o Método V4 em tecnologia. Diagnóstico, planejamento, acompanhamento e IA — em uma única plataforma.",
  keywords: ["marketing", "V4", "IA", "diagnóstico", "dashboard", "plataforma"],
  openGraph: {
    title: "V4mos · O Sistema Nervoso do seu Marketing",
    description:
      "A plataforma que transformou o método V4 em tecnologia para acelerar seu marketing.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  );
}
