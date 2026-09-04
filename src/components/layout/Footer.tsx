'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, MessageCircle, Phone, MapPin, CreditCard, Smartphone } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t, language } = useLanguage();
  const isAr = language === 'ar';

  return (
    <footer className="bg-[#F8F5EE] dark:bg-stone-950 text-stone-600 dark:text-stone-300 border-t border-stone-200 dark:border-stone-800/80 pt-16 pb-12 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-16">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                <Image 
                  src="/logo.png" 
                  alt="Taj Mahal Logo" 
                  width={48} 
                  height={48} 
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white leading-tight">
                  {isAr ? 'تاج محل' : 'Taj Mahal'}
                </span>
                <span className="text-[10px] text-gold-600 dark:text-gold-400 font-bold tracking-wider">
                  {isAr ? 'دمياط الجديدة وجمصة' : 'New Damietta & Gamasa'}
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed font-normal">
              {isAr 
                ? "مطعم تاج محل وجهة الذواقة الأولى في دمياط الجديدة وجمصة. أفضل فطير مشلتت بالسمن البلدي، مشويات على الفحم، بيتزا إيطالية وكريب بأعلى معايير الجودة."
                : "Taj Mahal is Damietta's premier dining destination, serving authentic Egyptian fteer meshaltet, charcoal grills, Italian pizza, and rich oriental delicacies."}
            </p>

            <div className="flex gap-2.5 pt-2">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Facebook"
                className="w-10 h-10 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 flex items-center justify-center text-stone-700 dark:text-stone-300 hover:text-gold-600 dark:hover:text-gold-400 hover:border-gold-500/50 shadow-xs transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Instagram"
                className="w-10 h-10 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 flex items-center justify-center text-stone-700 dark:text-stone-300 hover:text-gold-600 dark:hover:text-gold-400 hover:border-gold-500/50 shadow-xs transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://wa.me/201000000000" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 flex items-center justify-center text-stone-700 dark:text-stone-300 hover:text-gold-600 dark:hover:text-gold-400 hover:border-gold-500/50 shadow-xs transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-stone-900 dark:text-white font-bold text-base mb-5 font-editorial uppercase tracking-wider">
              {isAr ? 'روابط سريعة' : 'Quick Links'}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium">
              <li><Link href="/" className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors">{isAr ? 'الرئيسية' : 'Home'}</Link></li>
              <li><Link href="/menu" className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors">{isAr ? 'قائمة الطعام' : 'Menu'}</Link></li>
              <li><Link href="/cart" className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors">{isAr ? 'سلة الطلبات' : 'Cart'}</Link></li>
              <li><Link href="/orders" className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors">{isAr ? 'متابعة الطلبات' : 'My Orders'}</Link></li>
              <li><Link href="/auth/login" className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors">{isAr ? 'تسجيل الدخول' : 'Sign In'}</Link></li>
            </ul>
          </div>

          {/* Branches (Real Damietta Branches) */}
          <div>
            <h4 className="text-stone-900 dark:text-white font-bold text-base mb-5 font-editorial uppercase tracking-wider">
              {isAr ? 'فروعنا في دمياط' : 'Our Branches'}
            </h4>
            <ul className="space-y-4 text-xs sm:text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-600 dark:text-gold-400 flex-shrink-0 mt-1" />
                <div>
                  <h5 className="text-stone-900 dark:text-white font-bold">{isAr ? 'فرع دمياط الجديدة' : 'New Damietta Branch'}</h5>
                  <p className="text-xs text-stone-500 dark:text-stone-400">{isAr ? 'المنطقة المركزية، دمياط الجديدة' : 'The Central Zone, New Damietta'}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-600 dark:text-gold-400 flex-shrink-0 mt-1" />
                <div>
                  <h5 className="text-stone-900 dark:text-white font-bold">{isAr ? 'فرع جمصة' : 'Gamasa Branch'}</h5>
                  <p className="text-xs text-stone-500 dark:text-stone-400">{isAr ? 'شارع السوق، جمصة' : 'El Soque St., Gamasa'}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Hotline & Payment Methods */}
          <div className="space-y-5">
            <h4 className="text-stone-900 dark:text-white font-bold text-base font-editorial uppercase tracking-wider">
              {isAr ? 'الخط الساخن والدفع' : 'Hotline & Payment'}
            </h4>
            
            <div className="liquid-glass p-5 rounded-[1.5rem] border border-stone-200/80 dark:border-white/10 shadow-liquid">
              <p className="text-xs text-stone-500 dark:text-stone-400 mb-1">{isAr ? 'الخط الساخن الموحد' : 'Unified Delivery Hotline'}</p>
              <a href="tel:19438" className="flex items-center gap-2.5 text-xl sm:text-2xl font-black text-gold-600 dark:text-gold-400 hover:text-gold-500 transition-colors">
                <Phone className="w-5 h-5" />
                <span>19438</span>
              </a>
              <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-1">{isAr ? 'يومياً من ١٠ صباحاً حتى ٣ فجراً' : 'Open daily 10:00 AM - 03:00 AM'}</p>
            </div>

            {/* Payment methods badge */}
            <div>
              <p className="text-xs font-bold text-stone-500 dark:text-stone-400 mb-2 uppercase tracking-wider">
                {isAr ? 'طرق الدفع المعتمدة' : 'Accepted Payments'}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-md bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 font-bold shadow-xs">Visa</span>
                <span className="px-2.5 py-1 rounded-md bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 font-bold shadow-xs">Mastercard</span>
                <span className="px-2.5 py-1 rounded-md bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 font-bold shadow-xs">{isAr ? 'ميزة' : 'Meeza'}</span>
                <span className="px-2.5 py-1 rounded-md bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 font-bold shadow-xs">{isAr ? 'فودافون كاش' : 'Vodafone Cash'}</span>
                <span className="px-2.5 py-1 rounded-md bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 font-bold shadow-xs">{isAr ? 'كاش' : 'Cash'}</span>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-200 dark:border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500 dark:text-stone-400">
          <p>© {new Date().getFullYear()} {isAr ? 'مطعم تاج محل. جميع الحقوق محفوظة.' : 'Taj Mahal Restaurant. All rights reserved.'}</p>
          <div className="flex items-center gap-6">
            <Link href="/menu" className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors">{isAr ? 'القائمة الكاملة' : 'Full Menu'}</Link>
            <Link href="/checkout" className="hover:text-gold-600 dark:hover:text-gold-400 transition-colors">{isAr ? 'الدفع والتوصيل' : 'Delivery & Payments'}</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
