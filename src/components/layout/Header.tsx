'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Sun, Moon, User, Globe, Phone } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';

export default function Header() {
  const { language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { getCartCount } = useCart();
  const { user } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isAr = language === 'ar';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: isAr ? 'الرئيسية' : 'Home', href: '/' },
    { name: isAr ? 'قائمة الطعام' : 'Menu', href: '/menu' },
    { name: isAr ? 'الأكثر طلباً' : 'Top Picks', href: '/#popular' },
    { name: isAr ? 'عن المطعم' : 'Our Story', href: '/#about' },
    { name: isAr ? 'متابعة الطلب' : 'Orders', href: '/orders' },
  ];

  return (
    <header 
      className={cn(
        'fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300',
        isScrolled 
          ? "liquid-glass shadow-liquid border-b border-stone-200/80 dark:border-white/10 py-2.5" 
          : "bg-[#FAF7F2]/90 dark:bg-[#09090B]/90 backdrop-blur-xl border-b border-stone-200/60 dark:border-white/10 shadow-xs py-3.5"
      )}
    >
      {/* Full-width container touching all sides */}
      <div className="w-full px-4 sm:px-8 lg:px-12 flex items-center justify-between">
          
          {/* Brand Logo & Identity (Emblem only as requested) */}
          <Link href="/" className="flex items-center group shrink-0" aria-label="Taj Mahal Home">
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center">
              <Image 
                src="/logo.png" 
                alt="Taj Mahal Royal Emblem" 
                width={56} 
                height={56} 
                className="object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>
          </Link>

          {/* Clean Central Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "font-medium text-xs uppercase tracking-[0.08em] transition-colors duration-200",
                  isScrolled 
                    ? "text-stone-700 dark:text-stone-300 hover:text-gold-600 dark:hover:text-gold-400" 
                    : "text-stone-850 dark:text-white/90 hover:text-gold-600 dark:hover:text-gold-400"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-2.5">
            
            {/* Language Toggle */}
            <button 
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className={cn(
                "px-3.5 py-2 rounded-[1.5rem] transition-colors flex items-center gap-1.5 text-xs font-semibold tracking-wide border",
                isScrolled 
                  ? "bg-black/[0.04] dark:bg-white/[0.06] hover:bg-black/[0.08] dark:hover:bg-white/[0.1] text-stone-700 dark:text-stone-200 border-black/[0.04] dark:border-white/[0.06]" 
                  : "bg-stone-100/80 dark:bg-white/10 hover:bg-stone-200/80 dark:hover:bg-white/20 text-stone-800 dark:text-white border-stone-200/80 dark:border-white/15"
              )}
              title="Switch Language"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{language === 'en' ? 'العربية' : 'EN'}</span>
            </button>
            
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className={cn(
                "p-2.5 rounded-[1.5rem] transition-colors border",
                isScrolled 
                  ? "bg-black/[0.04] dark:bg-white/[0.06] hover:bg-black/[0.08] dark:hover:bg-white/[0.1] text-stone-700 dark:text-stone-200 border-black/[0.04] dark:border-white/[0.06]" 
                  : "bg-stone-100/80 dark:bg-white/10 hover:bg-stone-200/80 dark:hover:bg-white/20 text-stone-800 dark:text-white border-stone-200/80 dark:border-white/15"
              )}
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-stone-700" />}
            </button>

            {/* Cart Button */}
            <Link 
              href="/cart" 
              className={cn(
                "relative p-2.5 rounded-[1.5rem] transition-all border",
                isScrolled 
                  ? "bg-black/[0.04] dark:bg-white/[0.06] hover:bg-gold-500 hover:text-stone-950 text-stone-800 dark:text-stone-200 border-black/[0.04] dark:border-white/[0.06]" 
                  : "bg-stone-100/80 dark:bg-white/10 hover:bg-gold-500 hover:text-stone-950 text-stone-800 dark:text-white border-stone-200/80 dark:border-white/15"
              )}
              title="View Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              {getCartCount() > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 text-white text-[10px] font-black rounded-lg flex items-center justify-center shadow-xs">
                  {getCartCount()}
                </span>
              )}
            </Link>

            {/* Profile or Sign in */}
            {user ? (
              <Link 
                href="/profile" 
                className={cn(
                  "p-2.5 rounded-[1.5rem] transition-colors border",
                  isScrolled 
                    ? "bg-black/[0.04] dark:bg-white/[0.06] text-stone-800 dark:text-stone-200 hover:text-gold-500 border-black/[0.04] dark:border-white/[0.06]" 
                    : "bg-stone-100/80 dark:bg-white/10 text-stone-800 dark:text-white hover:text-gold-500 border-stone-200/80 dark:border-white/15"
                )}
              >
                <User className="w-4 h-4" />
              </Link>
            ) : (
              <Link 
                href="/auth/login" 
                className={cn(
                  "text-xs font-semibold px-3.5 py-2 transition-colors tracking-wide",
                  isScrolled 
                    ? "text-stone-700 dark:text-stone-300 hover:text-gold-500" 
                    : "text-stone-850 dark:text-white hover:text-gold-500"
                )}
              >
                {isAr ? 'دخول' : 'Sign In'}
              </Link>
            )}

            {/* Order Online Now Button: Opulent Royal Gold in all states */}
            <Link 
              href="/menu"
              className="ml-1 px-6 py-3 sm:px-7 sm:py-3.5 rounded-[1.5rem] font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-gold-500 via-amber-400 to-gold-500 hover:from-gold-400 hover:to-amber-300 text-stone-950 shadow-md shadow-gold-500/25 transition-all hover:scale-102 active:scale-98 whitespace-nowrap"
            >
              {isAr ? 'اطلب الآن أونلاين' : 'Order Online Now'}
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex sm:hidden items-center gap-2">
            <Link 
              href="/cart" 
              className={cn(
                "relative p-2 rounded-[1.25rem]",
                isScrolled 
                  ? "bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200" 
                  : "bg-stone-100/80 dark:bg-white/10 text-stone-800 dark:text-white border border-stone-200/80 dark:border-white/15"
              )}
            >
              <ShoppingBag className="w-4 h-4" />
              {getCartCount() > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 text-white text-[9px] font-bold rounded-md flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </Link>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={cn(
                "p-2 rounded-[1.25rem]",
                isScrolled 
                  ? "bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200" 
                  : "bg-stone-100/80 dark:bg-white/10 text-stone-800 dark:text-white border border-stone-200/80 dark:border-white/15"
              )}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

      {/* Mobile Drawer Menu (full width, touching all sides) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="sm:hidden w-full liquid-glass border-t border-stone-200/80 dark:border-white/10 p-5 shadow-2xl space-y-4"
          >
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-[1.25rem] text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 font-bold text-xs uppercase tracking-wider"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="pt-3 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between">
              <button 
                onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
                className="px-4 py-2 rounded-[1.25rem] bg-stone-100 dark:bg-stone-800 text-xs font-bold flex items-center gap-1.5"
              >
                <Globe className="w-4 h-4" />
                <span>{language === 'en' ? 'العربية' : 'English'}</span>
              </button>

              <button 
                onClick={toggleTheme}
                className="p-2 rounded-[1.25rem] bg-stone-100 dark:bg-stone-800"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
              </button>

              <Link
                href="/auth/login"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-luxury-rect text-[11px] rounded-[1.5rem] px-5 py-2.5 font-bold uppercase tracking-wider"
              >
                {isAr ? 'تسجيل الدخول' : 'Sign In'}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
