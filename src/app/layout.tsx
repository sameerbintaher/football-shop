import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Football Shop BD | Premium Footballs & Soccer Equipment in Bangladesh',
  description: 'Import directly from China factory. Premium quality footballs, soccer balls for retail and wholesale. Custom logo printing available. Delivery across Bangladesh.',
  keywords: ['football', 'soccer ball', 'Bangladesh', 'wholesale', 'custom logo', 'sports equipment', 'football shop'],
  authors: [{ name: 'Football Shop BD' }],
  openGraph: {
    title: 'Football Shop BD | Premium Footballs in Bangladesh',
    description: 'Import directly from China factory. Premium quality footballs for retail and wholesale.',
    type: 'website',
    locale: 'en_BD',
    siteName: 'Football Shop BD',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <AuthProvider>
          <CartProvider>
            <div className="min-h-screen flex flex-col">
              <Header />
              <main className="flex-grow">{children}</main>
              <Footer />
            </div>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
