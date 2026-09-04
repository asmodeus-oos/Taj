import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Cormorant_Garamond, Alexandria } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { LanguageProvider } from '@/context/LanguageContext';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { Toaster } from 'react-hot-toast';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileNav from '@/components/layout/MobileNav';

const plusJakartaSans = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const cormorantGaramond = Cormorant_Garamond({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const alexandria = Alexandria({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-arabic',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'تاج محل | Taj Mahal Restaurant - Royal Egyptian & Fine Dining',
  description: 'Authentic Egyptian Fteer Meshaltet, Charcoal Grills & Italian Pizza in New Damietta & Gamasa. Hotline 19438.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${plusJakartaSans.variable} ${cormorantGaramond.variable} ${alexandria.variable} font-sans bg-[#FAF7F2] dark:bg-[#09090B] text-[#121214] dark:text-[#F4F4F6] transition-colors duration-300 min-h-screen flex flex-col antialiased selection:bg-gold-500 selection:text-stone-950`}>
        <ThemeProvider>
          <LanguageProvider>
            <AuthProvider>
              <CartProvider>
                <Header />
                <main className="flex-grow pb-20 md:pb-0">
                  {children}
                </main>
                <Footer />
                <MobileNav />
                <Toaster position="top-center" toastOptions={{
                  style: {
                    background: '#1a1a1a',
                    color: '#fff',
                    border: '1px solid #D4AF37',
                  }
                }} />
              </CartProvider>
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
