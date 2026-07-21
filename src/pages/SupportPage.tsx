import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Headset, ChevronDown, Send } from 'lucide-react';

export default function SupportPage({ isDarkMode, onBack, onShowAuth }: { isDarkMode: boolean, onBack: () => void, onShowAuth?: () => void }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isRegistered, setIsRegistered] = useState(() => localStorage.getItem('userRegistered') === 'true');
  const [ticketSubject, setTicketSubject] = useState('مشکل در پروفایل / حساب کاربری');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketSuccess, setTicketSuccess] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const subjectOptions = [
    'مشکل در پروفایل / حساب کاربری',
    'خطا در پخش ویدیو',
    'گزارش محتوا',
    'پیشنهاد / انتقاد',
    'سایر موارد'
  ];

  const faqs = [
    {
      q: 'چگونه می‌توانم اشتراک خود را تمدید کنم؟',
      a: 'شما می‌توانید با مراجعه به بخش حساب کاربری و انتخاب گزینه "ارتقا یا تمدید اشتراک"، از میان پلن‌های موجود یکی را انتخاب کرده و پرداخت را انجام دهید.'
    },
    {
      q: 'آیا امکان دانلود فیلم‌ها برای تماشای آفلاین وجود دارد؟',
      a: 'بله، فقط کافیست از اپلیکیشن اندروید یا آی‌اواس ما استفاده کنید و در صفحه فیلم روی دکمه "دانلود" ضربه بزنید تا به لیست آفلاین شما اضافه شود.'
    },
    {
      q: 'کیفیت پخش ویدیوها چگونه تنظیم می‌شود؟',
      a: 'سیستم به صورت هوشمند و بر اساس سرعت اینترنت شما کیفیت را تنظیم می‌کند، اما می‌توانید در حین پخش روی آیکون تنظیمات کلیک کرده و یک کیفیت ثابت (مثل 1080p یا 720p) را انتخاب کنید.'
    },
    {
      q: 'مشکل عدم پخش ویدیو دارم، چه کار کنم؟',
      a: 'ابتدا از طریق یک تب جدید وضعیت اینترنت خود را چک کنید. اگر اینترنت متصل است، یکبار حافظه کش (Cache) مرورگر یا برنامه را پاک کرده و مجدداً امتحان کنید. در صورت ادامه مشکل با پشتیبانی تماس بگیرید.'
    }
  ];

  const handleSendTicket = () => {
    if (!ticketMessage.trim()) return;

    const defaultTickets = [
      {
        id: 't1',
        title: 'مشکل در دانلود فیلم',
        description: 'سلام، هنگام دانلود با خطای ۴۰۳ مواجه میشم.',
        time: '۲ روز پیش',
        status: 'answered',
        statusLabel: 'پاسخ داده شده',
        iconType: 'download',
        reply: 'سلام، مشکل ۴۰۳ معمولا به دلیل انقضای لینک یا تداخل آی‌پی است. لطفا فیلترشکن خود را خاموش کرده و مجدداً لینک دانلود را دریافت و تست کنید.'
      },
      {
        id: 't2',
        title: 'درخواست فیلم جدید',
        description: 'سلام، امکانش هست بخش جدید این فیلم رو اضافه کنید؟',
        time: '۵ روز پیش',
        status: 'answered',
        statusLabel: 'پاسخ داده شده',
        iconType: 'tv',
        reply: 'سلام وقت بخیر، این فیلم به همراه زیرنویس فارسی چسبیده اختصاصی به بخش آرشیو فیلم‌ها اضافه گردید. تماشای خوبی داشته باشید!'
      },
      {
        id: 't3',
        title: 'مشکل در پخش آنلاین',
        description: 'فیلم‌ها بعضی وقتا لود نمیشن.',
        time: '۱ هفته پیش',
        status: 'pending',
        statusLabel: 'در حال بررسی',
        iconType: 'play',
        reply: 'سلام، پوزش می‌طلبیم. ترافیک زیادی روی سرور پخش آنلاین قرار دارد و تیم فنی ما در حال بهینه‌سازی و ارتقای پهنای باند سرورها می‌باشد.'
      },
      {
        id: 't4',
        title: 'پیشنهاد و انتقاد',
        description: 'سلام، سایتتون خیلی خوبه، فقط اگه بخش ...',
        time: '۲ هفته پیش',
        status: 'closed',
        statusLabel: 'بسته شده',
        iconType: 'message',
        reply: 'با سلام و تشکر از بازخورد ارزشمند شما، پیشنهاد توسعه قابلیت تماشای گروهی ثبت گردید و در برنامه تیم توسعه فرانت‌اند قرار خواهد گرفت.'
      }
    ];

    const savedTickets = localStorage.getItem('user_tickets_list');
    let list = [];
    if (savedTickets) {
      try {
        list = JSON.parse(savedTickets);
      } catch {
        list = defaultTickets;
      }
    } else {
      list = defaultTickets;
    }

    const newId = 't_' + Date.now();
    let type = 'message';
    if (ticketSubject.includes('دانلود')) type = 'download';
    else if (ticketSubject.includes('پخش')) type = 'play';
    else if (ticketSubject.includes('محتوا') || ticketSubject.includes('فیلم') || ticketSubject.includes('درخواست')) type = 'tv';

    const newTicket = {
      id: newId,
      title: ticketSubject || 'تیکت پشتیبانی جدید',
      description: ticketMessage,
      time: 'هم‌اکنون',
      status: 'pending',
      statusLabel: 'در حال بررسی',
      iconType: type,
      reply: 'پیام شما ثبت شده است و کارشناسان ما به زودی آن را بررسی کرده و پاسخ خواهند داد.'
    };

    const updatedList = [newTicket, ...list];
    localStorage.setItem('user_tickets_list', JSON.stringify(updatedList));

    const nextCount = updatedList.length;
    localStorage.setItem('user_tickets_count', nextCount.toString());
    window.dispatchEvent(new Event('ticketsUpdated'));

    setTicketSuccess(true);
    setTicketMessage('');
    setTimeout(() => {
      setTicketSuccess(false);
    }, 5000);
  };

  return (
    <div className={`min-h-screen w-full flex flex-col ${isDarkMode ? 'bg-black text-white' : 'bg-[#f0f2f5] text-gray-900'}`} dir="rtl">
      {/* Header */}
      <div className={`flex items-center justify-center p-4 sticky top-0 z-50 backdrop-blur-md relative ${isDarkMode ? 'bg-black border-b border-white/10' : 'bg-white border-b border-black/5'}`}>
        <h1 className="text-lg font-bold">
          پشتیبانی
        </h1>
      </div>

      <div className="flex-1 overflow-x-hidden overflow-y-auto px-4 md:px-8 pb-12 pt-6">
        <div className="max-w-4xl mx-auto space-y-8">

          {/* Form and FAQs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
             
             {/* FAQs */}
             <div className="space-y-4">
                <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
                  سوالات متداول
                </h2>
                {faqs.map((faq, idx) => (
                  <div key={idx} className={`overflow-hidden rounded-2xl border border-transparent transition-all ${isDarkMode ? 'bg-white/10 text-white' : 'bg-white shadow-xl border border-gray-100'}`}>
                     <button 
                       onClick={() => setOpenFaq(openFaq === idx ? null : idx)} 
                       className="w-full text-right p-4 font-medium flex items-center justify-between"
                     >
                       <span className="text-sm leading-relaxed max-w-[85%]">{faq.q}</span>
                       <ChevronDown className={`w-5 h-5 shrink-0 transition-transform text-[#3399ff] ${openFaq === idx ? 'rotate-180' : ''}`} />
                     </button>
                     <AnimatePresence>
                       {openFaq === idx && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                          >
                            <div className={`px-4 pb-4 pt-1 text-sm leading-loose ${isDarkMode ? 'text-white/75' : 'text-gray-600'}`}>
                              {faq.a}
                            </div>
                          </motion.div>
                       )}
                     </AnimatePresence>
                  </div>
                ))}
             </div>

             {/* Message / Ticket Form */}
             <div className={`p-6 md:p-8 rounded-3xl border border-transparent ${isDarkMode ? 'bg-white/10 text-white' : 'bg-white shadow-xl border border-gray-100'}`}>
               <h2 className="text-xl font-bold mb-2">ارتباط با پشتیبانی</h2>
               <p className={`text-sm mb-6 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>در صورتی که مشکل شما در سوالات متداول نبود، به پشتبانی تیکت بزنید.</p>
               
               {isRegistered ? (
                 <div className="space-y-4">
                   {ticketSuccess ? (
                     <motion.div 
                       initial={{ opacity: 0, scale: 0.95 }}
                       animate={{ opacity: 1, scale: 1 }}
                       className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-bold text-center"
                     >
                       تیکت شما با موفقیت ثبت شد و به زودی پاسخ آن برای شما ارسال خواهد شد.
                     </motion.div>
                   ) : null}

                   <div>
                     <label className={`text-xs ml-2 mb-1 block font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>موضوع</label>
                     <div className="relative">
                       <button 
                         type="button"
                         onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                         className={`w-full py-3 px-4 rounded-xl text-sm outline-none transition-all flex items-center justify-between text-right border border-[#3399ff] ${isDarkMode ? 'bg-white/5 text-white' : 'bg-gray-50 text-gray-900'}`}
                       >
                         <span>{ticketSubject}</span>
                         <ChevronDown className="w-5 h-5 text-[#3399ff] shrink-0 transition-transform duration-200" style={{ transform: isDropdownOpen ? 'rotate-180deg' : 'none' }} />
                       </button>

                       <AnimatePresence>
                         {isDropdownOpen && (
                           <motion.div
                             initial={{ opacity: 0, y: -8 }}
                             animate={{ opacity: 1, y: 0 }}
                             exit={{ opacity: 0, y: -8 }}
                             className={`absolute z-10 w-full mt-1.5 rounded-xl border overflow-hidden ${isDarkMode ? 'bg-[#18181b] border-white/10 text-white shadow-2xl shadow-black' : 'bg-white border-gray-200 text-gray-900 shadow-xl'}`}
                           >
                             <div className="py-1 flex flex-col">
                               {subjectOptions.map((opt) => (
                                 <button
                                   key={opt}
                                   type="button"
                                   onClick={() => {
                                     setTicketSubject(opt);
                                     setIsDropdownOpen(false);
                                   }}
                                   className={`w-full text-right py-2.5 px-4 text-sm transition-colors ${ticketSubject === opt ? 'bg-[#3399ff]/10 text-[#3399ff] font-bold' : isDarkMode ? 'hover:bg-white/5 text-gray-200' : 'hover:bg-gray-100 text-gray-700'}`}
                                 >
                                   {opt}
                                 </button>
                               ))}
                             </div>
                           </motion.div>
                         )}
                       </AnimatePresence>
                     </div>
                   </div>

                   <div>
                     <label className={`text-xs ml-2 mb-1 block font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>توضیحات</label>
                     <textarea 
                       rows={4} 
                       value={ticketMessage}
                       onChange={(e) => setTicketMessage(e.target.value)}
                       placeholder="لطفا توضیحات خود را بنویسید..."
                       className={`w-full py-3 px-4 resize-none rounded-xl text-sm outline-none transition-all border border-[#3399ff] ${isDarkMode ? 'bg-white/5 text-white' : 'bg-gray-50 text-gray-900'} `}
                     ></textarea>
                   </div>

                   <button 
                     onClick={handleSendTicket}
                     disabled={!ticketMessage.trim()}
                     className={`w-full py-3.5 rounded-xl font-bold text-sm transition-colors shadow-lg flex items-center justify-center gap-1.5 mt-2 ${ticketMessage.trim() ? 'bg-[#3399ff] hover:bg-[#1a8cff] text-white shadow-[#3399ff]/20' : 'bg-gray-500/10 text-gray-400 cursor-not-allowed border border-white/5'}`}
                   >
                     <Send className="w-4 h-4 ml-0.5" />
                     ارسال تیکت
                   </button>
                 </div>
               ) : (
                 <div className="flex flex-col items-center justify-center text-center p-6 py-10 rounded-2xl bg-[#030303]/40 border border-white/5">
                   <Headset className="w-12 h-12 text-[#3399ff] mb-4 opacity-70" />
                   <h3 className="font-bold text-lg mb-2">نیاز به عضویت در سایت</h3>
                   <p className={`text-sm mb-6 leading-rose max-w-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                     برای ارسال تیکت و پیگیری مشکلات خود، ابتدا باید در سایت ثبت‌نام کنید یا وارد حساب خود شوید.
                   </p>
                   <button 
                     onClick={onShowAuth}
                     className="w-full bg-[#3399ff] hover:bg-[#1a8cff] text-white py-3.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-[#3399ff]/20 flex items-center justify-center gap-2"
                   >
                     ورود / ثبت‌نام
                   </button>
                 </div>
               )}
             </div>

          </div>

        </div>
      </div>
    </div>
  );
}
