"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { getPopularItems, categories } from "@/data/menu";
import { useLanguage } from "@/context/LanguageContext";
import MenuCard from "@/components/menu/MenuCard";

export default function FeaturedItems() {
  const { language, t } = useLanguage();
  const isAr = language === 'ar';
  const [activeCategory, setActiveCategory] = useState<string>("all");
  
  const allPopular = getPopularItems();
  
  // Filter popular by selected category if not 'all'
  const filteredItems = activeCategory === "all" 
    ? allPopular 
    : allPopular.filter(item => item.categoryId === activeCategory);

  const displayCategories = [
    { id: "all", nameEn: "All Favorites", nameAr: "جميع الأطباق" },
    { id: "pizza", nameEn: "Pizza", nameAr: "البيتزا" },
    { id: "grills", nameEn: "Grills", nameAr: "المشويات" },
    { id: "fteer", nameEn: "Fteer", nameAr: "الفطير" },
    { id: "chicken", nameEn: "Chicken", nameAr: "الدجاج" },
    { id: "meals", nameEn: "Meals", nameAr: "الوجبات" },
  ];

  return (
    <section id="popular" className="py-20 w-full transition-colors relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-editorial font-bold text-stone-900 dark:text-white tracking-tight">
              {isAr ? "الأطباق الأكثر طلباً" : "Most Popular Dishes"}
            </h2>
            <p className="text-stone-500 dark:text-stone-400 text-sm sm:text-base max-w-xl mt-2 font-normal">
              {isAr 
                ? "مختارات حصرية من ألذ وأشهر الأطباق التي يعشقها ضيوفنا في دمياط وضواحيها" 
                : "Handpicked signature favorites prepared fresh to order with authentic royal recipes."}
            </p>
          </div>

          <Link 
            href="/menu" 
            className="inline-flex items-center gap-2 text-stone-900 dark:text-gold-400 font-bold hover:text-gold-600 transition-colors text-sm sm:text-base shrink-0 group self-start md:self-end"
          >
            <span>{isAr ? "تصفح كامل القائمة" : "View Full Menu"}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>

        {/* Filter Tabs (Rounded Rectangles with ample padding to avoid cropping) */}
        <div className="flex items-center gap-2.5 overflow-x-auto py-2 px-1 mb-8 hide-scrollbar">
          {displayCategories.map(cat => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all shrink-0 ${
                  isActive
                    ? "bg-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 shadow-md shadow-stone-950/15"
                    : "bg-white dark:bg-stone-850 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 border border-stone-200/80 dark:border-stone-800 shadow-xs"
                }`}
              >
                {isAr ? cat.nameAr : cat.nameEn}
              </button>
            );
          })}
        </div>

        {/* Responsive Grid of Redesigned Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
          {filteredItems.slice(0, 8).map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

      </div>
    </section>
  );
}
