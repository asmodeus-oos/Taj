"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { menuItems } from "@/data/menu";
import { MenuItem } from "@/types";
import { useLanguage } from "@/context/LanguageContext";
import CategoryFilter from "@/components/menu/CategoryFilter";
import SearchBar from "@/components/menu/SearchBar";
import MenuGrid from "@/components/menu/MenuGrid";
import SortDropdown, { SortOption } from "@/components/menu/SortDropdown";
import { Sparkles } from "lucide-react";

function MenuPageContent() {
  const searchParams = useSearchParams();
  const categoryQuery = searchParams.get("category");
  const { language } = useLanguage();
  const isRtl = language === "ar";

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("popular");

  useEffect(() => {
    if (categoryQuery) {
      setSelectedCategory(categoryQuery);
    }
  }, [categoryQuery]);

  const filteredAndSortedItems = useMemo(() => {
    let result = [...menuItems];

    // Filter by category
    if (selectedCategory !== "all") {
      result = result.filter(item => item.categoryId === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        item => 
          (item.nameEn || item.name || '').toLowerCase().includes(query) || 
          (item.nameAr || '').includes(query) ||
          (item.descriptionEn || item.description || '').toLowerCase().includes(query) ||
          (item.descriptionAr || '').includes(query)
      );
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case "popular":
          if (a.popular && !b.popular) return -1;
          if (!a.popular && b.popular) return 1;
          return 0;
        case "price-asc":
          const priceA = a.sizes && a.sizes.length > 0 ? a.sizes[0].price : a.price;
          const priceB = b.sizes && b.sizes.length > 0 ? b.sizes[0].price : b.price;
          return priceA - priceB;
        case "price-desc":
          const priceA2 = a.sizes && a.sizes.length > 0 ? a.sizes[0].price : a.price;
          const priceB2 = b.sizes && b.sizes.length > 0 ? b.sizes[0].price : b.price;
          return priceB2 - priceA2;
        case "name-asc":
          const nameA = language === "ar" ? a.nameAr : (a.nameEn || a.name || '');
          const nameB = language === "ar" ? b.nameAr : (b.nameEn || b.name || '');
          return nameA.localeCompare(nameB);
        default:
          return 0;
      }
    });

    return result;
  }, [selectedCategory, searchQuery, sortBy, language]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#0C0C0C] pt-28 sm:pt-32 pb-24 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Menu Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-editorial font-bold text-stone-900 dark:text-white tracking-tight mb-3">
            {language === "ar" ? "قائمة طعام تاج محل" : "Our Royal Menu"}
          </h1>
          <p className="text-stone-600 dark:text-stone-400 text-sm sm:text-base font-normal">
            {language === "ar" 
              ? "استكشف أشهى الفطائر المشلتتة والمشويات المشتعلة على الفحم والبيتزا الإيطالية والكريب والحلويات الشرقية"
              : "Authentic Egyptian fteer meshaltet, charcoal grills, Italian pizza, and rich oriental delicacies in New Damietta & Gamasa."}
          </p>
        </motion.div>

        {/* Filters and Search Bar */}
        <div className="mb-10 space-y-6">
          <SearchBar 
            searchQuery={searchQuery} 
            onSearchChange={setSearchQuery} 
            language={language} 
          />
          
          <CategoryFilter 
            selectedCategory={selectedCategory} 
            onSelectCategory={setSelectedCategory} 
            language={language}
          />

          <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4 ${isRtl ? 'sm:flex-row-reverse' : ''}`}>
            <p className="text-stone-500 dark:text-stone-400 text-sm font-semibold">
              {language === "ar" 
                ? `عرض ${filteredAndSortedItems.length} طبق`
                : `Showing ${filteredAndSortedItems.length} dishes`}
            </p>
            
            <SortDropdown 
              sortBy={sortBy} 
              onSortChange={setSortBy} 
              language={language} 
            />
          </div>
        </div>

        {/* Menu Cards Grid */}
        <MenuGrid items={filteredAndSortedItems} language={language} />

      </div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#FAF7F2] dark:bg-[#0C0C0C]"><div className="w-10 h-10 border-4 border-gold-500 border-t-transparent rounded-full animate-spin"></div></div>}>
      <MenuPageContent />
    </Suspense>
  );
}
