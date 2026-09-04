"use client";

import Hero from "@/components/home/Hero";
import ServicesBar from "@/components/home/ServicesBar";
import FeaturedItems from "@/components/home/FeaturedItems";
import CategoryCarousel from "@/components/home/CategoryCarousel";
import AboutStory from "@/components/home/AboutStory";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Link from "next/link";
import { ArrowRight, Phone, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function HomePage() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  return (
    <main className="flex min-h-screen flex-col items-center w-full bg-[#FAF7F2] dark:bg-[#0C0C0C] transition-colors">
      {/* 1. Fine Dining Hero */}
      <Hero />

      {/* 2. Services Bar (Online ordering, VIP catering, loyalty, express delivery) */}
      <ServicesBar />

      {/* 3. Top Picks / Popular Dishes (Product Cards matching Nike reference) */}
      <FeaturedItems />

      {/* 4. 3D Elevated Menu Categories Pedestals */}
      <CategoryCarousel />

      {/* 5. Fine Dining Story, Chef Spotlight, Reviews, Gallery & Damietta Map */}
      <AboutStory />

      {/* 6. Why Dine With Us */}
      <WhyChooseUs />
      
      {/* 7. Grand Royal Call to Action Banner (Theme Adaptive Light & Dark) */}
      <section className="w-full py-24 bg-gradient-to-b from-[#F2ECE1] to-[#E7E0D2] dark:from-stone-900 dark:to-[#0A0A0A] text-stone-900 dark:text-white relative overflow-hidden border-t border-stone-200 dark:border-stone-800/80 transition-colors">
        <div className="absolute inset-0 opacity-[0.15] dark:opacity-10 bg-[radial-gradient(#d4af37_1.2px,transparent_1.2px)] [background-size:24px_24px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-gold-400/20 dark:bg-gold-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-editorial mb-4 tracking-tight text-stone-900 dark:text-white">
            {isAr ? "هل أنت مستعد لتجربة المذاق الملكي الأصيل؟" : "Ready to Taste the Royal Difference?"}
          </h2>
          <p className="text-stone-600 dark:text-stone-400 text-sm sm:text-base mb-9 max-w-xl mx-auto font-normal leading-relaxed">
            {isAr 
              ? "اطلب وجبتك الآن أونلاين واستمتع بتوصيل سريع وساخن في دمياط الجديدة وجمصة، أو اتصل بخطنا الساخن للحفلات والطلبات الفورية." 
              : "Order online now with instant delivery in New Damietta & Gamasa, or call our hotline for fast orders and VIP catering."}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link 
              href="/menu" 
              className="bg-gold-500 hover:bg-gold-400 text-stone-950 font-bold px-8 py-4 rounded-[1.5rem] text-xs uppercase tracking-wider transition-colors shadow-md hover:shadow-lg flex items-center gap-2"
            >
              <span>{isAr ? "استكشف كامل القائمة" : "Explore Full Menu"}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>

            <a 
              href="tel:19438" 
              className="bg-white hover:bg-stone-50 text-stone-900 dark:bg-stone-850 dark:hover:bg-stone-800 dark:text-white font-bold px-8 py-4 rounded-[1.5rem] text-xs uppercase tracking-wider border border-stone-300 dark:border-stone-700 transition-colors flex items-center gap-2 shadow-xs"
            >
              <Phone className="w-4 h-4 text-gold-600 dark:text-gold-400" />
              <span>{isAr ? "الخط الساخن 19438" : "Call Hotline 19438"}</span>
            </a>
          </div>

        </div>
      </section>
    </main>
  );
}
