import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Lock, User, Eye, EyeOff, Github, Chrome } from 'lucide-react';

export default function AuthPage({ isDarkMode, onBack, onLoginSuccess }: { isDarkMode: boolean, onBack: () => void, onLoginSuccess?: () => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');

  const handleLogin = () => {
    if (email.trim()) {
      localStorage.setItem('user_email', email.trim());
    } else {
      localStorage.setItem('user_email', 'mamoth2438@gmail.com');
    }
    
    // Save nickname/fullname if user is signing up
    if (!isLogin && fullName.trim()) {
      localStorage.setItem('user_profile_name', fullName.trim());
    } else if (isLogin) {
      // If logging in, delete or keep previous profile name unless there's none
      const currentName = localStorage.getItem('user_profile_name');
      if (!currentName || currentName === 'کاربر عضو شده' || currentName === 'کاربر مهمان') {
        const fallbackName = email.trim() ? email.trim().split('@')[0] : 'mamoth2438';
        localStorage.setItem('user_profile_name', fallbackName);
      }
    }

    if (onLoginSuccess) {
      onLoginSuccess();
    }
    onBack();
  };

  return (
    <div className={`min-h-screen w-full flex flex-col ${isDarkMode ? 'bg-[#111728] text-white' : 'bg-[#f0f2f5] text-gray-900'}`} dir="rtl">
      {/* Header */}
      <div className={`flex items-center justify-end p-4 sticky top-0 z-10 backdrop-blur-md ${isDarkMode ? 'bg-[#111728]/80 border-b border-white/10' : 'bg-white/80 border-b border-black/5'}`}>
        <h1 className="text-lg font-bold">ورود و عضویت</h1>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className={`w-full max-w-md p-8 rounded-3xl shadow-2xl ${isDarkMode ? 'bg-[#141414] border border-white/5' : 'bg-white border border-gray-100'}`}
        >
          {/* Tabs */}
          <div className={`flex p-1 rounded-xl mb-8 ${isDarkMode ? 'bg-black/50' : 'bg-gray-100'}`}>
            <button 
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${isLogin ? (isDarkMode ? 'bg-[#27272a] text-white shadow-md' : 'bg-white text-gray-900 shadow-sm') : (isDarkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700')}`}
            >
              ورود
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${!isLogin ? (isDarkMode ? 'bg-[#27272a] text-white shadow-md' : 'bg-white text-gray-900 shadow-sm') : (isDarkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700')}`}
            >
              ثبت نام
            </button>
          </div>

          {/* Form */}
          <div className="flex flex-col gap-4">
            {!isLogin && (
              <div className="relative">
                <User className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                <input 
                  type="text" 
                  placeholder="نام و نام خانوادگی" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={`w-full py-3.5 pr-12 pl-4 rounded-xl text-sm outline-none transition-all ${isDarkMode ? 'bg-[#1c1c1e] text-white focus:bg-[#27272a] focus:ring-1 focus:ring-[#10b981]' : 'bg-gray-50 text-gray-900 focus:bg-white focus:ring-1 focus:ring-[#10b981] border border-gray-200 focus:border-transparent'}`}
                />
              </div>
            )}
            
              <div className="relative">
                <Mail className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                <input 
                  type="email" 
                  placeholder="ایمیل" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full py-3.5 pr-12 pl-4 rounded-xl text-sm outline-none transition-all ${isDarkMode ? 'bg-[#1c1c1e] text-white focus:bg-[#27272a] focus:ring-1 focus:ring-[#10b981]' : 'bg-gray-50 text-gray-900 focus:bg-white focus:ring-1 focus:ring-[#10b981] border border-gray-200 focus:border-transparent'}`}
                  dir="ltr"
                />
              </div>

              <div className="relative">
                <Lock className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  placeholder="رمز عبور" 
                  className={`w-full py-3.5 pr-12 pl-12 rounded-xl text-sm outline-none transition-all ${isDarkMode ? 'bg-[#1c1c1e] text-white focus:bg-[#27272a] focus:ring-1 focus:ring-[#10b981]' : 'bg-gray-50 text-gray-900 focus:bg-white focus:ring-1 focus:ring-[#10b981] border border-gray-200 focus:border-transparent'}`}
                  dir="ltr"
                />
                <button 
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute left-4 top-1/2 -translate-y-1/2 p-1 rounded-md transition-colors ${isDarkMode ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {!isLogin && (
                <div className="relative">
                  <Lock className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                  <input 
                    type={showPassword ? 'text' : 'password'} 
                    placeholder="تکرار رمز عبور" 
                    className={`w-full py-3.5 pr-12 pl-12 rounded-xl text-sm outline-none transition-all ${isDarkMode ? 'bg-[#1c1c1e] text-white focus:bg-[#27272a] focus:ring-1 focus:ring-[#10b981]' : 'bg-gray-50 text-gray-900 focus:bg-white focus:ring-1 focus:ring-[#10b981] border border-gray-200 focus:border-transparent'}`}
                    dir="ltr"
                  />
                </div>
              )}

            {isLogin && (
              <div className="flex justify-end">
                <button className={`text-xs font-medium transition-colors ${isDarkMode ? 'text-[#10b981] hover:text-[#059669]' : 'text-[#10b981] hover:text-[#059669]'}`}>
                  رمز عبور خود را فراموش کرده‌اید؟
                </button>
              </div>
            )}

            <button 
              onClick={handleLogin}
              className="w-full bg-[#10b981] hover:bg-[#059669] text-white py-3.5 rounded-xl font-bold text-sm transition-colors shadow-lg shadow-[#10b981]/20 mt-2"
            >
              {isLogin ? 'ورود به حساب' : 'ثبت نام'}
            </button>
          </div>

          {/* Social Login */}
          <div className="mt-8">
            <div className="relative flex items-center justify-center mb-6">
              <div className={`absolute w-full h-px ${isDarkMode ? 'bg-white/10' : 'bg-black/10'}`}></div>
              <span className={`relative px-4 text-xs font-medium ${isDarkMode ? 'bg-[#141414] text-gray-500' : 'bg-white text-gray-400'}`}>
                یا ورود با
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={handleLogin}
                className={`flex items-center justify-center gap-2 py-3 rounded-xl transition-colors ${isDarkMode ? 'bg-[#1c1c1e] hover:bg-[#27272a] text-white' : 'bg-gray-50 hover:bg-gray-100 text-gray-900 border border-gray-200'}`}
              >
                <Chrome className="w-5 h-5 text-red-500" />
                <span className="text-sm font-medium">گوگل</span>
              </button>
              <button 
                onClick={handleLogin}
                className={`flex items-center justify-center gap-2 py-3 rounded-xl transition-colors ${isDarkMode ? 'bg-[#1c1c1e] hover:bg-[#27272a] text-white' : 'bg-gray-50 hover:bg-gray-100 text-gray-900 border border-gray-200'}`}
              >
                <Github className="w-5 h-5" />
                <span className="text-sm font-medium">گیت‌هاب</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
