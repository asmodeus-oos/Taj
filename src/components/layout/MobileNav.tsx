'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, UtensilsCrossed, ShoppingBag, Clock, User } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import { cn } from '@/lib/utils';

export default function MobileNav() {
  const { t, language } = useLanguage();
  const { getCartCount } = useCart();
  const pathname = usePathname();
  const isAr = language === 'ar';

  const navItems = [
    { icon: Home, label: isAr ? 'الرئيسية' : 'Home', href: '/' },
    { icon: UtensilsCrossed, label: isAr ? 'القائمة' : 'Menu', href: '/menu' },
    { icon: ShoppingBag, label: isAr ? 'السلة' : 'Cart', href: '/cart', badge: true },
    { icon: Clock, label: isAr ? 'طلباتي' : 'Orders', href: '/orders' },
    { icon: User, label: isAr ? 'حسابي' : 'Profile', href: '/profile' },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-white/95 dark:bg-stone-950/95 backdrop-blur-xl border-t border-stone-200/80 dark:border-stone-800 pb-safe shadow-2xl">
      <div className="flex items-center justify-around px-2 py-2.5">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
          
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center w-full relative transition-colors duration-200 py-1",
                isActive ? "text-gold-600 dark:text-gold-400 font-bold" : "text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white font-medium"
              )}
            >
              <div className="relative mb-1">
                <item.icon className="w-5 h-5" />
                
                {item.badge && getCartCount() > 0 && (
                  <span className="absolute -top-1.5 -right-2 w-4 h-4 bg-red-600 text-white text-[9px] font-black rounded-full flex items-center justify-center shadow-xs">
                    {getCartCount()}
                  </span>
                )}
              </div>
              <span className="text-[10px] tracking-tight">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
