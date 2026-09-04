"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { categories, menuItems } from "@/data/menu";
import { useLanguage } from "@/context/LanguageContext";

export default function CategoryCarousel() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const getCount = (categoryId: string) => {
    return menuItems.filter(item => item.categoryId === categoryId).length;
  };

  return (
    <section id="categories" className="py-24 section-padding w-full relative overflow-hidden transition-colors">
      {/* Atmospheric Refraction Glow */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[400px] bg-gradient-to-bl from-gold-500/10 via-amber-500/10 to-transparent rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-editorial font-bold text-stone-900 dark:text-white tracking-tight mb-3">
            {isAr ? "استكشف أركان القائمة" : "Our Royal Menu"}
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-sm sm:text-base font-normal">
            {isAr 
              ? "١١ ركناً متخصصاً يضم أكثر من ٧٥ صنفاً تم إعدادها بأعلى معايير الطهي والجودة" 
              : "Discover 11 specialized culinary corners showcasing over 75 dishes crafted fresh to order."}
          </p>
        </div>

        {/* Liquid Glass Pedestals Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-7">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <Link 
                href={`/menu?category=${category.id}`} 
                className="group block relative rounded-[1.5rem] liquid-glass p-3.5 sm:p-4 border border-white/70 dark:border-white/10 shadow-liquid hover:shadow-2xl hover:shadow-gold-500/15 hover:-translate-y-2 transition-all duration-300"
              >
                {/* 3D Pedestal Stage for Dish */}
                <div className="relative aspect-[4/3] rounded-[18px] overflow-hidden bg-gradient-to-b from-stone-100 to-stone-200/60 dark:from-stone-800 dark:to-stone-800/50 p-2 flex items-center justify-center mb-3.5 border border-stone-200/50 dark:border-stone-700/50">
                  <Image
                    src={category.image}
                    alt={isAr ? category.nameAr : (category.nameEn || category.name || '')}
                    fill
                    className="object-cover rounded-[16px] transition-transform duration-700 ease-out group-hover:scale-110"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  
                  {/* Gradient shade */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 rounded-[16px]" />

                  {/* Corner Emoji Badge */}
                  <div className="absolute top-2.5 left-2.5 w-9 h-9 rounded-xl bg-white/95 dark:bg-stone-900/95 backdrop-blur-md flex items-center justify-center text-lg shadow-xs">
                    {category.icon}
                  </div>

                  {/* Arrow Indicator */}
                  <div className="absolute top-2.5 right-2.5 w-8 h-8 rounded-xl bg-black/40 text-white backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-gold-500 group-hover:text-stone-950 transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Info Text */}
                <div className="px-1 pb-1">
                  <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white font-editorial group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors line-clamp-1 mb-1">
                    {isAr ? category.nameAr : (category.nameEn || category.name)}
                  </h3>
                  <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 font-medium">
                    <span>{getCount(category.id)} {isAr ? "صنف متاح" : "Dishes"}</span>
                    <span className="text-gold-600 dark:text-gold-400 font-bold group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">
                      {isAr ? "عرض ←" : "Explore →"}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
