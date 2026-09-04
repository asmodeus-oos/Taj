"use client";

import { motion } from "framer-motion";
import { Sparkles, Leaf, Truck, Heart, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function WhyChooseUs() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const features = [
    {
      id: 1,
      icon: Leaf,
      title: isAr ? 'مكونات طازجة يومياً' : 'Farm-Fresh Daily',
      description: isAr ? 'نستخدم فقط أجود المكونات الطازجة والسمن البلدي والخضراوات المنتقاة بعناية' : 'Hand-selected organic vegetables, pure farm butter, and premium spices in every recipe',
    },
    {
      id: 2,
      icon: Truck,
      title: isAr ? 'توصيل ساخن وفوري' : 'Express Hot Delivery',
      description: isAr ? 'تغليف حراري خاص يضمن وصول أطباقك ساخنة ومقرمشة إلى باب منزلك عبر 19438' : 'Thermal insulated delivery containers keeping your food piping hot within 30-45 minutes',
    },
    {
      id: 3,
      icon: Heart,
      title: isAr ? 'مُعد بشغف وأصالة' : 'Crafted with Passion',
      description: isAr ? 'وصفات مصرية وشرقية أصيلة توارثها طهاتنا على مدار أكثر من عقدين' : 'Time-honored recipes perfected over two decades by master Egyptian culinary chefs',
    },
    {
      id: 4,
      icon: ShieldCheck,
      title: isAr ? '١٠٠٪ لحوم حلال طازجة' : '100% Halal Certified',
      description: isAr ? 'جميع اللحوم والدواجن ذبح محلي طازج ومعتمدة حلال ١٠٠٪ بأعلى معايير النظافة' : 'All meats and poultry are locally sourced daily with strict halal certification',
    }
  ];

  return (
    <section className="py-24 section-padding w-full relative overflow-hidden transition-colors">
      {/* Atmospheric Refraction Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-gradient-to-tr from-gold-500/10 via-amber-500/10 to-transparent rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-editorial font-bold text-stone-900 dark:text-white tracking-tight mb-3">
            {isAr ? "لماذا يختارنا الذواقة" : "Why Dine With Us"}
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-sm sm:text-base font-normal">
            {isAr 
              ? "نلتزم بأعلى معايير الجودة والنظافة والسرعة لتقديم تجربة طعام استثنائية" 
              : "Setting the golden standard for taste, quality, and generous hospitality in Damietta."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="liquid-glass p-7 sm:p-8 rounded-[1.5rem] shadow-liquid hover:shadow-2xl hover:shadow-gold-500/15 border border-white/70 dark:border-white/10 flex flex-col items-center text-center group transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-[1.25rem] bg-gold-500/10 dark:bg-gold-500/[0.08] border border-gold-500/25 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 group-hover:bg-gold-500/20 shadow-xs">
                <feature.icon className="w-7 h-7 text-gold-600 dark:text-gold-400 transition-colors duration-300" strokeWidth={1.8} />
              </div>
              <h3 className="text-lg font-bold text-stone-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-stone-500 dark:text-stone-400 text-xs sm:text-sm leading-relaxed font-normal">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
