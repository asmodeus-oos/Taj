"use client";

import { Smartphone, UtensilsCrossed, Sparkles, Bike } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ServicesBar() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const services = [
    {
      icon: Smartphone,
      title: isAr ? "طلب أونلاين مباشر" : "Direct Online Ordering",
      desc: isAr ? "تصفح القائمة الكاملة وسداد سهل وبوابات دفع معتمدة" : "Seamless digital ordering with secure local card & mobile wallet payments"
    },
    {
      icon: UtensilsCrossed,
      title: isAr ? "بوفيهات وضيافة VIP" : "Private Dining & Catering",
      desc: isAr ? "تجهيز أرقى البوفيهات والمناسبات الخاصة بمذاق ملكي" : "Bespoke catering and grand banquets prepared by our master chefs"
    },
    {
      icon: Sparkles,
      title: isAr ? "تجربة فاخرة وأصالة" : "Royal Culinary Standard",
      desc: isAr ? "أجود المكونات الطازجة والسمن البلدي وذبح حلال ١٠٠٪" : "Pure farm ghee, 100% certified halal meats and time-honored recipes"
    },
    {
      icon: Bike,
      title: isAr ? "توصيل سريع وساخن" : "Express Hot Delivery",
      desc: isAr ? "دمياط الجديدة، جمصة والمناطق المجاورة • خط 19438" : "Delivered fresh & steaming hot to New Damietta & Gamasa • Call 19438"
    }
  ];

  return (
    <section className="py-20 w-full relative z-10 transition-colors overflow-hidden">
      {/* Soft atmospheric refraction aura for liquid glass */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[360px] bg-gradient-to-tr from-amber-400/10 via-gold-500/15 to-transparent rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h3 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 dark:text-white tracking-tight mb-3">
            {isAr ? "خدماتنا وتجربة الضيافة" : "Exceptional Hospitality & Services"}
          </h3>
          <p className="text-stone-600 dark:text-stone-300 text-sm sm:text-base font-normal max-w-lg mx-auto">
            {isAr ? "نقدم لكم أرقى معايير الجودة والسرعة لتجربة طعام ملكية من المطبخ إلى مائدتكم" : "Dedicated to delivering a distinguished dining and express delivery experience from kitchen to table."}
          </p>
        </div>

        {/* 4 Liquid Glass Service Cards (1.5rem radius, non-black non-gradient icon box) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className="liquid-glass rounded-[1.5rem] p-6 sm:p-7 border border-white/70 dark:border-white/10 shadow-liquid hover:shadow-2xl hover:-translate-y-2 hover:border-gold-500/40 transition-all duration-300 group flex flex-col justify-between"
            >
              {/* Card icon box: NOT gradient, NOT black, pure frosted liquid glass */}
              <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-[1.25rem] bg-gold-500/10 dark:bg-gold-500/[0.08] border border-gold-500/25 text-gold-600 dark:text-gold-400 flex items-center justify-center shrink-0 backdrop-blur-md shadow-xs group-hover:scale-105 group-hover:bg-gold-500/20 group-hover:border-gold-500/45 transition-all duration-300 mb-5">
                <service.icon className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white tracking-tight mb-2">
                  {service.title}
                </h4>
                <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 font-normal leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
