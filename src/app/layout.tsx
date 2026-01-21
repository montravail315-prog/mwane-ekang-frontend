import type { Metadata } from "next";
import { Inter } from 'next/font/google';
import "@/styles/globals.css";
import { AuthProvider } from '@/context/AuthContext';
import { UIProvider } from '@/context/UIContext';
import { BookingProvider } from '@/context/BookingContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Mwane Ekang - Voyagez au Gabon',
  description: 'Application de réservation de billets de bus premium au Gabon.',
  manifest: '/manifest.json',
  themeColor: '#4f46e5',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Mwane Ekang',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <UIProvider>
          <AuthProvider>
            <BookingProvider>
              {children}
            </BookingProvider>
          </AuthProvider>
        </UIProvider>
      </body>
    </html>
  );
}
