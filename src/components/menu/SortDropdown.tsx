"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export type SortOption = "popular" | "price-asc" | "price-desc" | "name-asc";

interface SortDropdownProps {
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  language?: "en" | "ar";
}

export default function SortDropdown({ sortBy, onSortChange, language = "en" }: SortDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isRtl = language === "ar";

  const options: { value: SortOption; labelEn: string; labelAr: string }[] = [
    { value: "popular", labelEn: "Most Popular", labelAr: "الأكثر طلباً" },
    { value: "price-asc", labelEn: "Price: Low to High", labelAr: "السعر: من الأقل للأعلى" },
    { value: "price-desc", labelEn: "Price: High to Low", labelAr: "السعر: من الأعلى للأقل" },
    { value: "name-asc", labelEn: "Name: A to Z", labelAr: "الاسم: أ إلى ي" },
  ];

  const currentOption = options.find((opt) => opt.value === sortBy) || options[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center justify-between gap-2 px-4 py-2.5 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl text-xs font-bold text-stone-700 dark:text-stone-200 hover:border-gold-500 transition-colors min-w-[200px] shadow-xs",
          isRtl ? "flex-row-reverse" : "flex-row"
        )}
      >
        <span className="flex items-center gap-1.5">
          <span className="text-stone-400 font-normal">{language === "en" ? "Sort:" : "الترتيب:"}</span>
          <span className="font-bold text-stone-900 dark:text-gold-400">
            {language === "en" ? currentOption.labelEn : currentOption.labelAr}
          </span>
        </span>
        <ChevronDown className={cn("w-3.5 h-3.5 transition-transform", isOpen ? "rotate-180" : "")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className={cn(
              "absolute top-full mt-2 w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl shadow-xl overflow-hidden z-50 p-1",
              isRtl ? "right-0 text-right" : "left-0 text-left"
            )}
          >
            <div className="space-y-0.5">
              {options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    onSortChange(option.value);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "w-full px-3.5 py-2 text-xs font-semibold rounded-xl flex items-center justify-between hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors",
                    sortBy === option.value ? "text-gold-600 dark:text-gold-400 bg-gold-50/50 dark:bg-gold-950/30 font-bold" : "text-stone-700 dark:text-stone-300",
                    isRtl ? "flex-row-reverse" : "flex-row"
                  )}
                >
                  <span>{language === "en" ? option.labelEn : option.labelAr}</span>
                  {sortBy === option.value && <Check className="w-3.5 h-3.5 text-gold-500" />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
