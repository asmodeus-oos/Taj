'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, CreditCard, Smartphone, Banknote, Check, ChevronLeft, ChevronRight, ShieldCheck, Sparkles, Building2, Phone } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';
import { formatPrice, formatPriceAr } from '@/lib/utils';
import Link from 'next/link';

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const { items = [], getCartTotal, clearCart } = useCart();
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [paymentMethod, setPaymentMethod] = useState('visa');
  const [isPlaced, setIsPlaced] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<any>(null);

  // Form State
  const [addressData, setAddressData] = useState({
    label: '',
    city: 'دمياط الجديدة (New Damietta)',
    district: '',
    street: '',
    building: '',
    floor: '',
    apartment: '',
    notes: '',
    phone: '',
  });

  const subtotal = getCartTotal ? getCartTotal() : 0;
  const deliveryFee = subtotal > 0 ? 15 : 0;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          customer: {
            name: addressData.label || 'Guest VIP',
            phone: addressData.phone || '+201000000000',
          },
          deliveryAddress: addressData,
          paymentMethod,
          notes: addressData.notes,
        }),
      });

      const data = await response.json();
      const newOrder = data.order || {
        orderId: `TAJ-${Math.floor(1000 + Math.random() * 9000)}`,
        status: 'preparing',
        total,
      };

      setConfirmedOrder(newOrder);

      // Save to local storage for orders history page
      try {
        const prevOrders = JSON.parse(localStorage.getItem('taj_saved_orders') || '[]');
        localStorage.setItem('taj_saved_orders', JSON.stringify([newOrder, ...prevOrders]));
      } catch (e) {
        console.warn(e);
      }

      setIsPlaced(true);
      clearCart?.();
    } catch (err) {
      console.error(err);
      // Fallback
      setConfirmedOrder({
        orderId: `TAJ-${Math.floor(1000 + Math.random() * 9000)}`,
        status: 'preparing',
        total,
      });
      setIsPlaced(true);
      clearCart?.();
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isPlaced) {
    const orderId = confirmedOrder?.orderId || '#TAJ-1042';
    return (
      <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#0C0C0C] flex flex-col items-center justify-center section-padding pt-32 pb-20 transition-colors">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-lg mx-auto p-8 sm:p-10 rounded-[28px] liquid-glass border border-white/80 dark:border-white/15 shadow-2xl space-y-6"
        >
          <div className="w-20 h-20 mx-auto rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/20 shadow-xs">
            <Check className="w-10 h-10 stroke-[2.5]" />
          </div>
          <div>
            <span className="text-xs font-bold text-gold-600 dark:text-gold-400 uppercase tracking-wider block mb-1">
              {isAr ? `رقم الطلب ${orderId}` : `ORDER ${orderId}`}
            </span>
            <h2 className="text-3xl font-editorial font-bold text-stone-900 dark:text-white">
              {isAr ? 'تم تأكيد طلبك الملكي بنجاح!' : 'Order Placed Successfully!'}
            </h2>
          </div>
          <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed font-normal">
            {isAr 
              ? 'شكراً لاختيارك مطعم تاج محل. بدأ طهاتنا في إعداد طلبك ساخناً وطازجاً، وسيكون في طريق إليك خلال ٣٠-٤٥ دقيقة.' 
              : 'Thank you for dining with Taj Mahal. Our chefs have begun crafting your order fresh and hot, arriving in 30-45 minutes.'}
          </p>
          <div className="pt-2 space-y-3">
            <Link 
              href="/orders" 
              className="w-full py-4 px-6 rounded-[1.5rem] bg-stone-950 hover:bg-gold-500 hover:text-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 font-bold text-xs uppercase tracking-wider block transition-all shadow-md text-center"
            >
              {isAr ? 'تتبع مسار الطلب' : 'Track Order Status'}
            </Link>
            <Link 
              href="/" 
              className="w-full py-3.5 px-6 rounded-[1.5rem] text-stone-500 hover:text-stone-900 dark:hover:text-white text-xs font-bold uppercase tracking-wider block transition-colors text-center"
            >
              {isAr ? 'العودة للرئيسية' : 'Return to Home'}
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#0C0C0C] pt-28 sm:pt-32 pb-24 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        
        {/* Title */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <h1 className="text-3xl sm:text-4xl font-editorial font-bold text-stone-900 dark:text-white tracking-tight">
            {isAr ? 'إتمام طلبك الملكي' : 'Complete Your Order'}
          </h1>
        </div>

        {/* Step Progress Pills */}
        <div className="flex justify-between items-center mb-10 relative max-w-xl mx-auto px-4">
          <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-1 bg-stone-200 dark:bg-stone-800 -z-0">
            <motion.div 
              className="h-full bg-gold-500 transition-all duration-300" 
              style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}
            />
          </div>
          {[
            { num: 1, icon: MapPin, title: isAr ? 'العنوان' : 'Address' },
            { num: 2, icon: CreditCard, title: isAr ? 'الدفع' : 'Payment' },
            { num: 3, icon: Check, title: isAr ? 'تأكيد' : 'Confirm' }
          ].map((s) => (
            <div key={s.num} className="flex flex-col items-center gap-2 z-10">
              <div className={`w-11 h-11 rounded-full flex items-center justify-center font-black text-xs transition-all shadow-sm ${
                step >= s.num 
                  ? 'bg-stone-950 text-gold-400 dark:bg-gold-500 dark:text-stone-950 ring-4 ring-gold-500/20' 
                  : 'bg-white dark:bg-stone-800 text-stone-400 border border-stone-200 dark:border-stone-700'
              }`}>
                <s.icon className="w-4 h-4" />
              </div>
              <span className={`text-xs font-bold uppercase tracking-wider ${step >= s.num ? 'text-stone-900 dark:text-gold-400 font-black' : 'text-stone-400'}`}>
                {s.title}
              </span>
            </div>
          ))}
        </div>

        {/* Main Content Box */}
        <div className="liquid-glass border border-white/70 dark:border-white/10 rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-10 shadow-liquid">
          <AnimatePresence mode="wait">
            
            {/* Step 1: Address Details */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-xl font-editorial font-bold text-stone-900 dark:text-white mb-1">
                    {isAr ? 'بيانات وعنوان التوصيل' : 'Delivery Address'}
                  </h2>
                  <p className="text-xs text-stone-500 dark:text-stone-400 font-medium">
                    {isAr ? 'التوصيل متاح في دمياط الجديدة وجمصة والمناطق المجاورة' : 'Express delivery available across New Damietta & Gamasa'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    value={addressData.label} 
                    onChange={(e) => setAddressData({...addressData, label: e.target.value})}
                    placeholder={isAr ? 'الاسم أو تسمية العنوان (المنزل، العمل، الشاليه...)' : 'Your Name / Address Label (Home, Office, Chalet...)'} 
                    className="w-full md:col-span-2 px-4 py-3 rounded-2xl bg-white/90 dark:bg-stone-900/80 border border-stone-200/80 dark:border-stone-700 text-xs sm:text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500 shadow-xs" 
                  />
                  <input 
                    type="tel" 
                    value={addressData.phone} 
                    onChange={(e) => setAddressData({...addressData, phone: e.target.value})}
                    placeholder={isAr ? 'رقم الهاتف للتوصيل (010XXXXXXXX)' : 'Phone Number (+20 100 XXX XXXX)'} 
                    className="w-full md:col-span-2 px-4 py-3 rounded-2xl bg-white/90 dark:bg-stone-900/80 border border-stone-200/80 dark:border-stone-700 text-xs sm:text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500 shadow-xs" 
                  />
                  <input 
                    type="text" 
                    value={addressData.city} 
                    onChange={(e) => setAddressData({...addressData, city: e.target.value})}
                    placeholder={isAr ? 'المدينة (دمياط الجديدة / جمصة)' : 'City (New Damietta / Gamasa)'} 
                    className="w-full px-4 py-3 rounded-2xl bg-white/90 dark:bg-stone-900/80 border border-stone-200/80 dark:border-stone-700 text-xs sm:text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500 shadow-xs" 
                  />
                  <input 
                    type="text" 
                    value={addressData.district} 
                    onChange={(e) => setAddressData({...addressData, district: e.target.value})}
                    placeholder={isAr ? 'المنطقة / الحي' : 'District / Zone'} 
                    className="w-full px-4 py-3 rounded-2xl bg-white/90 dark:bg-stone-900/80 border border-stone-200/80 dark:border-stone-700 text-xs sm:text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500 shadow-xs" 
                  />
                  <input 
                    type="text" 
                    value={addressData.street} 
                    onChange={(e) => setAddressData({...addressData, street: e.target.value})}
                    placeholder={isAr ? 'اسم الشارع' : 'Street Name'} 
                    className="w-full px-4 py-3 rounded-2xl bg-white/90 dark:bg-stone-900/80 border border-stone-200/80 dark:border-stone-700 text-xs sm:text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500 shadow-xs" 
                  />
                  <input 
                    type="text" 
                    value={addressData.building} 
                    onChange={(e) => setAddressData({...addressData, building: e.target.value})}
                    placeholder={isAr ? 'رقم العمارة / المبنى' : 'Building No.'} 
                    className="w-full px-4 py-3 rounded-2xl bg-white/90 dark:bg-stone-900/80 border border-stone-200/80 dark:border-stone-700 text-xs sm:text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500 shadow-xs" 
                  />
                  <input 
                    type="text" 
                    value={addressData.floor} 
                    onChange={(e) => setAddressData({...addressData, floor: e.target.value})}
                    placeholder={isAr ? 'الطابق' : 'Floor'} 
                    className="w-full px-4 py-3 rounded-2xl bg-white/90 dark:bg-stone-900/80 border border-stone-200/80 dark:border-stone-700 text-xs sm:text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500 shadow-xs" 
                  />
                  <input 
                    type="text" 
                    value={addressData.apartment} 
                    onChange={(e) => setAddressData({...addressData, apartment: e.target.value})}
                    placeholder={isAr ? 'رقم الشقة' : 'Apartment No.'} 
                    className="w-full px-4 py-3 rounded-2xl bg-white/90 dark:bg-stone-900/80 border border-stone-200/80 dark:border-stone-700 text-xs sm:text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500 shadow-xs" 
                  />
                  <textarea 
                    value={addressData.notes} 
                    onChange={(e) => setAddressData({...addressData, notes: e.target.value})}
                    placeholder={isAr ? 'ملاحظات للتوصيل أو علامة مميزة' : 'Delivery Landmark / Notes'} 
                    className="w-full md:col-span-2 px-4 py-3 rounded-2xl bg-white/90 dark:bg-stone-900/80 border border-stone-200/80 dark:border-stone-700 text-xs sm:text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500 h-24 resize-none shadow-xs"
                  />
                </div>

                <div className="flex justify-end pt-4 border-t border-stone-100 dark:border-stone-800">
                  <button 
                    onClick={() => setStep(2)} 
                    className="bg-stone-950 hover:bg-gold-500 hover:text-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 font-bold px-8 py-3.5 rounded-[1.5rem] text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all shadow-md"
                  >
                    <span>{isAr ? 'متابعة إلى الدفع' : 'Continue to Payment'}</span>
                    <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Payment Method */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-xl font-editorial font-bold text-stone-900 dark:text-white mb-1">
                    {isAr ? 'اختر طريقة الدفع' : 'Payment Method'}
                  </h2>
                  <p className="text-xs text-stone-500 dark:text-stone-400 font-medium">
                    {isAr ? 'نوفر جميع بوابات الدفع المصرية المعتمدة بأعلى معايير الأمان' : 'Supported with official encrypted Egyptian payment gateways'}
                  </p>
                </div>
                
                {/* Payment Option Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    { id: 'visa', icon: CreditCard, label: 'Visa Card', desc: isAr ? 'فيزا بنكية' : 'Credit / Debit' },
                    { id: 'mastercard', icon: CreditCard, label: 'Mastercard', desc: isAr ? 'ماستركارد بنكية' : 'Credit / Debit' },
                    { id: 'meeza', icon: Banknote, label: 'Egypt Meeza (ميزة)', desc: isAr ? 'بطاقة ميزة الوطنية' : 'Egyptian National Card' },
                    { id: 'vodafone', icon: Smartphone, label: 'Vodafone Cash', desc: isAr ? 'محفظة فودافون كاش' : 'Mobile Cash Wallet' },
                    { id: 'cash', icon: Banknote, label: isAr ? 'الدفع عند الاستلام' : 'Cash on Delivery', desc: isAr ? 'عند وصول مندوب التوصيل' : 'Pay at your doorstep' },
                  ].map(method => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`p-4 rounded-2xl border-2 flex items-center gap-3.5 transition-all text-left rtl:text-right ${
                        paymentMethod === method.id 
                          ? 'border-gold-500 bg-gold-50/50 dark:bg-gold-950/20 shadow-xs' 
                          : 'border-stone-200 dark:border-stone-800 hover:border-stone-400 bg-stone-50/50 dark:bg-stone-800/40'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        paymentMethod === method.id ? 'bg-gold-500 text-stone-950' : 'bg-stone-200 dark:bg-stone-700 text-stone-600 dark:text-stone-300'
                      }`}>
                        <method.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-stone-900 dark:text-white block leading-tight">{method.label}</span>
                        <span className="text-[11px] text-stone-500 font-medium">{method.desc}</span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Card input mock */}
                {['visa', 'mastercard', 'meeza'].includes(paymentMethod) && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-5 rounded-2xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700 space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      {isAr ? 'بيانات البطاقة البنكية' : 'Card Details'}
                    </p>
                    <input type="text" placeholder={isAr ? 'رقم البطاقة (16 رقم)' : 'Card Number (16 Digits)'} className="w-full px-4 py-3 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-xs sm:text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500" />
                    <div className="grid grid-cols-2 gap-3">
                      <input type="text" placeholder="MM/YY" className="w-full px-4 py-3 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-xs sm:text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500 text-center" />
                      <input type="text" placeholder="CVV" className="w-full px-4 py-3 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-xs sm:text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500 text-center" />
                    </div>
                  </motion.div>
                )}

                {/* Vodafone cash input mock */}
                {paymentMethod === 'vodafone' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-5 rounded-2xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700 space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      {isAr ? 'رقم محفظة فودافون كاش' : 'Vodafone Cash Wallet Number'}
                    </p>
                    <input type="tel" placeholder="010XXXXXXXX" className="w-full px-4 py-3 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-xs sm:text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500" />
                    <p className="text-[11px] text-stone-500">
                      {isAr ? 'سيصلك طلب تأكيد الدفع عبر تطبيق أنا فودافون أو كود USSD' : 'You will receive a USSD payment prompt on your phone'}
                    </p>
                  </motion.div>
                )}

                <div className="flex justify-between pt-4 border-t border-stone-100 dark:border-stone-800">
                  <button 
                    onClick={() => setStep(1)} 
                    className="text-stone-500 hover:text-stone-900 dark:hover:text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2"
                  >
                    <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                    <span>{isAr ? 'رجوع' : 'Back'}</span>
                  </button>

                  <button 
                    onClick={() => setStep(3)} 
                    className="bg-stone-950 hover:bg-gold-500 hover:text-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 font-bold px-8 py-3.5 rounded-[1.5rem] text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all shadow-md"
                  >
                    <span>{isAr ? 'مراجعة وتأكيد الطلب' : 'Review Order'}</span>
                    <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Review & Confirm */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-xl font-editorial font-bold text-stone-900 dark:text-white mb-1">
                    {isAr ? 'مراجعة وتأكيد الطلب' : 'Review & Confirm Order'}
                  </h2>
                  <p className="text-xs text-stone-500 dark:text-stone-400 font-medium">
                    {isAr ? 'تأكد من صحة البيانات قبل إرسال الطلب للمطبخ' : 'Please verify your items and delivery summary before final submission'}
                  </p>
                </div>

                {/* Items preview */}
                <div className="rounded-2xl bg-stone-50 dark:bg-stone-800/60 p-5 border border-stone-200 dark:border-stone-700 divide-y divide-stone-200 dark:divide-stone-700">
                  {items.map((item: any) => {
                    const menuItem = item.menuItem || item;
                    const name = isAr ? (menuItem.nameAr || item.nameAr) : (menuItem.nameEn || item.name || item.nameEn);
                    const price = menuItem.price || item.price || 0;
                    return (
                      <div key={item.id} className="py-2.5 flex justify-between text-xs sm:text-sm first:pt-0 last:pb-0">
                        <span className="font-semibold text-stone-800 dark:text-stone-200">
                          {item.quantity}x {name}
                        </span>
                        <span className="font-bold text-gold-600 dark:text-gold-400">
                          {isAr ? formatPriceAr(price * item.quantity) : formatPrice(price * item.quantity)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Financial Summary */}
                <div className="space-y-2.5 text-xs sm:text-sm">
                  <div className="flex justify-between text-stone-600 dark:text-stone-400">
                    <span>{isAr ? 'المجموع الفرعي' : 'Subtotal'}</span>
                    <span className="font-bold text-stone-900 dark:text-white">{isAr ? formatPriceAr(subtotal) : formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-stone-600 dark:text-stone-400">
                    <span>{isAr ? 'رسوم التوصيل' : 'Delivery Fee'}</span>
                    <span className="font-bold text-stone-900 dark:text-white">{isAr ? formatPriceAr(deliveryFee) : formatPrice(deliveryFee)}</span>
                  </div>
                  <div className="pt-3 border-t border-stone-200 dark:border-stone-800 flex justify-between items-baseline">
                    <span className="text-base font-bold text-stone-900 dark:text-white">{isAr ? 'المبلغ الإجمالي' : 'Total Amount'}</span>
                    <span className="text-2xl font-black text-gold-600 dark:text-gold-400">{isAr ? formatPriceAr(total) : formatPrice(total)}</span>
                  </div>
                </div>

                <div className="flex justify-between pt-4 border-t border-stone-100 dark:border-stone-800">
                  <button 
                    onClick={() => setStep(2)} 
                    className="text-stone-500 hover:text-stone-900 dark:hover:text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2"
                  >
                    <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                    <span>{isAr ? 'تعديل طريقة الدفع' : 'Change Payment'}</span>
                  </button>

                  <button 
                    type="button"
                    disabled={isSubmitting}
                    onClick={handlePlaceOrder} 
                    className="bg-stone-950 hover:bg-gold-500 hover:text-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 dark:hover:bg-gold-400 font-bold px-9 py-4 rounded-[1.5rem] text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span>{isSubmitting ? (isAr ? 'جاري إرسال الطلب...' : 'Processing...') : (isAr ? 'تأكيد وإرسال الطلب' : 'Place Order Now')}</span>
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
