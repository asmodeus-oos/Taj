'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Clock, CheckCircle2, ChefHat, Bike, ChevronDown, RotateCcw, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { formatPrice, formatPriceAr } from '@/lib/utils';
import { useCart } from '@/context/CartContext';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function OrdersPage() {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const { addItem, addToCart } = useCart();
  const [expandedOrder, setExpandedOrder] = useState<string | null>('#1042');

  // Realistic Taj Mahal Damietta orders
  const orders = [
    {
      id: '#1042',
      date: isAr ? 'اليوم، ٠٨:٣٠ مساءً' : 'Today, 08:30 PM',
      status: 'preparing',
      total: 395,
      items: [
        { name: 'Mixed Grill Platter', nameAr: 'مشويات مشكلة فاخرة', quantity: 1, price: 249 },
        { name: 'Mixed Cheese Fteer', nameAr: 'فطير مشلتت مكس جبن', quantity: 1, price: 75 },
        { name: 'Fresh Mango Juice', nameAr: 'عصير مانجو طازج', quantity: 2, price: 35 }
      ]
    },
    {
      id: '#0985',
      date: isAr ? 'الأمس، ٠٩:١٥ مساءً' : 'Yesterday, 09:15 PM',
      status: 'delivered',
      total: 277,
      items: [
        { name: 'Margherita Pizza (L)', nameAr: 'بيتزا مارجريتا كبيرة', quantity: 1, price: 119 },
        { name: 'Nutella Fteer', nameAr: 'فطير نوتيلا بالمكسرات', quantity: 1, price: 79 },
        { name: 'Chicken Shawarma Sandwich', nameAr: 'ساندوتش شاورما فراخ', quantity: 1, price: 55 }
      ]
    }
  ];

  const statusSteps = [
    { id: 'pending', icon: Clock, label: isAr ? 'قيد الانتظار' : 'Pending' },
    { id: 'confirmed', icon: CheckCircle2, label: isAr ? 'تم التأكيد' : 'Confirmed' },
    { id: 'preparing', icon: ChefHat, label: isAr ? 'جاري التحضير' : 'Preparing' },
    { id: 'delivering', icon: Bike, label: isAr ? 'في الطريق إليك' : 'Out for Delivery' },
    { id: 'delivered', icon: Package, label: isAr ? 'تم التوصيل' : 'Delivered' }
  ];

  const getStatusIndex = (status: string) => {
    return statusSteps.findIndex(s => s.id === status);
  };

  const handleReorder = (orderItems: any[]) => {
    const addFn = addToCart || addItem;
    if (addFn) {
      orderItems.forEach(item => {
        addFn({
          id: Math.random().toString(36).substring(7),
          nameEn: item.name || 'Taj Mahal Dish',
          nameAr: item.nameAr || 'طبق تاج محل',
          descriptionEn: 'Royal dish reordered from past orders',
          descriptionAr: 'طبق ملكي من سجل طلباتك السابقة',
          price: item.price,
          image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
          categoryId: 'popular',
          popular: true
        });
      });
      toast.success(isAr ? 'تمت إضافة جميع الأصناف إلى السلة!' : 'All items re-added to your basket!');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#0C0C0C] pt-28 sm:pt-32 pb-24 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-editorial font-bold text-stone-900 dark:text-white tracking-tight">
            {isAr ? 'طلباتي السابقة والحالية' : 'My Orders & Tracking'}
          </h1>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {orders.map((order) => {
            const isExpanded = expandedOrder === order.id;
            const currentStatusIndex = getStatusIndex(order.status);

            return (
              <motion.div
                key={order.id}
                layout
                className="liquid-glass border border-white/70 dark:border-white/10 rounded-[1.5rem] p-6 sm:p-7 shadow-liquid transition-all overflow-hidden"
              >
                {/* Top Info Strip */}
                <div 
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer"
                  onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gold-500/10 text-gold-600 dark:text-gold-400 flex items-center justify-center font-bold text-sm">
                      #
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="font-bold text-base sm:text-lg text-stone-900 dark:text-white">
                          {isAr ? `طلب رقم ${order.id}` : `Order ${order.id}`}
                        </h3>
                        <span className={`px-2.5 py-0.5 rounded-lg text-xs font-bold uppercase tracking-wider ${
                          order.status === 'delivered' 
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                        }`}>
                          {statusSteps[currentStatusIndex]?.label}
                        </span>
                      </div>
                      <p className="text-xs text-stone-400 font-medium mt-0.5">{order.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                    <span className="text-xl font-black text-stone-900 dark:text-white">
                      {isAr ? formatPriceAr(order.total) : formatPrice(order.total)}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-stone-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                  </div>
                </div>

                {/* Expanded Details */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pt-6 mt-6 border-t border-stone-100 dark:border-stone-800 space-y-6"
                    >
                      {/* Tracking timeline */}
                      <div className="p-5 rounded-2xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700">
                        <p className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-6 text-center">
                          {isAr ? 'مسار تجهيز وتوصيل الطلب' : 'Live Preparation & Delivery Progress'}
                        </p>
                        
                        <div className="flex items-center justify-between relative px-2 sm:px-6">
                          {statusSteps.map((step, idx) => {
                            const isDone = idx <= currentStatusIndex;
                            const isCurrent = idx === currentStatusIndex;
                            return (
                              <div key={step.id} className="flex flex-col items-center gap-2 z-10">
                                <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                                  isCurrent
                                    ? 'bg-gold-500 text-stone-950 ring-4 ring-gold-500/20 scale-110 font-bold'
                                    : isDone
                                    ? 'bg-stone-900 text-white dark:bg-stone-700 dark:text-stone-200'
                                    : 'bg-stone-200 dark:bg-stone-800 text-stone-400'
                                }`}>
                                  <step.icon className="w-4 h-4" />
                                </div>
                                <span className={`text-[10px] sm:text-xs font-bold text-center max-w-[70px] ${isDone ? 'text-stone-900 dark:text-white' : 'text-stone-400'}`}>
                                  {step.label}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Items */}
                      <div className="space-y-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                          {isAr ? 'الأطباق المطلوبة' : 'Ordered Dishes'}
                        </p>
                        <div className="divide-y divide-stone-100 dark:divide-stone-800 rounded-2xl bg-stone-50 dark:bg-stone-800/40 p-4 border border-stone-200/60 dark:border-stone-700/60">
                          {order.items.map((it, idx) => (
                            <div key={idx} className="py-2 flex justify-between text-xs sm:text-sm first:pt-0 last:pb-0">
                              <span className="font-semibold text-stone-800 dark:text-stone-200">
                                {it.quantity}x {isAr ? it.nameAr : it.name}
                              </span>
                              <span className="font-bold text-gold-600 dark:text-gold-400">
                                {isAr ? formatPriceAr(it.price * it.quantity) : formatPrice(it.price * it.quantity)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <button
                          onClick={() => handleReorder(order.items)}
                          className="bg-stone-950 hover:bg-gold-500 hover:text-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 font-black px-7 py-3.5 rounded-[1.5rem] text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all shadow-sm"
                        >
                          <RotateCcw className="w-4 h-4" />
                          <span>{isAr ? 'إعادة طلب نفس الوجبة' : 'Reorder These Dishes'}</span>
                        </button>

                        <a 
                          href="tel:19438" 
                          className="text-stone-600 dark:text-stone-400 hover:text-gold-600 text-xs font-bold"
                        >
                          {isAr ? 'مساعدة في الطلب؟ اتصل بـ 19438' : 'Need help? Call Hotline 19438'}
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
