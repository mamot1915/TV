import React from 'react';
import { motion } from 'framer-motion';
import { Download, ShieldCheck, ChevronRight, ArrowRight } from 'lucide-react';

export default function DownloadAppPage({ isDarkMode, onBack }: { isDarkMode: boolean, onBack: () => void }) {
  const platforms = [
    {
      id: 'android',
      name: 'Android (اندروید)',
      subtitle: 'نسخه: 3.12.0 | 42 مگابایت',
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 drop-shadow-[0_2px_8px_rgba(61,220,132,0.4)]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="androidGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a7f3d0" />
              <stop offset="40%" stopColor="#3DDC84" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          <path fill="url(#androidGradient)" d="M16.51 9.44l1.64-2.85a.43.43 0 0 0-.15-.59.43.43 0 0 0-.59.15l-1.66 2.89A8.34 8.34 0 0 0 12 8a8.34 8.34 0 0 0-3.75.94L6.59 6.05a.43.43 0 0 0-.59-.15.43.43 0 0 0-.15.59l1.64 2.85A8.47 8.47 0 0 0 3.5 16h17a8.47 8.47 0 0 0-3.99-6.56zM8 13.5a.5.5 0 1 1 0-1 .5.5 0 0 1 0 1zm8 0a.5.5 0 1 1 0-1 .5.5 0 0 1 0 1z"/>
        </svg>
      ),
    },
    {
      id: 'ios',
      name: 'iOS (آی او اس)',
      subtitle: 'نسخه: 3.12.0 | 52 مگابایت',
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 drop-shadow-[0_2px_8px_rgba(255,255,255,0.15)]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="appleGradientDark" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="60%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
            <linearGradient id="appleGradientLight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="60%" stopColor="#475569" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <path fill={isDarkMode ? "url(#appleGradientDark)" : "url(#appleGradientLight)"} d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.5 1.29-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.82M15.97 4.17c.66-.81 1.11-1.93.99-3.05-1 .04-2.22.67-2.94 1.51-.64.74-1.2 1.88-1.05 2.99 1.11.09 2.26-.51 3-1.45z" />
        </svg>
      ),
    },
    {
      id: 'windows',
      name: 'Windows (ویندوز)',
      subtitle: 'نسخه: 2.5.1 | 95 مگابایت',
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 drop-shadow-[0_2px_8px_rgba(59,130,246,0.4)]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="windowsGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="40%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
          </defs>
          <path d="M3 5.5 L11 4.5 L11 11.5 L3 11.5 Z" fill="url(#windowsGradient)" />
          <path d="M3 12.5 L11 12.5 L11 19.5 L3 18.5 Z" fill="url(#windowsGradient)" />
          <path d="M12 4.4 L21 3 L21 11.5 L12 11.5 Z" fill="url(#windowsGradient)" />
          <path d="M12 12.5 L21 12.5 L21 21 L12 19.6 Z" fill="url(#windowsGradient)" />
        </svg>
      ),
    },
    {
      id: 'macos',
      name: 'macOS (مک او اس)',
      subtitle: 'نسخه: 2.5.1 | 88 مگابایت',
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 drop-shadow-[0_2px_8px_rgba(255,255,255,0.15)]" xmlns="http://www.w3.org/2000/svg">
          <path fill={isDarkMode ? "url(#appleGradientDark)" : "url(#appleGradientLight)"} d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.5 1.29-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.82M15.97 4.17c.66-.81 1.11-1.93.99-3.05-1 .04-2.22.67-2.94 1.51-.64.74-1.2 1.88-1.05 2.99 1.11.09 2.26-.51 3-1.45z" />
        </svg>
      ),
    },
    {
      id: 'tv',
      name: 'Android TV (اندروید تی‌وی)',
      subtitle: 'نسخه: 1.8.0 | 24 مگابایت',
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 drop-shadow-[0_2px_8px_rgba(34,197,94,0.3)]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="tvBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#22c55e" />
            </linearGradient>
            <linearGradient id="tvStandGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
          <rect x="2" y="3" width="20" height="13" rx="2" fill="#0f172a" stroke="url(#tvBorderGrad)" strokeWidth="1.5" />
          <rect x="3.5" y="4.5" width="17" height="10" rx="1" fill="#020617" />
          <path fill="url(#tvBorderGrad)" d="M14.6 11.2l.9-1.5a.25.25 0 0 0-.1-.35.25.25 0 0 0-.35.1l-.9 1.5A4.7 4.7 0 0 0 12 10.5a4.7 4.7 0 0 0-2.15.5l-.9-1.5a.25.25 0 0 0-.35-.1.25.25 0 0 0-.1.35l.9 1.5A4.8 4.8 0 0 0 7.5 15h9a4.8 4.8 0 0 0-1.9-3.8z M9.8 13.5a.25.25 0 1 1 0-.5.25.25 0 0 1 0 .5zm4.4 0a.25.25 0 1 1 0-.5.25.25 0 0 1 0 .5z" />
          <path d="M12 16v1.5M7 19h10" stroke="url(#tvBorderGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      ),
    }
  ];

  return (
    <div className={`min-h-screen w-full flex flex-col ${isDarkMode ? 'bg-[#0a0a0a] text-white' : 'bg-[#f0f2f5] text-gray-900'}`} dir="rtl">
      {/* Header */}
      <div className={`sticky top-0 z-50 flex items-center justify-between px-4 py-3 border-b backdrop-blur-md h-14 relative ${
        isDarkMode 
          ? 'bg-[#0a0a0a]/95 border-white/20' 
          : 'bg-white/95 border-black/10'
      }`}>
        {/* Right back arrow button */}
        <button 
          onClick={onBack}
          className={`w-8 h-8 flex items-center justify-center rounded-full transition-all active:scale-90 ${
            isDarkMode 
              ? 'bg-white/5 hover:bg-white/10 text-white' 
              : 'bg-black/5 hover:bg-black/10 text-zinc-800'
          }`}
          aria-label="بازگشت"
        >
          <ArrowRight className="w-5 h-5" />
        </button>

        {/* Center Title & Icon */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
          <span className={`font-black text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            دانلود اپلیکیشن
          </span>
        </div>

        {/* Left spacing for centering title */}
        <div className="w-8 h-8 pointer-events-none" />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-x-hidden overflow-y-auto pt-6 pb-12 px-4 md:px-8">
        <div className="max-w-md mx-auto space-y-5">
          
          {/* Platforms List */}
          {platforms.map((platform, index) => (
            <motion.div 
              key={platform.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className={`p-6 rounded-3xl border ${isDarkMode ? 'bg-white/5 border-white/15 text-white' : 'bg-white border-gray-100 shadow-xl text-gray-900'}`}
            >
              {/* Header Info */}
              <div className="flex gap-4 items-center mb-4">
                <div className={`p-3 rounded-2xl shrink-0 ${isDarkMode ? 'bg-white/5' : 'bg-gray-100'}`}>
                  {platform.icon}
                </div>
                <div>
                  <h3 className={`text-lg font-black leading-none mb-1.5 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {platform.name}
                  </h3>
                  <p className={`text-xs ${isDarkMode ? 'text-white/50' : 'text-gray-500'} font-medium`}>{platform.subtitle}</p>
                </div>
              </div>

              {/* Download Button */}
              <button className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#f1b85e] to-[#d38b28] hover:from-[#f5c373] hover:to-[#df9938] text-black font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10 hover:opacity-95 active:scale-[0.99] transition-all">
                <Download className="w-4 h-4 text-black stroke-[3px]" />
                <span>دانلود</span>
              </button>
            </motion.div>
          ))}

        </div>
      </div>
    </div>
  );
}
