"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Plus, ShoppingBag, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import { MenuItem } from "@/types";
import { cn, formatPrice, formatPriceAr } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";

interface MenuCardProps {
  item: MenuItem;
  language?: "en" | "ar";
}

export default function MenuCard({ item, language: propLanguage }: MenuCardProps) {
  const { language: contextLanguage, t } = useLanguage();
  const language = propLanguage || contextLanguage || "en";
  const isRtl = language === "ar";
  const [isFavorite, setIsFavorite] = useState(false);
  const { addToCart, addItem } = useCart();

  // Price calculations
  const displayPrice = item.sizes && item.sizes.length > 0 
    ? item.sizes[0].price 
    : item.price;
  
  const originalPrice = Math.round(displayPrice * 1.25);
  const discountPercent = Math.round(((originalPrice - displayPrice) / originalPrice) * 100);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const cartFn = addToCart || addItem;
    if (cartFn) {
      cartFn(item);
      toast.success(
        language === "en" 
          ? `Added ${item.nameEn || item.name || "Item"} to cart!` 
          : `تمت إضافة ${item.nameAr || "الطبق"} إلى السلة!`,
        {
          style: {
            background: "#1c1c1c",
            color: "#D4AF37",
            borderRadius: "16px",
            border: "1px solid rgba(212,175,55,0.3)"
          }
        }
      );
    }
  };

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
    toast(
      !isFavorite
        ? (language === "en" ? "Saved to favorites" : "تمت الإضافة للمفضلة")
        : (language === "en" ? "Removed from favorites" : "تمت الإزالة من المفضلة"),
      { icon: !isFavorite ? "❤️" : "🤍" }
    );
  };

  // Category label formatter
  const categoryTag = (item.categoryId || "ROYAL").toUpperCase();
  const primaryName = language === "ar" ? item.nameAr : (item.nameEn || item.name);
  const secondaryName = language === "ar" ? (item.nameEn || item.name) : item.nameAr;
  const description = language === "ar" ? item.descriptionAr : (item.descriptionEn || item.description);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4 }}
      className="liquid-glass liquid-glass-interactive rounded-[1.5rem] p-4 sm:p-5 border border-white/70 dark:border-white/10 shadow-liquid hover:shadow-2xl hover:shadow-gold-500/15 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between relative group"
    >
      <Link href={`/menu/${item.id}`} className="block">
        {/* Top Product Showcase Window */}
        <div className="bg-[#f5f5f7] dark:bg-stone-800/80 rounded-[1.25rem] relative aspect-[4/3] w-full flex items-center justify-center p-4 overflow-hidden mb-4 border border-stone-200/40 dark:border-stone-700/40">
          
          {/* Top-Left Brand Logo Badge */}
          <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md px-2.5 py-1 rounded-lg shadow-xs border border-stone-200/50 dark:border-stone-700/50">
            <Image src="/logo.png" alt="Taj" width={14} height={14} className="object-contain" />
            <span className="text-[10px] font-bold text-stone-800 dark:text-stone-200 uppercase tracking-wider">Taj</span>
          </div>

          {/* Top-Right Badge: Red Discount Tag */}
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
            <span className="bg-[#E50010] text-white font-bold text-[10px] px-2.5 py-1 rounded-lg uppercase tracking-wider shadow-xs">
              {item.popular ? (language === "ar" ? "الأكثر طلباً" : `${discountPercent}% OFF`) : `${discountPercent}% OFF`}
            </span>
          </div>

          {/* Floating Food Plate Image with Smooth Depth & Zoom */}
          <div className="relative w-full h-full flex items-center justify-center">
            {item.image ? (
              <Image 
                src={item.image} 
                alt={primaryName || "Dish"}
                fill
                className="object-cover rounded-xl transition-transform duration-500 ease-out group-hover:scale-108 group-hover:rotate-1 drop-shadow-md"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            ) : (
              <div className="text-4xl">🍽️</div>
            )}
          </div>

          {/* Favorite Button on Image corner */}
          <button 
            type="button"
            onClick={toggleFavorite}
            aria-label="Add to wishlist"
            className="absolute bottom-3 right-3 z-10 p-2 rounded-xl bg-white/90 dark:bg-stone-900/90 backdrop-blur-md shadow-md text-stone-700 dark:text-stone-300 hover:text-red-500 dark:hover:text-red-400 hover:scale-105 transition-all border border-stone-200/60 dark:border-stone-700/60"
          >
            <Heart className={cn("w-4 h-4", isFavorite && "fill-red-500 text-red-500")} />
          </button>
        </div>

        {/* Middle Color Tags (Luxury Palette) */}
        <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
          <span className="bg-gold-500/10 text-gold-700 dark:text-gold-300 border border-gold-500/25 font-bold text-[10px] px-2.5 py-0.5 rounded-lg uppercase tracking-wider">
            {categoryTag}
          </span>
          <span className="bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-bold text-[10px] px-2 py-0.5 rounded-lg uppercase tracking-wider flex items-center gap-1">
            ⭐ 4.9
          </span>
          <span className="bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 font-bold text-[10px] px-2.5 py-0.5 rounded-lg uppercase tracking-wider">
            {isRtl ? "طازج" : "FRESH"}
          </span>
        </div>

        {/* Title */}
        <div className="mb-1.5">
          <h3 className="text-[17px] font-bold text-stone-900 dark:text-white tracking-tight leading-snug line-clamp-1 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors">
            {primaryName}
          </h3>
          {secondaryName && (
            <p className="text-[11px] font-medium text-stone-400 dark:text-stone-500 line-clamp-1">
              {secondaryName}
            </p>
          )}
        </div>

        {/* Description */}
        <p className="text-xs text-stone-500 dark:text-stone-400 line-clamp-2 leading-relaxed mb-4 min-h-[32px] font-normal">
          {description}
        </p>
      </Link>

      {/* Bottom Footer Row: Price on Left + Rounded Rectangle Buy Button on Right */}
      <div className={cn(
        "pt-3 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between mt-auto",
        isRtl && "flex-row-reverse"
      )}>
        {/* Price cluster */}
        <div className={isRtl ? "text-right" : "text-left"}>
          <span className="text-[11px] text-stone-400 line-through font-semibold block leading-tight">
            {isRtl ? formatPriceAr(originalPrice) : formatPrice(originalPrice)}
          </span>
          <span className="text-2xl font-bold text-stone-900 dark:text-white tracking-tight leading-none">
            {isRtl ? formatPriceAr(displayPrice) : formatPrice(displayPrice)}
          </span>
        </div>

        {/* Rounded Rectangle Buy Now Button with 1rem top/bottom padding & 14px radius */}
        <button
          type="button"
          onClick={handleAddToCart}
          className="bg-stone-950 hover:bg-gold-500 hover:text-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 dark:hover:bg-gold-400 rounded-[14px] px-6 py-[1rem] font-bold text-xs uppercase tracking-wider transition-all duration-200 active:scale-95 shadow-md flex items-center gap-1.5 shrink-0"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>{isRtl ? "اطلب الآن" : "BUY NOW"}</span>
        </button>
      </div>
    </motion.div>
  );
}
