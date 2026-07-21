import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Settings, Moon, Sun, Bell, PlayCircle, Shield, Smartphone, Globe, HardDrive, ChevronRight } from 'lucide-react';

export default function SettingsPage({ isDarkMode, onBack, toggleTheme }: { isDarkMode: boolean, onBack: () => void, toggleTheme: () => void }) {
  const [autoplay, setAutoplay] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [dataSaver, setDataSaver] = useState(false);
  const [quality, setQuality] = useState('auto');

  const SettingRow = ({ icon, title, description, children }: any) => (
    <div className={`flex items-center justify-between p-4 rounded-2xl mb-3 transition-colors ${isDarkMode ? 'bg-[#1c1c1e] hover:bg-[#27272a]' : 'bg-white border border-gray-100 shadow-sm hover:bg-gray-50'}`}>
      <div className="flex items-center gap-4">
        <div className={`p-2.5 rounded-xl ${isDarkMode ? 'bg-black/50 text-[#10b981]' : 'bg-gray-100 text-[#10b981]'}`}>
          {icon}
        </div>
        <div>
          <h3 className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{title}</h3>
          {description && <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{description}</p>}
        </div>
      </div>
      {children}
    </div>
  );

  const Toggle = ({ checked, onChange }: { checked: boolean, onChange: () => void }) => (
    <button 
      onClick={onChange}
      className={`relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none ${checked ? 'bg-[#10b981]' : (isDarkMode ? 'bg-gray-600' : 'bg-gray-300')}`}
    >
      <motion.div 
        className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow-sm`}
        animate={{ x: checked ? 24 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </button>
  );

  return (
    <div className={`min-h-screen w-full flex flex-col ${isDarkMode ? 'bg-[#111728] text-white' : 'bg-[#f0f2f5] text-gray-900'}`} dir="rtl">
      {/* Header */}
      <div className={`flex items-center justify-center p-4 sticky top-0 z-10 backdrop-blur-md relative ${isDarkMode ? 'bg-[#111728]/80 border-b border-white/10' : 'bg-white/80 border-b border-black/5'}`}>
        {/* Title layer on the left side (rendered second in RTL) */}
        <h1 className="text-lg font-bold">
          تنظیمات
        </h1>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-3xl mx-auto pb-12">
          
          {/* Section: Playback */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mb-8"
          >
            <h2 className={`text-sm font-bold mb-4 px-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>پخش ویدیو</h2>
            
            <SettingRow 
              icon={<PlayCircle className="w-5 h-5" />}
              title="پخش خودکار قسمت بعدی"
              description="شروع خودکار قسمت بعدی پس از پایان"
            >
              <Toggle checked={autoplay} onChange={() => setAutoplay(!autoplay)} />
            </SettingRow>

            <SettingRow 
              icon={<HardDrive className="w-5 h-5" />}
              title="کیفیت پیش‌فرض پخش"
              description="انتخاب کیفیت ویدیو برای شروع پخش"
            >
              <select 
                value={quality}
                onChange={(e) => setQuality(e.target.value)}
                className={`text-sm p-2 rounded-xl outline-none border-none cursor-pointer ${isDarkMode ? 'bg-black/50 text-white' : 'bg-gray-100 text-gray-900'}`}
                dir="rtl"
              >
                <option value="auto">خودکار</option>
                <option value="1080p">1080p (بالاترین)</option>
                <option value="720p">720p (متوسط)</option>
                <option value="480p">480p (پایین)</option>
              </select>
            </SettingRow>

            <SettingRow 
              icon={<Globe className="w-5 h-5" />}
              title="صرفه‌جویی در مصرف داده"
              description="کاهش کیفیت ویدیو هنگام استفاده از اینترنت موبایل"
            >
              <Toggle checked={dataSaver} onChange={() => setDataSaver(!dataSaver)} />
            </SettingRow>
          </motion.div>

          {/* Section: Notifications */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mb-8"
          >
            <h2 className={`text-sm font-bold mb-4 px-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>اعلان‌ها</h2>
            
            <SettingRow 
              icon={<Bell className="w-5 h-5" />}
              title="دریافت اعلان‌ها"
              description="اطلاع از قسمت‌های جدید و اخبار مهم"
            >
              <Toggle checked={notifications} onChange={() => setNotifications(!notifications)} />
            </SettingRow>
          </motion.div>

          {/* Section: Account & Security */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mb-8"
          >
            <h2 className={`text-sm font-bold mb-4 px-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>حساب و امنیت</h2>
            
            <SettingRow 
              icon={<Shield className="w-5 h-5" />}
              title="حریم خصوصی"
              description="مدیریت اطلاعات شخصی و دسترسی‌ها"
            >
              <ChevronRight className={`w-5 h-5 rotate-180 ${isDarkMode ? 'text-gray-600' : 'text-gray-400'}`} />
            </SettingRow>

            <SettingRow 
              icon={<Smartphone className="w-5 h-5" />}
              title="دستگاه‌های متصل"
              description="مشاهده و مدیریت دستگاه‌های فعال"
            >
              <ChevronRight className={`w-5 h-5 rotate-180 ${isDarkMode ? 'text-gray-600' : 'text-gray-400'}`} />
            </SettingRow>
          </motion.div>

          {/* Version Info */}
          <div className="text-center mt-12">
            <p className={`text-xs ${isDarkMode ? 'text-gray-600' : 'text-gray-400'}`}>
              نسخه برنامه: ۱.۰.۰ (بتا)
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
