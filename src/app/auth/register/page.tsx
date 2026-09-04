'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, User, Mail, Phone, Lock } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const { register } = useAuth();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error(isAr ? 'كلمات المرور غير متطابقة' : 'Passwords do not match');
      return;
    }

    if (register) await register(formData.email, formData.password, formData.name);
    toast.success(isAr ? 'تم إنشاء الحساب بنجاح! مرحباً بك في تاج محل.' : 'Account created successfully! Welcome to Taj Mahal.');
    router.push('/profile');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#0C0C0C] flex items-center justify-center section-padding pt-28 pb-16 transition-colors px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="liquid-glass border border-white/70 dark:border-white/10 rounded-[1.5rem] sm:rounded-[2rem] p-8 sm:p-10 w-full max-w-md shadow-liquid space-y-6"
      >
        <div className="text-center space-y-2">
          <div className="w-16 h-16 mx-auto rounded-[1.5rem] bg-gradient-to-tr from-amber-500/10 via-gold-500/20 to-transparent border border-gold-500/30 p-2 flex items-center justify-center mb-3 shadow-md">
            <Image 
              src="/logo.png" 
              alt="Taj Mahal Logo" 
              width={48} 
              height={48} 
              className="object-contain" 
            />
          </div>
          <h1 className="text-2xl sm:text-3xl font-editorial font-bold text-stone-900 dark:text-white tracking-tight">
            {isAr ? 'إنشاء حساب ملكي' : 'Create Royal Account'}
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 font-medium">
            {isAr ? 'انضم إلينا للاستمتاع بعروض حصرية وتوصيل سريع' : 'Join our dining club for exclusive offers and rewards'}
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4 pt-2">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
              {isAr ? 'الاسم بالكامل' : 'Full Name'}
            </label>
            <input 
              type="text" 
              name="name"
              required 
              value={formData.name}
              onChange={handleChange}
              placeholder={isAr ? 'أحمد محمد' : 'John Doe'}
              className="w-full px-4 py-3 rounded-2xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500" 
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
              {isAr ? 'البريد الإلكتروني' : 'Email Address'}
            </label>
            <input 
              type="email" 
              name="email"
              required 
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              className="w-full px-4 py-3 rounded-2xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500" 
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
              {isAr ? 'رقم الهاتف' : 'Phone Number'}
            </label>
            <input 
              type="tel" 
              name="phone"
              required 
              value={formData.phone}
              onChange={handleChange}
              placeholder="010XXXXXXXX"
              className="w-full px-4 py-3 rounded-2xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500" 
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
              {isAr ? 'كلمة المرور' : 'Password'}
            </label>
            <input 
              type="password" 
              name="password"
              required 
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-2xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500" 
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
              {isAr ? 'تأكيد كلمة المرور' : 'Confirm Password'}
            </label>
            <input 
              type="password" 
              name="confirmPassword"
              required 
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-2xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500" 
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-4 rounded-[1.5rem] bg-[#191919] hover:bg-gold-500 hover:text-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 font-black text-xs uppercase tracking-wider transition-all shadow-xl active:scale-95 mt-4"
          >
            {isAr ? 'إنشاء الحساب' : 'Create Account Now'}
          </button>
        </form>

        <div className="pt-4 border-t border-stone-100 dark:border-stone-800 text-center text-xs text-stone-500">
          {isAr ? 'لديك حساب بالفعل؟ ' : 'Already have an account? '}
          <Link href="/auth/login" className="text-gold-600 dark:text-gold-400 font-black uppercase tracking-wider hover:underline ml-1">
            {isAr ? 'تسجيل الدخول' : 'Sign In'}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
