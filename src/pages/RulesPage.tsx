import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, AlertCircle, FileText, Lock, UserCheck } from 'lucide-react';

export default function RulesPage({ isDarkMode, onBack }: { isDarkMode: boolean, onBack: () => void }) {
  const rules = [
    {
      icon: <UserCheck className="w-5 h-5 text-[#10b981]" />,
      title: 'حساب کاربری',
      content: 'هر کاربر تنها مجاز به داشتن یک حساب کاربری است. استفاده از اطلاعات جعلی برای ثبت نام ممنوع بوده و در صورت مشاهده، حساب کاربری مسدود خواهد شد. مسئولیت حفظ امنیت رمز عبور بر عهده کاربر است.'
    },
    {
      icon: <Lock className="w-5 h-5 text-[#10b981]" />,
      title: 'حریم خصوصی',
      content: 'اطلاعات شخصی شما نزد ما محفوظ است و تحت هیچ شرایطی در اختیار شخص ثالث قرار نخواهد گرفت. ما از کوکی‌ها تنها برای بهبود تجربه کاربری شما استفاده می‌کنیم.'
    },
    {
      icon: <FileText className="w-5 h-5 text-[#10b981]" />,
      title: 'محتوا و کپی‌رایت',
      content: 'تمامی حقوق مادی و معنوی محتوای ارائه شده در این پلتفرم متعلق به صاحبان اثر می‌باشد. هرگونه دانلود غیرمجاز، بازنشر یا استفاده تجاری از محتوا پیگرد قانونی دارد.'
    },
    {
      icon: <AlertCircle className="w-5 h-5 text-[#10b981]" />,
      title: 'نظرات و تعاملات',
      content: 'ارسال نظرات حاوی توهین، افترا، کلمات رکیک، تبلیغات و اسپم ممنوع است. نظرات پیش از انتشار بررسی شده و در صورت مغایرت با قوانین، حذف خواهند شد.'
    }
  ];

  return (
    <div className={`min-h-screen w-full flex flex-col ${isDarkMode ? 'bg-[#0a0a0a] text-white' : 'bg-[#f0f2f5] text-gray-900'}`} dir="rtl">
      {/* Header */}
      <div className={`flex items-center justify-center p-4 sticky top-0 z-10 backdrop-blur-md relative ${isDarkMode ? 'bg-[#0a0a0a] border-b border-white/10' : 'bg-white/80 border-b border-black/5'}`}>
        <h1 className="text-lg font-bold">
          قوانین و مقررات
        </h1>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-6">
          
          {/* Welcome Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className={`p-6 md:p-8 rounded-3xl border border-transparent shadow-xl ${isDarkMode ? 'bg-white/10 text-white' : 'bg-white text-gray-900'}`}
          >
            <h2 className={`text-xl font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              به پلتفرم ما خوش آمدید
            </h2>
            <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-white/75' : 'text-gray-600'}`}>
              استفاده از خدمات این پلتفرم به منزله پذیرش تمامی قوانین و مقررات زیر می‌باشد. لطفاً پیش از استفاده از خدمات، این قوانین را به دقت مطالعه فرمایید. ما حق بروزرسانی و تغییر این قوانین را در هر زمان برای خود محفوظ می‌داریم.
            </p>
          </motion.div>

          {/* Rules Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rules.map((rule, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`p-6 rounded-3xl flex gap-4 items-start border border-transparent shadow-xl ${isDarkMode ? 'bg-white/10 text-white' : 'bg-white text-gray-900'}`}
              >
                <div className={`p-2.5 rounded-2xl shrink-0 ${isDarkMode ? 'bg-white/5' : 'bg-gray-100'}`}>
                  {rule.icon}
                </div>
                <div>
                  <h3 className={`text-base font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {rule.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-white/70' : 'text-gray-600'}`}>
                    {rule.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Footer Last Update Info */}
          <div className="flex items-center justify-center gap-1.5 pt-6 pb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
            <p className={`text-xs font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              آخرین بروزرسانی: اسفند ۱۴۰۴
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
