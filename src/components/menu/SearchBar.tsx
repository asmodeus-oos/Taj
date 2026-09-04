"use client";

import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import en from "@/i18n/en.json";
import ar from "@/i18n/ar.json";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  language?: "en" | "ar";
}

export default function SearchBar({
  searchQuery,
  onSearchChange,
  language = "en",
}: SearchBarProps) {
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const t = language === "en" ? en : ar;
  const isRtl = language === "ar";

  useEffect(() => {
    setLocalQuery(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const handler = setTimeout(() => {
      onSearchChange(localQuery);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [localQuery, onSearchChange]);

  const clearSearch = () => {
    setLocalQuery("");
    onSearchChange("");
  };

  return (
    <div className="relative w-full max-w-md mx-auto mb-8">
      <div className={cn(
        "absolute inset-y-0 flex items-center pointer-events-none text-gray-400",
        isRtl ? "right-4" : "left-4"
      )}>
        <Search className="w-5 h-5" />
      </div>
      
      <input
        type="text"
        value={localQuery}
        onChange={(e) => setLocalQuery(e.target.value)}
        placeholder={language === "en" ? "Search menu..." : "البحث في القائمة..."}
        className={cn(
          "w-full py-3.5 bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 rounded-xl text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 shadow-sm transition-all",
          isRtl ? "pr-12 pl-12 text-right" : "pl-12 pr-12 text-left"
        )}
      />
      
      {localQuery && (
        <button
          onClick={clearSearch}
          className={cn(
            "absolute inset-y-0 flex items-center text-gray-400 hover:text-white transition-colors",
            isRtl ? "left-4" : "right-4"
          )}
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
