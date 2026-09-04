'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ArrowLeft, Sparkles, Tag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';
import { formatPrice, formatPriceAr } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function CartPage() {
  const { items = [], removeItem, updateQuantity, clearCart, getCartTotal } = useCart();
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);

  const subtotal = getCartTotal ? getCartTotal() : 0;
  const deliveryFee = subtotal > 0 ? 15 : 0;
  const discountAmount = (subtotal * discountPercent) / 100;
  const total = Math.max(0, subtotal + deliveryFee - discountAmount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'TAJ10') {
      setDiscountPercent(10);
      toast.success(isAr ? 'تم تطبيق خصم ١٠٪ بنجاح!' : '10% discount applied!');
    } else if (promoCode.trim().toUpperCase() === 'ROYAL20') {
      setDiscountPercent(20);
      toast.success(isAr ? 'تم تطبيق خصم ٢٠٪ ملكي!' : '20% Royal discount applied!');
    } else {
      toast.error(isAr ? 'كود الخصم غير صالح' : 'Invalid promo code');
    }
  };

  if (!items || items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#0C0C0C] flex flex-col items-center justify-center section-padding pt-32 pb-20 transition-colors">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md mx-auto p-8 rounded-[28px] bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-sm"
        >
          <div className="w-20 h-20 mx-auto rounded-2xl bg-gold-500/10 text-gold-500 flex items-center justify-center mb-6">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-editorial font-bold text-stone-900 dark:text-white mb-3">
            {isAr ? 'سلة طلباتك فارغة' : 'Your Basket is Empty'}
          </h1>
          <p className="text-stone-500 dark:text-stone-400 text-sm mb-8 leading-relaxed font-normal">
            {isAr 
              ? 'لم تقم بإضافة أي طبق بعد. استكشف أشهى المأكولات الملكية من قائمتنا الآن!'
              : 'You haven\'t added any dishes yet. Explore our royal menu and indulge in authentic flavours!'}
          </p>
          <Link 
            href="/menu" 
            className="bg-stone-950 hover:bg-gold-500 hover:text-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 dark:hover:bg-gold-400 font-bold px-8 py-3.5 rounded-xl text-sm uppercase tracking-wider inline-flex items-center gap-2 transition-all shadow-md"
          >
            <span>{isAr ? 'تصفح قائمة الطعام' : 'Browse Menu'}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#0C0C0C] pt-28 sm:pt-32 pb-24 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-stone-200 dark:border-stone-800">
          <div>
            <h1 className="text-3xl sm:text-4xl font-editorial font-bold text-stone-900 dark:text-white tracking-tight">
              {isAr ? 'سلة الطلبات' : 'Order Basket'}
            </h1>
          </div>
          <button 
            onClick={clearCart} 
            className="text-red-500 hover:text-red-600 font-bold text-xs uppercase tracking-wider transition-colors px-3 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/20"
          >
            {isAr ? 'إفراغ السلة' : 'Clear Basket'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Items List */}
          <div className="lg:col-span-8 space-y-4">
            <AnimatePresence>
              {items.map((item: any) => {
                const menuItem = item.menuItem || item;
                const image = menuItem.image || item.image || 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop';
                const name = isAr ? (menuItem.nameAr || item.nameAr) : (menuItem.nameEn || item.name || item.nameEn);
                const price = menuItem.price || item.price || 0;
                const sizeName = typeof item.selectedSize === 'object' && item.selectedSize
                  ? (isAr ? item.selectedSize.nameAr : item.selectedSize.nameEn || item.selectedSize.name)
                  : item.selectedSize;

                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-4 sm:p-5 rounded-[1.5rem] liquid-glass border border-white/70 dark:border-white/10 shadow-liquid flex flex-col sm:flex-row gap-4 items-center justify-between"
                  >
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <div className="w-20 h-20 relative rounded-2xl overflow-hidden shrink-0 bg-stone-100 dark:bg-stone-800">
                        <Image
                          src={image}
                          alt={name || 'Dish'}
                          fill
                          className="object-cover"
                        />
                      </div>
                      
                      <div className="flex-grow">
                        <h3 className="font-bold text-base text-stone-900 dark:text-white line-clamp-1 mb-1">
                          {name}
                        </h3>
                        {sizeName && (
                          <span className="inline-block px-2.5 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 text-[11px] font-bold uppercase mb-1">
                            {isAr ? 'الحجم: ' : 'Size: '}{sizeName}
                          </span>
                        )}
                        <div className="text-sm font-black text-gold-600 dark:text-gold-400">
                          {isAr ? formatPriceAr(price) : formatPrice(price)}
                        </div>
                      </div>
                    </div>

                    {/* Quantity controls & Delete */}
                    <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-3 sm:pt-0 border-stone-100 dark:border-stone-800">
                      <div className="flex items-center bg-stone-100 dark:bg-stone-800 rounded-xl p-1 border border-stone-200 dark:border-stone-700">
                        <button 
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-stone-600 dark:text-stone-300 hover:bg-white dark:hover:bg-stone-700 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center font-black text-sm text-stone-900 dark:text-white">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-stone-600 dark:text-stone-300 hover:bg-white dark:hover:bg-stone-700 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button 
                        onClick={() => removeItem(item.id)}
                        className="p-2.5 text-stone-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            <div className="pt-4">
              <Link 
                href="/menu" 
                className="inline-flex items-center gap-2 text-stone-600 dark:text-stone-400 hover:text-gold-600 dark:hover:text-gold-400 font-bold text-xs uppercase tracking-wider transition-colors"
              >
                <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                <span>{isAr ? "إضافة المزيد من الأطباق" : "Add More Dishes to Order"}</span>
              </Link>
            </div>
          </div>

          {/* Order Summary Box */}
          <div className="lg:col-span-4">
            <div className="p-6 sm:p-7 rounded-[1.5rem] liquid-glass border border-white/70 dark:border-white/10 shadow-liquid sticky top-28 space-y-6">
              
              <h2 className="text-xl font-editorial font-bold text-stone-900 dark:text-white pb-3 border-b border-stone-100 dark:border-stone-800">
                {isAr ? 'ملخص الحساب' : 'Order Summary'}
              </h2>

              {/* Promo code form */}
              <form onSubmit={handleApplyPromo} className="space-y-2">
                <label className="text-xs font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-gold-500" />
                  <span>{isAr ? 'كود الخصم (جرب TAJ10)' : 'Promo Code (Try TAJ10)'}</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="TAJ10"
                    className="flex-grow px-4 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs font-bold uppercase tracking-wider text-stone-900 dark:text-white focus:outline-none focus:border-gold-500"
                  />
                  <button
                    type="submit"
                    className="bg-stone-900 hover:bg-gold-500 hover:text-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all"
                  >
                    {isAr ? 'تطبيق' : 'Apply'}
                  </button>
                </div>
              </form>

              {/* Cost Rows */}
              <div className="space-y-3 pt-2 text-sm">
                <div className="flex justify-between text-stone-600 dark:text-stone-400">
                  <span>{isAr ? 'المجموع الفرعي' : 'Subtotal'}</span>
                  <span className="font-bold text-stone-900 dark:text-white">
                    {isAr ? formatPriceAr(subtotal) : formatPrice(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between text-stone-600 dark:text-stone-400">
                  <span>{isAr ? 'رسوم التوصيل' : 'Delivery Fee'}</span>
                  <span className="font-bold text-stone-900 dark:text-white">
                    {isAr ? formatPriceAr(deliveryFee) : formatPrice(deliveryFee)}
                  </span>
                </div>

                {discountPercent > 0 && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                    <span>{isAr ? `خصم (${discountPercent}%)` : `Discount (${discountPercent}%)`}</span>
                    <span>-{isAr ? formatPriceAr(discountAmount) : formatPrice(discountAmount)}</span>
                  </div>
                )}

                <div className="pt-3 border-t border-stone-200 dark:border-stone-800 flex justify-between items-baseline">
                  <span className="text-base font-bold text-stone-900 dark:text-white">{isAr ? 'الإجمالي' : 'Total'}</span>
                  <span className="text-2xl font-black text-gold-600 dark:text-gold-400">
                    {isAr ? formatPriceAr(total) : formatPrice(total)}
                  </span>
                </div>
              </div>

              {/* Checkout CTA Button */}
              <Link 
                href="/checkout"
                className="w-full py-4 px-6 rounded-[1.5rem] bg-stone-950 hover:bg-gold-500 hover:text-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 dark:hover:bg-gold-400 font-bold text-sm uppercase tracking-wider transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
              >
                <span>{isAr ? 'متابعة إلى الدفع' : 'Proceed to Checkout'}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>

              <p className="text-[11px] text-center text-stone-400 font-medium">
                🔒 {isAr ? 'دفع آمن بالفيزا، ماستركارد، ميزة، وفودافون كاش' : 'Secure payment via Visa, Mastercard, Meeza & Vodafone Cash'}
              </p>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
