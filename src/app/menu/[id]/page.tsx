"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Minus, Plus, Heart, Sparkles, Check } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import { getMenuItemById, getMenuItemsByCategory } from "@/data/menu";
import { cn, formatPrice, formatPriceAr } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import MenuCard from "@/components/menu/MenuCard";

export default function MenuItemPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const { language } = useLanguage();
  const isRtl = language === "ar";
  
  const item = getMenuItemById(id);
  const relatedItems = item ? getMenuItemsByCategory(item.categoryId).filter(i => i.id !== id).slice(0, 4) : [];

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(item?.sizes ? item.sizes[0] : null);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [isFavorite, setIsFavorite] = useState(false);

  const { addToCart, addItem } = useCart();

  if (!item) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#0C0C0C] flex flex-col items-center justify-center px-4">
        <h1 className="text-3xl font-editorial font-bold text-stone-900 dark:text-white mb-4">
          {isRtl ? "الطبق غير موجود" : "Dish not found"}
        </h1>
        <button 
          onClick={() => router.push("/menu")} 
          className="bg-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 font-bold px-8 py-3.5 rounded-[1.5rem] text-sm uppercase tracking-wider"
        >
          {isRtl ? "العودة للقائمة" : "Return to Menu"}
        </button>
      </div>
    );
  }

  const toggleAddOn = (addonName: string) => {
    setSelectedAddOns(prev => 
      prev.includes(addonName) 
        ? prev.filter(id => id !== addonName)
        : [...prev, addonName]
    );
  };

  // Calculate total
  const basePrice = selectedSize ? selectedSize.price : item.price;
  const addOnsTotal = item.addOns 
    ? item.addOns.filter(a => selectedAddOns.includes(a.name || a.nameEn || '')).reduce((sum, a) => sum + a.price, 0)
    : 0;
  const totalPrice = (basePrice + addOnsTotal) * quantity;

  const handleAddToCart = () => {
    const cartFn = addToCart || addItem;
    if (cartFn) {
      cartFn(item, quantity, selectedSize || undefined, selectedAddOns);
      toast.success(
        isRtl 
          ? `تمت إضافة ${quantity}x ${item.nameAr} إلى السلة!` 
          : `Added ${quantity}x ${item.nameEn || item.name} to your basket!`,
        {
          style: {
            background: "#1c1c1c",
            color: "#D4AF37",
            borderRadius: "16px",
          }
        }
      );
    }
  };

  const primaryName = isRtl ? item.nameAr : (item.nameEn || item.name);
  const secondaryName = isRtl ? (item.nameEn || item.name) : item.nameAr;
  const description = isRtl ? item.descriptionAr : (item.descriptionEn || item.description);

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#0C0C0C] pt-28 sm:pt-32 pb-24 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        
        {/* Back Button */}
        <button 
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-stone-600 dark:text-stone-400 hover:text-gold-600 dark:hover:text-gold-400 font-bold text-xs uppercase tracking-wider transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180 group-hover:-translate-x-1 rtl:group-hover:translate-x-1 transition-transform" />
          <span>{isRtl ? "العودة للقائمة" : "Back to Menu"}</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Image Stage on Left (Matching fine dining presentation) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-6 relative aspect-square rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden shadow-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 p-4"
          >
            <div className="relative w-full h-full rounded-[1.25rem] sm:rounded-[1.5rem] overflow-hidden bg-stone-100 dark:bg-stone-800/80">
              <Image 
                src={item.image} 
                alt={primaryName || "Dish"} 
                fill 
                className="object-cover hover:scale-105 transition-transform duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <span className="bg-stone-950/80 backdrop-blur-md text-gold-400 px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border border-gold-500/30">
                  {item.categoryId.toUpperCase()}
                </span>
                {item.popular && (
                  <span className="bg-red-600 text-white px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider">
                    {isRtl ? "الأكثر طلباً" : "POPULAR"}
                  </span>
                )}
              </div>

              {/* Wishlist button */}
              <button 
                onClick={() => setIsFavorite(!isFavorite)}
                className="absolute top-4 right-4 p-3 bg-white/90 dark:bg-stone-900/90 backdrop-blur-md rounded-[1.25rem] text-stone-800 dark:text-stone-200 hover:text-red-500 shadow-md transition-all"
                aria-label="Favorite"
              >
                <Heart className={cn("w-5 h-5", isFavorite && "fill-red-500 text-red-500")} />
              </button>
            </div>
          </motion.div>

          {/* Details Side on Right */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="mb-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-editorial font-bold text-stone-900 dark:text-white tracking-tight mb-2">
                {primaryName}
              </h1>
              {secondaryName && (
                <p className="text-sm font-medium text-stone-400 mb-4">
                  {secondaryName}
                </p>
              )}
              <div className="text-3xl font-black text-gold-600 dark:text-gold-400 tracking-tight">
                {isRtl ? formatPriceAr(basePrice) : formatPrice(basePrice)}
              </div>
            </div>

            <p className="text-stone-600 dark:text-stone-300 text-base leading-relaxed mb-8 font-medium">
              {description}
            </p>

            {/* Sizes Selection */}
            {item.sizes && item.sizes.length > 0 && (
              <div className="mb-8 p-5 rounded-[1.5rem] liquid-glass border border-white/60 dark:border-white/10 shadow-sm">
                <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900 dark:text-white mb-4">
                  {isRtl ? "اختر الحجم" : "Select Size"}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {item.sizes.map((size) => {
                    const isSelected = selectedSize?.name === size.name || selectedSize?.id === size.id;
                    const sizeLabel = isRtl ? (size.nameAr || size.name) : (size.nameEn || size.name);
                    return (
                      <button
                        key={size.id || size.name || size.nameEn}
                        onClick={() => setSelectedSize(size)}
                        className={cn(
                          "py-3 px-4 rounded-[1.25rem] border flex flex-col items-center justify-center transition-all",
                          isSelected
                            ? "border-gold-500 bg-gold-500/15 text-stone-950 dark:text-white shadow-xs font-bold" 
                            : "border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-800/60 text-stone-600 dark:text-stone-300 hover:border-stone-400"
                        )}
                      >
                        <span className="text-sm mb-1">{sizeLabel}</span>
                        <span className="text-xs text-gold-600 dark:text-gold-400 font-bold">
                          {isRtl ? formatPriceAr(size.price) : formatPrice(size.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Add-ons */}
            {item.addOns && item.addOns.length > 0 && (
              <div className="mb-8 p-5 rounded-[1.5rem] liquid-glass border border-white/60 dark:border-white/10 shadow-sm">
                <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900 dark:text-white mb-4">
                  {isRtl ? "الإضافات الاختيارية" : "Optional Add-ons"}
                </h3>
                <div className="space-y-2.5">
                  {item.addOns.map((addon) => {
                    const addonKey = addon.name || addon.nameEn || '';
                    const isSelected = selectedAddOns.includes(addonKey);
                    const addonLabel = isRtl ? (addon.nameAr || addon.name) : (addon.nameEn || addon.name);
                    return (
                      <button 
                        key={addonKey}
                        type="button"
                        onClick={() => toggleAddOn(addonKey)}
                        className={cn(
                          "w-full flex items-center justify-between p-3.5 rounded-[1.25rem] border transition-all text-left rtl:text-right",
                          isSelected 
                            ? "border-gold-500 bg-gold-500/15" 
                            : "border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-800/60 hover:border-stone-300"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-5 h-5 rounded-md border flex items-center justify-center transition-colors",
                            isSelected ? "bg-gold-500 border-gold-500 text-stone-950" : "border-stone-300 dark:border-stone-600"
                          )}>
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <span className="text-sm font-semibold text-stone-800 dark:text-stone-200">{addonLabel}</span>
                        </div>
                        <span className="text-xs font-bold text-gold-600 dark:text-gold-400">
                          +{isRtl ? formatPriceAr(addon.price) : formatPrice(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Special Instructions */}
            <div className="mb-8">
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300 mb-2">
                {isRtl ? "ملاحظات أو تعليمات خاصة بالشيف" : "Special Chef Instructions"}
              </label>
              <textarea
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder={isRtl ? "مثال: بدون بصل، صوص إضافي، درجة الشواء..." : "e.g. Extra sauce, no onions, well-done..."}
                className="w-full h-24 p-4 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-[1.25rem] text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-gold-500 resize-none text-sm shadow-xs"
              />
            </div>

            {/* Quantity and Add to Cart */}
            <div className="p-4 rounded-[1.5rem] liquid-glass border border-white/60 dark:border-white/10 shadow-liquid flex flex-col sm:flex-row gap-4 items-center">
              <div className="flex items-center justify-between w-full sm:w-auto bg-stone-100 dark:bg-stone-800 rounded-[1.25rem] p-1.5 border border-stone-200 dark:border-stone-700">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-stone-600 dark:text-stone-300 hover:bg-white dark:hover:bg-stone-700 transition-colors"
                  aria-label="Decrease"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center text-stone-900 dark:text-white font-bold text-base">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-stone-600 dark:text-stone-300 hover:bg-white dark:hover:bg-stone-700 transition-colors"
                  aria-label="Increase"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button 
                onClick={handleAddToCart}
                className="w-full sm:flex-1 py-4 px-8 rounded-[1.5rem] bg-stone-950 hover:bg-gold-500 hover:text-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 dark:hover:bg-gold-400 font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 flex items-center justify-between"
              >
                <span>{isRtl ? "أضف إلى سلة الطلبات" : "Add to Order Basket"}</span>
                <span>{isRtl ? formatPriceAr(totalPrice) : formatPrice(totalPrice)}</span>
              </button>
            </div>

          </motion.div>

        </div>

        {/* Related Dishes */}
        {relatedItems.length > 0 && (
          <div className="mt-24 pt-16 border-t border-stone-200 dark:border-stone-800">
            <div className="mb-10">
              <span className="text-xs font-bold text-gold-600 dark:text-gold-400 uppercase tracking-wider block mb-2">
                {isRtl ? "أطباق مقترحة" : "Signature Pairings"}
              </span>
              <h2 className="text-3xl font-editorial font-bold text-stone-900 dark:text-white">
                {isRtl ? "قد يعجبك أيضاً" : "You Might Also Enjoy"}
              </h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedItems.map(rel => (
                <MenuCard key={rel.id} item={rel} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
