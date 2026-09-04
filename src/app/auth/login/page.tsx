'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Mail, Smartphone, ArrowRight, Lock } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const { login, loginWithPhone } = useAuth();
  const router = useRouter();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (login) await login(email, password);
    toast.success(isAr ? 'تم تسجيل الدخول بنجاح!' : 'Logged in successfully!');
    router.push('/profile');
  };

  const handlePhoneLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpSent) {
      setOtpSent(true);
      toast.success(isAr ? 'تم إرسال رمز التحقق إلى هاتفك' : 'Verification code sent to your phone');
    } else {
      if (loginWithPhone) await loginWithPhone(phone);
      toast.success(isAr ? 'تم التحقق وتسجيل الدخول بنجاح!' : 'Logged in successfully via Phone OTP!');
      router.push('/profile');
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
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
            {isAr ? 'تسجيل الدخول' : 'Welcome Back'}
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 font-medium">
            {isAr ? 'ادخل إلى حسابك الملكي لمتابعة طلباتك المفضلة' : 'Sign in to access your royal orders and saved addresses'}
          </p>
        </div>

        {/* Method Switcher Tabs */}
        <div className="flex p-1 bg-stone-100 dark:bg-stone-800 rounded-xl border border-stone-200 dark:border-stone-700">
          <button 
            onClick={() => { setLoginMethod('email'); setOtpSent(false); }}
            className={`flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
              loginMethod === 'email' 
                ? 'bg-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 shadow-md font-black' 
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{isAr ? 'البريد الإلكتروني' : 'Email'}</span>
          </button>
          <button 
            onClick={() => setLoginMethod('phone')}
            className={`flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
              loginMethod === 'phone' 
                ? 'bg-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 shadow-md font-black' 
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>{isAr ? 'رقم الهاتف (OTP)' : 'Phone OTP'}</span>
          </button>
        </div>

        {/* Email Login Form */}
        {loginMethod === 'email' ? (
          <form onSubmit={handleEmailLogin} className="space-y-4 pt-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                {isAr ? 'البريد الإلكتروني' : 'Email Address'}
              </label>
              <input 
                type="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500" 
                placeholder="name@example.com" 
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                  {isAr ? 'كلمة المرور' : 'Password'}
                </label>
                <a href="#" className="text-xs text-gold-600 dark:text-gold-400 font-bold hover:underline">
                  {isAr ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
                </a>
              </div>
              <input 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500" 
                placeholder="••••••••" 
              />
            </div>
            
            <button 
              type="submit" 
              className="w-full py-4 rounded-[1.5rem] bg-[#191919] hover:bg-gold-500 hover:text-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 font-black text-xs uppercase tracking-wider transition-all shadow-xl active:scale-95 mt-4"
            >
              {isAr ? 'تسجيل الدخول' : 'Sign In Now'}
            </button>
          </form>
        ) : (
          /* Phone OTP Login Form */
          <form onSubmit={handlePhoneLogin} className="space-y-4 pt-2">
            {!otpSent ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                    {isAr ? 'رقم الهاتف المصري (+20)' : 'Phone Number (+20)'}
                  </label>
                  <div className="flex gap-2">
                    <div className="bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-2xl px-4 flex items-center justify-center font-bold text-xs text-stone-600 dark:text-stone-300 shrink-0">
                      +20
                    </div>
                    <input 
                      type="tel" 
                      required 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold-500" 
                      placeholder="01012345678" 
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full py-4 rounded-[1.5rem] bg-[#191919] hover:bg-gold-500 hover:text-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 font-black text-xs uppercase tracking-wider transition-all shadow-xl active:scale-95"
                >
                  {isAr ? 'إرسال كود التحقق (OTP)' : 'Send Verification OTP'}
                </button>
              </div>
            ) : (
              <div className="space-y-5 text-center">
                <p className="text-xs text-stone-500 font-medium">
                  {isAr ? 'أدخل الرمز المكون من 6 أرقام المرسل لهاتفك' : 'Enter the 6-digit code sent to your phone'}
                </p>
                <div className="flex justify-center gap-2" dir="ltr">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      id={`otp-${i}`}
                      type="text"
                      value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      className="w-11 h-13 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-[1.25rem] text-center text-lg font-black focus:border-gold-500 transition-all outline-none text-stone-900 dark:text-white"
                      maxLength={1}
                    />
                  ))}
                </div>
                <button 
                  type="submit" 
                  className="w-full py-4 rounded-[1.5rem] bg-[#191919] hover:bg-gold-500 hover:text-stone-950 text-white dark:bg-gold-500 dark:text-stone-950 font-black text-xs uppercase tracking-wider transition-all shadow-xl active:scale-95"
                >
                  {isAr ? 'تأكيد الدخول' : 'Verify & Enter'}
                </button>
                <button 
                  type="button" 
                  onClick={() => setOtpSent(false)} 
                  className="text-xs font-bold text-stone-400 hover:text-stone-700 dark:hover:text-white block w-full"
                >
                  {isAr ? 'تغيير رقم الهاتف' : 'Change Phone Number'}
                </button>
              </div>
            )}
          </form>
        )}

        <div className="pt-4 border-t border-stone-100 dark:border-stone-800 text-center text-xs text-stone-500">
          {isAr ? 'ليس لديك حساب بعد؟ ' : "Don't have an account yet? "}
          <Link href="/auth/register" className="text-gold-600 dark:text-gold-400 font-black uppercase tracking-wider hover:underline ml-1">
            {isAr ? 'إنشاء حساب جديد' : 'Register Here'}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
