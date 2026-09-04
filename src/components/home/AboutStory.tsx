"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, Phone, ArrowRight, Award, CheckCircle2, Quote } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutStory() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const galleryImages = [
    { src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=400&fit=crop", title: isAr ? "مشويات على الفحم" : "Charcoal Grills" },
    { src: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=600&h=400&fit=crop", title: isAr ? "فطير مشلتت بالسمن البلدي" : "Fteer Meshaltet" },
    { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop", title: isAr ? "بيتزا إيطالية طازجة" : "Italian Pizza" },
    { src: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&h=400&fit=crop", title: isAr ? "حلويات شرقية وأم علي" : "Oriental Desserts" },
  ];

  const reviews = [
    {
      name: "Eng. Tarek Mansour",
      nameAr: "م. طارق منصور",
      branch: "New Damietta",
      branchAr: "دمياط الجديدة",
      rating: 5,
      comment: "Best Fteer Meshaltet in all of Damietta! The mixed cheese and honey fteer are unforgettable. Grills are always hot, tender, and juicy.",
      commentAr: "أفضل فطير مشلتت في دمياط بلا منازع! الفطير المشلتت بالسمن البلدي والمشويات طرية وطازجة جداً والخدمة ملكية."
    },
    {
      name: "Dr. Salma Al-Naggar",
      nameAr: "د. سلمى النجار",
      branch: "Gamasa",
      branchAr: "جمصة",
      rating: 5,
      comment: "A true royal dining experience. The staff is polite, delivery via 19438 took only 30 minutes, and the packaging was immaculate.",
      commentAr: "تجربة طعام راقية جداً. التوصيل عن طريق 19438 وصل ساخناً خلال نصف ساعة والأكل طعمه مميز ونظيف جداً."
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#FBF8F2] dark:bg-[#0C0C0C] transition-colors relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-24">

        {/* 1. Fine Dining Chef & Story Showcase */}
        <div className="liquid-glass rounded-[1.5rem] sm:rounded-[2rem] border border-white/70 dark:border-white/10 p-6 sm:p-10 lg:p-14 shadow-liquid">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Story Text */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <span className="text-xs font-bold text-gold-600 dark:text-gold-400 uppercase tracking-wider mb-2">
                {isAr ? "قصتنا وعراقتنا" : "Our Heritage"}
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-editorial font-bold text-stone-900 dark:text-white tracking-tight mb-6">
                {isAr ? "شغف الطهي الفاخر والضيافة المصرية" : "Crafted with Passion, Served with Royalty"}
              </h2>
              <p className="text-stone-600 dark:text-stone-300 text-base leading-relaxed mb-6 font-normal">
                {isAr 
                  ? "يعد مطعم تاج محل وجهة الذواقة الأولى في دمياط الجديدة وجمصة. طهاتنا المحترفون يجمعون بين أسرار التراث المصري العريق في إعداد الفطير المشلتت بالسمن البلدي والمشويات على الفحم مع لمسات الطهي الإيطالي الحديث."
                  : "Taj Mahal Restaurant has established itself as the crown jewel of dining in New Damietta and Gamasa. Our culinary artisans blend time-honored Egyptian heritage with modern fine-dining precision."}
              </p>

              <div className="space-y-3 mb-8 w-full">
                {[
                  isAr ? "فطير مشلتت مصري يدوي بالسمن البلدي الأصيل" : "Hand-stretched Egyptian Fteer with pure butter",
                  isAr ? "مشويات لحوم بلدي طازجة متبلة على الفحم" : "Charcoal-grilled tender kebab, kofta & lamb chops",
                  isAr ? "بيتزا إيطالية بعجينة مخمرة ومكونات طازجة" : "Artisan Italian stone-oven pizzas & crispy crepes",
                  isAr ? "خدمة توصيل سريعة عبر الخط الساخن 19438" : "Fast delivery hotline 19438 with thermal packaging",
                ].map((point, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm font-semibold text-stone-700 dark:text-stone-300">
                    <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link 
                  href="/menu" 
                  className="bg-stone-950 hover:bg-gold-500 hover:text-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 rounded-[1.5rem] px-7 py-3.5 font-bold text-sm uppercase tracking-wider transition-all shadow-md flex items-center gap-2"
                >
                  <span>{isAr ? "اكتشف أطباقنا" : "Explore Dishes"}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Link>
                <a 
                  href="tel:19438" 
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[1.5rem] border border-stone-300 dark:border-stone-700 font-bold text-sm text-stone-800 dark:text-stone-200 hover:border-gold-500 hover:text-gold-600 transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold-500" />
                  <span>19438</span>
                </a>
              </div>
            </div>

            {/* Right Chef Spotlight Frame (matching 06856db5e545a3755fe7186be7369685.jpg chef photo) */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-[32px] overflow-hidden aspect-[4/3] sm:aspect-[16/11] border-2 border-stone-200 dark:border-stone-800 shadow-2xl bg-stone-950">
                <Image
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=900&h=700&fit=crop"
                  alt="Executive Chef"
                  fill
                  className="object-cover object-top hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Chef Quote Card overlay */}
                <div className="absolute bottom-6 left-6 right-6 p-4 sm:p-5 rounded-2xl bg-stone-900/90 backdrop-blur-md border border-white/10 text-white">
                  <Quote className="w-6 h-6 text-gold-400 mb-2 opacity-80" />
                  <p className="text-xs sm:text-sm italic text-stone-200 leading-relaxed mb-3">
                    {isAr 
                      ? "\"كل طبق نخرجه من مطبخنا هو انعكاس لكرم الضيافة المصرية وحبنا لتقديم مذاق لا يُنسى.\"" 
                      : "\"We do not just cook meals; we craft moments of joy and honor Egyptian culinary nobility.\""}
                  </p>
                  <div className="flex items-center justify-between border-t border-white/10 pt-2 text-xs">
                    <span className="font-bold text-gold-400">{isAr ? "كبير طهاة تاج محل" : "Executive Master Chef"}</span>
                    <span className="text-stone-400">{isAr ? "خبرة تفوق ٢٠ عاماً" : "20+ Years Mastery"}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 2. Signature Spotlight Banner */}
        <div className="rounded-[1.5rem] sm:rounded-[2rem] bg-gradient-to-r from-stone-900 via-[#1a1714] to-stone-950 text-white p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden border border-white/10 backdrop-blur-xl">
          
          <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Dish Photo on Left/Top */}
            <div className="lg:col-span-6 relative aspect-[16/10] sm:aspect-[16/9] rounded-[1.5rem] overflow-hidden shadow-2xl border border-white/10">
              <Image 
                src="https://images.unsplash.com/photo-1544025162-d76694265947?w=900&h=600&fit=crop"
                alt="Signature Taj Charcoal Platter"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 bg-gold-500 text-stone-950 text-xs font-bold px-3.5 py-1.5 rounded-[1rem] uppercase tracking-wider shadow-md">
                ⭐ {isAr ? "الطبق الأكثر تميزاً" : "Signature Platter"}
              </div>
            </div>

            {/* Dish Editorial Copy on Right */}
            <div className="lg:col-span-6 lg:pl-6 rtl:lg:pr-6 rtl:lg:pl-0 flex flex-col items-start">
              <span className="text-xs font-bold text-gold-400 uppercase tracking-wider mb-2">
                {isAr ? "سر النكهة الملكية" : "Royal Culinary Recipe"}
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-editorial font-bold text-white tracking-tight mb-4">
                {isAr ? "مشويات على الفحم وفطير بلدي مورق" : "Royal Charcoal Grills & Golden Fteer"}
              </h3>
              <p className="text-stone-300 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                {isAr 
                  ? "ننتقي قطع اللحم الطازجة بعناية فائقة ونتبلها بخلطات الأعشاب الخاصة قبل شوائها على فحم السنديان الطبيعي، لنقدم لك نكهة مدخنة تأسر الحواس مع رغيف العيش البلدي الساخن وسلطات الطحينة الطازجة."
                  : "We handpick prime cuts of local meat, gently marinated with secret mountain herbs, and flame-grilled over natural oak charcoal for an unforgettable smoky tenderness."}
              </p>
              
              <Link
                href="/menu"
                className="bg-gold-500 hover:bg-gold-400 text-stone-950 font-bold px-7 py-3.5 rounded-[1.5rem] text-xs uppercase tracking-wider transition-all shadow-lg active:scale-95 flex items-center gap-2"
              >
                <span>{isAr ? "اطلب الطبق المميز" : "Order Signature Dish"}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>

          </div>
        </div>

        {/* 3. Customer Reviews & Gallery + Map Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Reviews column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold text-gold-600 dark:text-gold-400 uppercase tracking-wider mb-2 block">
                {isAr ? "آراء الضيوف" : "Guest Experiences"}
              </span>
              <h3 className="text-2xl sm:text-3xl font-editorial font-bold text-stone-900 dark:text-white">
                {isAr ? "ماذا يقول عملاؤنا عنا" : "Loved by Thousands"}
              </h3>
            </div>

            {reviews.map((rev, i) => (
              <div 
                key={i} 
                className="p-6 rounded-[1.5rem] liquid-glass border border-white/70 dark:border-white/10 shadow-liquid space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
                    {isAr ? rev.branchAr : rev.branch}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 italic leading-relaxed">
                  "{isAr ? rev.commentAr : rev.comment}"
                </p>
                <p className="text-xs font-bold text-stone-900 dark:text-white">
                  {isAr ? rev.nameAr : rev.name}
                </p>
              </div>
            ))}
          </div>

          {/* Gallery and Map Column */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-bold text-gold-600 dark:text-gold-400 uppercase tracking-wider mb-2 block">
                {isAr ? "معرض الأطباق والفروع" : "Atmosphere & Branches"}
              </span>
              <h3 className="text-2xl sm:text-3xl font-editorial font-bold text-stone-900 dark:text-white">
                {isAr ? "زيارة الفروع ولقطات من مطبخنا" : "From Our Kitchen To You"}
              </h3>
            </div>

            {/* 4 Image Grid */}
            <div className="grid grid-cols-2 gap-4">
              {galleryImages.map((img, idx) => (
                <div key={idx} className="relative aspect-[4/3] rounded-[1.5rem] overflow-hidden shadow-sm group border border-white/40 dark:border-white/10">
                  <Image 
                    src={img.src}
                    alt={img.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-90 flex items-end p-4 text-white">
                    <span className="text-xs font-bold">{img.title}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Map & Branches Strip */}
            <div className="p-4 sm:p-5 rounded-[1.5rem] liquid-glass border border-white/70 dark:border-white/10 shadow-liquid flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-stone-900 dark:text-white">
                    {isAr ? "فرع دمياط الجديدة • المنطقة المركزية" : "New Damietta • The Central Zone"}
                  </h4>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    {isAr ? "فرع جمصة: شارع السوق • التوصيل متاح عبر 19438" : "Gamasa Branch: El Soque St. • Delivery Hotline: 19438"}
                  </p>
                </div>
              </div>

              <a 
                href="https://maps.google.com/?q=Taj+Mahal+Damietta" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-stone-100 dark:bg-stone-800 hover:bg-gold-500 hover:text-stone-950 text-stone-900 dark:text-white font-bold text-xs px-5 py-2.5 rounded-[1.5rem] transition-colors shrink-0"
              >
                {isAr ? "فتح الخريطة" : "Google Maps"}
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
