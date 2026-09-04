"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MenuItem } from "@/types";
import MenuCard from "./MenuCard";

interface MenuGridProps {
  items: MenuItem[];
  language?: "en" | "ar";
}

export default function MenuGrid({ items, language = "en" }: MenuGridProps) {
  if (items.length === 0) {
    return (
      <div className="w-full py-20 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 mb-6 text-gray-600">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <h3 className="text-2xl font-editorial font-bold text-stone-900 dark:text-white mb-2">
          {language === "en" ? "No dishes found" : "لم يتم العثور على أطباق"}
        </h3>
        <p className="text-stone-500 dark:text-stone-400">
          {language === "en" 
            ? "Try adjusting your search or category filters." 
            : "حاول تعديل بحثك أو اختيار قسم آخر."}
        </p>
      </div>
    );
  }

  return (
    <div className="menu-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <AnimatePresence mode="popLayout">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <MenuCard item={item} language={language} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
