"use client";

import { motion } from "framer-motion";
import { categories } from "@/data/menu";
import { Category } from "@/types";
import { cn } from "@/lib/utils";
import { useRef, useEffect } from "react";

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  language?: "en" | "ar";
}

export default function CategoryFilter({
  selectedCategory,
  onSelectCategory,
  language = "en",
}: CategoryFilterProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Smooth scroll active item into view
  useEffect(() => {
    if (!scrollRef.current) return;
    
    const activeElement = scrollRef.current.querySelector('[data-active="true"]');
    if (activeElement) {
      activeElement.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center"
      });
    }
  }, [selectedCategory]);

  return (
    <div className="relative w-full overflow-hidden mb-6 py-2">
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto hide-scrollbar gap-2.5 pb-2 px-1"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <button
          data-active={selectedCategory === "all"}
          onClick={() => onSelectCategory("all")}
          className={cn(
            "relative whitespace-nowrap flex items-center justify-center px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all shadow-xs border shrink-0",
            selectedCategory === "all" 
              ? "text-stone-950 border-gold-500 shadow-md font-bold" 
              : "text-stone-600 dark:text-stone-300 bg-white dark:bg-stone-850 border-stone-200/80 dark:border-stone-800 hover:border-gold-500"
          )}
        >
          {selectedCategory === "all" && (
            <motion.div
              layoutId="activeCategory"
              className="absolute inset-0 bg-gold-500 rounded-xl"
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
            />
          )}
          <span className="relative z-10">{language === "ar" ? "جميع الأطباق" : "All Dishes"}</span>
        </button>

        {categories.map((category: Category) => {
          const isActive = selectedCategory === category.id;
          const icon = category.icon || "🍽️";
          const title = language === "ar" ? category.nameAr : (category.nameEn || category.name);

          return (
            <button
              key={category.id}
              data-active={isActive}
              onClick={() => onSelectCategory(category.id)}
              className={cn(
                "relative whitespace-nowrap flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all shadow-xs border shrink-0",
                isActive 
                  ? "text-stone-950 border-gold-500 shadow-md font-bold" 
                  : "text-stone-600 dark:text-stone-300 bg-white dark:bg-stone-850 border-stone-200/80 dark:border-stone-800 hover:border-gold-500"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute inset-0 bg-gold-500 rounded-xl"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10 text-sm">{icon}</span>
              <span className="relative z-10">{title}</span>
            </button>
          );
        })}
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </div>
  );
}
