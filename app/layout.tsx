import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Jurisdição — Inteligência artificial para escritórios de advocacia',
  description:
    'Plataforma para escritórios de advocacia: organize clientes e processos e deixe a inteligência artificial cuidar do trabalho repetitivo, com a sua aprovação em cada passo. Em conformidade com a LGPD.',
  openGraph: {
    title: 'Jurisdição',
    description:
      'Inteligência artificial para escritórios de advocacia trabalharem melhor — sempre com a sua aprovação. Em conformidade com a LGPD.',
    type: 'website',
    locale: 'pt_BR',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${sans.variable} font-sans`}>{children}</body>
    </html>
  );
}
