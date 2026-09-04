"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star, Clock, Phone, Sparkles, Award, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden transition-colors bg-[#FAF7F2] dark:bg-[#09090B]">
      
      {/* Immersive Edge-to-Edge Fluid Background with Theme-Adaptive Luxury Atmosphere */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <Image 
          src="https://images.unsplash.com/photo-1544025162-d76694265947?w=1920&h=1080&fit=crop"
          alt="Taj Mahal Dining Atmosphere"
          fill
          priority
          className="object-cover object-center scale-105 opacity-25 dark:opacity-50 mix-blend-multiply dark:mix-blend-luminosity transition-opacity duration-500"
        />
        {/* Multilayered liquid-glass vignette overlays for light and dark modes */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2] via-[#FAF7F2]/90 to-[#FAF7F2]/60 dark:from-black/98 dark:via-black/90 dark:to-black/75 transition-colors duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F2] via-transparent to-[#FAF7F2]/70 dark:from-stone-950 dark:via-transparent dark:to-stone-950/60 transition-colors duration-500" />
      </div>

      {/* Atmospheric Refraction Auras (Warm Golden Hues) */}
      <div className="absolute top-1/4 left-1/4 w-[650px] h-[550px] bg-gradient-to-tr from-amber-400/20 via-gold-400/25 to-orange-300/15 dark:from-amber-500/15 dark:via-gold-500/20 dark:to-orange-500/10 rounded-full blur-[150px] pointer-events-none -z-10" />
      <div className="absolute bottom-12 right-12 w-[500px] h-[500px] bg-gold-400/25 dark:bg-gold-400/15 rounded-full blur-[130px] pointer-events-none -z-10" />

      {/* Container-Fluid Edge-to-Edge Stage */}
      <div className="w-full px-6 sm:px-10 md:px-14 lg:px-16 xl:px-24 pt-32 pb-16 min-h-screen flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center max-w-[1600px] mx-auto w-full">
          
          {/* Left Column: Haute-Luxury Editorial Typography */}
          <motion.div 
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start z-10"
          >
            {/* Grand Headline with Cormorant Garamond Display Serif */}
            <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl lg:text-[76px] xl:text-[84px] font-bold text-stone-950 dark:text-white tracking-[-0.035em] leading-[1.04] mb-6">
              {isAr ? (
                <>
                  تذوق أرقى <span className="text-gradient-gold font-normal">المذاقات الملكية</span>
                </>
              ) : (
                <>
                  Experience <span className="text-gradient-gold italic font-normal">Fine Dining</span> & Royal Taste
                </>
              )}
            </h1>

            {/* Subtitle in Plus Jakarta Sans */}
            <p className="text-stone-600 dark:text-stone-300 text-base sm:text-lg max-w-xl leading-relaxed mb-10 font-normal">
              {isAr 
                ? "انغمس في عبق الطهي المصري والشرقي الأصيل. من الفطير المشلتت بالسمن البلدي إلى المشويات المشتعلة على الفحم والبيتزا الإيطالية، كل طبق هو دعوة لتجربة ملوكية لا تُنسى."
                : "Immerse in authentic Egyptian & Oriental culinary mastery. From golden clay-oven fteer to charcoal-kissed grills and artisan pizza, every dish is crafted for royalty."}
            </p>

            {/* Action Buttons: Flat Luxury Modern Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <Link 
                href="/menu"
                className="bg-gold-500 hover:bg-gold-400 text-stone-950 font-bold px-8 py-4 rounded-[1.5rem] text-xs uppercase tracking-wider transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <span>{isAr ? "اطلب الآن أونلاين" : "Order Online Now"}</span>
                <ArrowUpRight className="w-4 h-4 rtl:rotate-[-90deg] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>

              <Link 
                href="#popular"
                className="border border-stone-400/80 dark:border-white/30 text-stone-900 dark:text-white hover:bg-stone-950 hover:text-white dark:hover:bg-white dark:hover:text-stone-950 bg-transparent px-8 py-4 rounded-[1.5rem] font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <span>{isAr ? "استكشف الأطباق" : "Explore Menu"}</span>
              </Link>

              <a 
                href="tel:19438"
                className="inline-flex items-center gap-2.5 text-stone-800 dark:text-stone-200 hover:text-gold-600 dark:hover:text-gold-400 text-xs font-bold uppercase tracking-wider px-5 py-4 rounded-[1.5rem] bg-stone-200/80 dark:bg-stone-850 hover:bg-stone-300/80 dark:hover:bg-stone-800 border border-stone-300 dark:border-stone-700 transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-gold-600 dark:text-gold-400" />
                <span>{isAr ? "الخط الساخن: 19438" : "Hotline: 19438"}</span>
              </a>
            </div>

            {/* Social Proof & Trust Badges: Liquid Glass Chips */}
            <div className="pt-6 border-t border-stone-200/80 dark:border-white/15 w-full flex flex-wrap items-center gap-4 sm:gap-6">
              <div className="liquid-glass dark:bg-stone-900/80 rounded-[1.5rem] px-4 py-2.5 flex items-center gap-3 border border-stone-200/80 dark:border-white/15 shadow-sm dark:shadow-xl">
                <div className="flex -space-x-2.5 rtl:space-x-reverse">
                  {["https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=90&h=90&fit=crop",
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=90&h=90&fit=crop",
                    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=90&h=90&fit=crop"].map((avatar, i) => (
                    <img key={i} src={avatar} alt="Guest" className="w-7 h-7 rounded-lg border-2 border-white dark:border-stone-900 object-cover shadow-xs" />
                  ))}
                </div>
                <div className="flex items-center gap-1.5 text-amber-500 text-xs">
                  <Star className="w-3.5 h-3.5 fill-amber-500" />
                  <span className="font-extrabold text-stone-900 dark:text-white">4.9</span>
                  <span className="text-stone-500 dark:text-stone-400 font-medium">({isAr ? "+٢٤٠٠ تقييم" : "2.4k+ reviews"})</span>
                </div>
              </div>

              <div className="liquid-glass dark:bg-stone-900/80 rounded-[1.5rem] px-4 py-2.5 flex items-center gap-2 text-xs font-bold text-stone-800 dark:text-stone-200 border border-stone-200/80 dark:border-white/15 shadow-sm dark:shadow-xl">
                <Clock className="w-4 h-4 text-gold-600 dark:text-gold-400" />
                <span>{isAr ? "توصيل خلال ٣٠-٤٥ دقيقة" : "30-45 Min Express"}</span>
              </div>
              
              <div className="liquid-glass dark:bg-stone-900/80 rounded-[1.5rem] px-4 py-2.5 flex items-center gap-2 text-xs font-bold text-stone-800 dark:text-stone-200 border border-stone-200/80 dark:border-white/15 shadow-sm dark:shadow-xl">
                <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>{isAr ? "١٠٠٪ ذبح حلال طازج" : "100% Halal Certified"}</span>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Centerpiece Platter with 1.5rem Radius Floating Liquid-Glass Panels */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Ambient Refraction Aura */}
            <div className="relative w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] md:w-[480px] md:h-[480px] rounded-full p-4 sm:p-6 bg-gradient-to-tr from-gold-500/25 via-amber-400/20 to-transparent flex items-center justify-center shadow-float">
              
              {/* Ceramic Platter with Golden Rim */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white dark:border-white/40 shadow-2xl bg-stone-950">
                <Image 
                  src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1000&h=1000&fit=crop"
                  alt="Taj Mahal Signature Feast"
                  fill
                  priority
                  className="object-cover scale-105 hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
              </div>

              {/* Floating Liquid Glass Badge 1 (Top Left) - 1.5rem (24px) radius */}
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -left-2 sm:top-4 sm:-left-8 liquid-glass dark:bg-stone-900/90 rounded-[1.5rem] p-4 shadow-xl dark:shadow-2xl flex items-center gap-3.5 z-20 border border-stone-200/80 dark:border-white/20"
              >
                <div className="w-11 h-11 rounded-[1.15rem] bg-red-500/10 dark:bg-red-500/20 text-red-600 dark:text-red-400 flex items-center justify-center font-bold text-xl border border-red-500/20 dark:border-red-500/30">
                  🔥
                </div>
                <div>
                  <p className="text-[10px] font-bold text-stone-500 dark:text-gold-400 uppercase tracking-wider">{isAr ? "مشويات الفحم" : "Charcoal Grills"}</p>
                  <p className="text-xs sm:text-sm font-extrabold text-stone-900 dark:text-white">{isAr ? "مشكل كباب وكفتة ملوكي" : "Royal Mixed Grills"}</p>
                </div>
              </motion.div>

              {/* Floating Liquid Glass Badge 2 (Bottom Right) - 1.5rem (24px) radius */}
              <motion.div 
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -right-2 sm:bottom-4 sm:-right-8 liquid-glass dark:bg-stone-900/90 rounded-[1.5rem] p-4 shadow-xl dark:shadow-2xl flex items-center gap-3.5 z-20 border border-stone-200/80 dark:border-white/20"
              >
                <div className="w-11 h-11 rounded-[1.15rem] bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-300 flex items-center justify-center font-bold text-xl border border-amber-500/20 dark:border-amber-500/30">
                  🥙
                </div>
                <div>
                  <p className="text-[10px] font-bold text-stone-500 dark:text-gold-400 uppercase tracking-wider">{isAr ? "الفطير الأصيل" : "Egyptian Fteer"}</p>
                  <p className="text-xs sm:text-sm font-extrabold text-stone-900 dark:text-white">{isAr ? "مشلتت بالسمن البلدي" : "Fteer Meshaltet"}</p>
                </div>
              </motion.div>

              {/* Floating Liquid Glass Badge 3 (Top Right Accent) */}
              <motion.div 
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="hidden sm:flex absolute -top-2 right-4 liquid-glass dark:bg-stone-900/90 rounded-[1.5rem] px-4 py-2 shadow-xl dark:shadow-2xl items-center gap-2 z-20 border border-stone-200/80 dark:border-white/20"
              >
                <Sparkles className="w-3.5 h-3.5 text-gold-600 dark:text-gold-400" />
                <span className="text-[11px] font-bold text-stone-900 dark:text-white tracking-wider uppercase">
                  {isAr ? "وصفات الشيف الخاصة" : "Chef's Secret Recipe"}
                </span>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
