'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { User, MapPin, Heart, Clock, Edit2, Trash2, LogOut, ChevronRight, Phone, Mail } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { formatPrice, formatPriceAr } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('personal');
  
  // Profile user data
  const profileUser = user || {
    displayName: isAr ? 'أحمد كمال' : 'Ahmed Kamal',
    email: 'ahmed.kamal@example.com',
    phoneNumber: '+20 100 234 5678'
  };

  const tabs = [
    { id: 'personal', icon: User, label: isAr ? 'البيانات الشخصية' : 'Personal Info' },
    { id: 'addresses', icon: MapPin, label: isAr ? 'عناويني المحفوظة' : 'Saved Addresses' },
    { id: 'favorites', icon: Heart, label: isAr ? 'الأطباق المفضلة' : 'Favorite Dishes' },
    { id: 'history', icon: Clock, label: isAr ? 'سجل الطلبات' : 'Order History' },
  ];

  const savedAddresses = [
    { id: 1, label: isAr ? 'المنزل' : 'Home', city: isAr ? 'دمياط الجديدة' : 'New Damietta', details: isAr ? 'المنطقة المركزية، عمارة ٤٢، شقة ٥' : 'Central Zone, Bldg 42, Apt 5' },
    { id: 2, label: isAr ? 'الشاليه' : 'Chalet', city: isAr ? 'جمصة' : 'Gamasa', details: isAr ? 'شارع السوق، بجوار البنك' : 'El Soque St., near bank' }
  ];

  const handleLogout = async () => {
    if (logout) {
      await logout();
      toast.success(isAr ? 'تم تسجيل الخروج بنجاح' : 'Logged out successfully');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#0C0C0C] pt-28 sm:pt-32 pb-24 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        
        {/* Profile Card Header */}
        <div className="liquid-glass border border-white/70 dark:border-white/10 rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-8 mb-8 shadow-liquid flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left rtl:sm:text-right">
            <div className="w-20 h-20 rounded-[1.5rem] bg-gradient-to-tr from-amber-500/10 via-gold-500/20 to-transparent border border-gold-500/30 p-2.5 flex items-center justify-center shadow-lg shrink-0">
              <Image 
                src="/logo.png" 
                alt="Taj Mahal Member" 
                width={64} 
                height={64} 
                className="object-contain" 
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-lg bg-gold-500/10 text-gold-600 dark:text-gold-400 text-xs font-black uppercase tracking-wider mb-1">
                ⭐ {isAr ? 'عضو ملكي VIP' : 'ROYAL VIP MEMBER'}
              </div>
              <h1 className="text-2xl sm:text-3xl font-editorial font-bold text-stone-900 dark:text-white">
                {profileUser.displayName || (isAr ? 'أحمد كمال' : 'Ahmed Kamal')}
              </h1>
              <p className="text-xs sm:text-sm text-stone-500 font-medium">
                {profileUser.email || 'customer@tajmahal.com'} • {profileUser.phoneNumber || '+20 100 123 4567'}
              </p>
            </div>
          </div>

          <button 
            onClick={handleLogout}
            className="text-stone-500 hover:text-red-500 px-6 py-3 rounded-[1.5rem] border border-stone-200 dark:border-stone-800 hover:border-red-300 font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>{isAr ? 'تسجيل الخروج' : 'Sign Out'}</span>
          </button>
        </div>

        {/* Layout Grid: Sidebar Tabs + Pane */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Navigation Tabs */}
          <div className="lg:col-span-4 liquid-glass border border-white/70 dark:border-white/10 rounded-[1.5rem] p-3 shadow-liquid space-y-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full px-4 py-3.5 rounded-[1.25rem] flex items-center gap-3 font-bold text-xs uppercase tracking-wider transition-all text-left rtl:text-right ${
                    isActive 
                      ? 'bg-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 shadow-md font-black' 
                      : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span className="flex-grow">{tab.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-50 rtl:rotate-180" />
                </button>
              );
            })}
          </div>

          {/* Active Tab Pane */}
          <div className="lg:col-span-8 liquid-glass border border-white/70 dark:border-white/10 rounded-[1.5rem] p-6 sm:p-8 shadow-liquid min-h-[360px]">
            <AnimatePresence mode="wait">
              {activeTab === 'personal' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
                  <h2 className="text-xl font-editorial font-bold text-stone-900 dark:text-white pb-3 border-b border-stone-100 dark:border-stone-800">
                    {isAr ? 'المعلومات الشخصية' : 'Personal Information'}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-stone-500 block mb-1 uppercase tracking-wider">{isAr ? 'الاسم بالكامل' : 'Full Name'}</label>
                      <input type="text" defaultValue={profileUser.displayName || ''} className="w-full px-4 py-3 rounded-2xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-white font-medium" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-stone-500 block mb-1 uppercase tracking-wider">{isAr ? 'رقم الهاتف' : 'Phone Number'}</label>
                      <input type="text" defaultValue={profileUser.phoneNumber || ''} className="w-full px-4 py-3 rounded-2xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-white font-medium" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-xs font-bold text-stone-500 block mb-1 uppercase tracking-wider">{isAr ? 'البريد الإلكتروني' : 'Email Address'}</label>
                      <input type="email" defaultValue={profileUser.email || ''} className="w-full px-4 py-3 rounded-2xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-white font-medium" />
                    </div>
                  </div>
                  <div className="pt-2 flex justify-end">
                    <button onClick={() => toast.success(isAr ? 'تم حفظ التعديلات' : 'Profile updated!')} className="bg-stone-950 hover:bg-gold-500 hover:text-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 font-black px-8 py-3.5 rounded-[1.5rem] text-xs uppercase tracking-wider transition-all shadow-md">
                      {isAr ? 'حفظ التعديلات' : 'Save Changes'}
                    </button>
                  </div>
                </motion.div>
              )}

              {activeTab === 'addresses' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-stone-100 dark:border-stone-800">
                    <h2 className="text-xl font-editorial font-bold text-stone-900 dark:text-white">
                      {isAr ? 'العناوين المحفوظة' : 'Saved Addresses'}
                    </h2>
                    <button onClick={() => toast.success(isAr ? 'إضافة عنوان جديد' : 'Add address modal')} className="text-gold-600 dark:text-gold-400 hover:underline text-xs font-black uppercase tracking-wider">
                      +{isAr ? 'إضافة عنوان' : 'Add New'}
                    </button>
                  </div>
                  <div className="space-y-3">
                    {savedAddresses.map(addr => (
                      <div key={addr.id} className="p-4 rounded-[1.25rem] bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <MapPin className="w-5 h-5 text-gold-500 shrink-0" />
                          <div>
                            <span className="font-bold text-sm text-stone-900 dark:text-white block">{addr.label} ({addr.city})</span>
                            <span className="text-xs text-stone-500">{addr.details}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="p-2 text-stone-400 hover:text-stone-700 dark:hover:text-white"><Edit2 className="w-4 h-4" /></button>
                          <button className="p-2 text-stone-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'favorites' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                  <h2 className="text-xl font-editorial font-bold text-stone-900 dark:text-white pb-3 border-b border-stone-100 dark:border-stone-800">
                    {isAr ? 'الأطباق المفضلة' : 'Favorite Dishes'}
                  </h2>
                  <p className="text-sm text-stone-500">
                    {isAr ? 'قائمتك المفضلة محفوظة بنجاح ويمكنك طلبها بنقرة واحدة.' : 'Your saved favorites are available for quick 1-click reorder.'}
                  </p>
                  <Link href="/menu" className="inline-flex items-center gap-2 text-gold-600 dark:text-gold-400 font-bold text-xs uppercase tracking-wider pt-2">
                    <span>{isAr ? 'استعراض الأطباق وإضافتها' : 'Explore Dishes to Favorite'}</span>
                    <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                  </Link>
                </motion.div>
              )}

              {activeTab === 'history' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                  <h2 className="text-xl font-editorial font-bold text-stone-900 dark:text-white pb-3 border-b border-stone-100 dark:border-stone-800">
                    {isAr ? 'سجل الطلبات' : 'Order History'}
                  </h2>
                  <p className="text-sm text-stone-500">
                    {isAr ? 'يمكنك تتبع ومراجعة طلباتك السابقة بالكامل من صفحة الطلبات.' : 'Track and review all previous royal feasts directly in the orders section.'}
                  </p>
                  <Link href="/orders" className="inline-flex items-center gap-2 bg-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 px-7 py-3.5 rounded-[1.5rem] font-black text-xs uppercase tracking-wider transition-all mt-2">
                    <span>{isAr ? 'الانتقال لصفحة الطلبات' : 'Go to Orders Page'}</span>
                    <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </div>
  );
}
