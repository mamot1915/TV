import React, { useState, useEffect, useRef } from 'react';
import { User, Calendar, Check, AlertCircle, Award, Star, History, Undo2, Lock, Pencil, Headset, ShieldCheck, Download, Tv, Sparkles, Play, Volume2, VolumeX, Ticket, MessageSquare, ArrowRight, ChevronLeft, ChevronRight, ChevronDown, Plus, Headphones } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserMedal } from './UserMedal';
import { getStoredMedalStats, evaluateMedalTier, BRONZE_LIMITS, SILVER_LIMITS, GOLD_LIMITS, getUserMedalTier, MedalTier } from '../utils/medal';

const AVATARS = [
  { id: 'lion', emoji: '🦁', name: 'شیر طلایی', price: 0, color: 'from-orange-400 to-yellow-500 text-white' },
  { id: 'eagle', emoji: '🦅', name: 'عقاب قهرمان', price: 15, color: 'from-amber-400 to-amber-600 text-white' },
  { id: 'ninja', emoji: '🥷', name: 'نینجای سایه', price: 30, color: 'from-slate-700 to-slate-900 text-white' },
  { id: 'wolf', emoji: '🐺', name: 'گرگ شب', price: 50, color: 'from-indigo-600 to-blue-900 text-white' },
  { id: 'dragon', emoji: '🐲', name: 'اژدهای آتشین', price: 80, color: 'from-red-600 to-rose-700 text-white' },
  { id: 'astronaut', emoji: '🧑‍🚀', name: 'فضانورد برتر', price: 120, color: 'from-cyan-500 to-blue-600 text-white' }
];

export const STICKERS = [
  { id: 'st_popcorn', emoji: '🍿', name: 'پاپ‌کورن', price: 20, url: 'https://cdn-icons-png.flaticon.com/512/3418/3418886.png' },
  { id: 'st_clapper', emoji: '🎬', name: 'کلاکت سینما', price: 30, url: 'https://cdn-icons-png.flaticon.com/512/4221/4221419.png' },
  { id: 'st_ticket', emoji: '🎟️', name: 'بلیط سه بعدی', price: 40, url: 'https://cdn-icons-png.flaticon.com/512/11551/11551322.png' },
  { id: 'st_oscar', emoji: '🏆', name: 'مجسمه اسکار', price: 60, url: 'https://cdn-icons-png.flaticon.com/512/3112/3112946.png' },
  { id: 'st_glasses', emoji: '🕶️', name: 'عینک سه بعدی', price: 25, url: 'https://cdn-icons-png.flaticon.com/512/3163/3163478.png' },
  { id: 'st_fire', emoji: '🔥', name: 'آتشین داغ', price: 15, url: 'https://cdn-icons-png.flaticon.com/512/7872/7872179.png' }
];

export const filterUsernameInput = (value: string) => {
  const regex = /[^\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFFa-zA-Z0-9\s\u200C]/g;
  return value.replace(regex, '');
};

export const toPersianNumber = (num: number | string): string => {
  const farsiDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return num
    .toString()
    .replace(/[0-9]/g, (w) => farsiDigits[parseInt(w, 10)]);
};

export const getProgressText = (val: number, bronze: number, silver: number, gold: number): string => {
  let target = bronze;
  if (val >= silver) {
    target = gold;
  } else if (val >= bronze) {
    target = silver;
  }
  const displayVal = Math.min(val, target);
  return `${displayVal} از ${target}`;
};

export const getMedalBarColor = (val: number, silver: number, gold: number): string => {
  if (val >= gold) return 'bg-[#ffb800]';
  if (val >= silver) return 'bg-[#94a3b8]';
  return 'bg-[#a16207]';
};

export function ProfilePage({ 
  isDarkMode, 
  setIsDarkMode, 
  favoritesCount = 0, 
  watchedCount = 0,
  isLoggedIn = false,
  setIsLoggedIn,
  onLoginClick,
  onSupportClick,
  onRulesClick,
  onDownloadAppClick,
  onWatchedClick
}: { 
  isDarkMode: boolean, 
  setIsDarkMode: (val: boolean) => void, 
  favoritesCount: number, 
  watchedCount: number,
  isLoggedIn?: boolean,
  setIsLoggedIn?: (val: boolean) => void,
  onLoginClick?: () => void,
  onSupportClick?: () => void,
  onRulesClick?: () => void,
  onDownloadAppClick?: () => void,
  onWatchedClick?: () => void
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const [activeStreak, setActiveStreak] = useState<number>(() => {
    const saved = localStorage.getItem('user_active_streak');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [bestStreak, setBestStreak] = useState<number>(() => {
    const saved = localStorage.getItem('user_best_streak');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [rewardMsg, setRewardMsg] = useState<string | null>(null);

  // Dynamic Real-time counters
  const [ticketCount, setTicketCount] = useState<number>(() => {
    const saved = localStorage.getItem('user_tickets_count');
    if (saved) return parseInt(saved, 10);
    const listSaved = localStorage.getItem('user_tickets_list');
    if (listSaved) {
      try {
        return JSON.parse(listSaved).length;
      } catch {}
    }
    return 15;
  });

  // Support Tickets States
  const [showTicketsModal, setShowTicketsModal] = useState(false);
  const [expandedTicketId, setExpandedTicketId] = useState<string | null>(null);
  const [isCreateTicketOpen, setIsCreateTicketOpen] = useState(false);
  const [newTicketTitle, setNewTicketTitle] = useState('');
  const [newTicketDesc, setNewTicketDesc] = useState('');
  const [newTicketType, setNewTicketType] = useState('message');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState(false);
  const [activeChatTicketId, setActiveChatTicketId] = useState<string | null>(null);
  const [chatInputText, setChatInputText] = useState('');

  const [invitedCount, setInvitedCount] = useState<number>(() => {
    const saved = localStorage.getItem('user_invited_count');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [introducedCount, setIntroducedCount] = useState<number>(() => {
    const saved = localStorage.getItem('user_introduced_count');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [likesReceived, setLikesReceived] = useState<number>(() => {
    const saved = localStorage.getItem('user_likes_received');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [ratingsCount, setRatingsCount] = useState<number>(() => {
    const saved = localStorage.getItem('user_ratings_count');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [notificationsList, setNotificationsList] = useState<any[]>(() => {
    const saved = localStorage.getItem('user_notifications_list_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {}
    }
    return [
      {
        id: 'n1',
        title: 'خوش‌آمدگویی به انیمیشن سنترال',
        text: 'به رسانه بزرگ انیمیشن سنترال خوش آمدید. سکه ثبت‌نام اولیه به موجودی شما اضافه شد! ماموریت‌های روزانه را انجام دهید تا سکه بیشتری دریافت کنید.',
        date: 'امروز',
        isRead: false,
        type: 'welcome'
      },
      {
        id: 'n2',
        title: 'تکمیل کیفیت انیمیشن‌های برتر',
        text: 'انیمیشن‌های ۲۵۰ فیلم برتر با دوبله فارسی دو زبانه و کیفیت ۴کی آماده تماشا هستند.',
        date: '۱ روز پیش',
        isRead: false,
        type: 'update'
      },
      {
        id: 'n3',
        title: 'آپدیت نسخه جدید EliasTV',
        text: 'اپلیکیشن اندروید و اندروید تی‌وی به نسخه ۳.۱۲.۰ ارتقا یافت. برای تجربه روان‌تر حتما وب‌سایت یا لینک دانلود را بررسی کنید.',
        date: '۳ روز پیش',
        isRead: false,
        type: 'app'
      },
    ];
  });

  const [notificationsCount, setNotificationsCount] = useState<number>(() => {
    const savedList = localStorage.getItem('user_notifications_list_v2');
    if (savedList) {
      try {
        return JSON.parse(savedList).filter((n: any) => !n.isRead).length;
      } catch {}
    }
    return 3;
  });
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);

  // Sync notifications to localStorage & update count
  useEffect(() => {
    localStorage.setItem('user_notifications_list_v2', JSON.stringify(notificationsList));
    setNotificationsCount(notificationsList.filter(n => !n.isRead).length);
  }, [notificationsList]);

  // Mark all as read when opening notifications view
  useEffect(() => {
    if (showNotificationsModal) {
      setNotificationsList(prev => prev.map(n => ({ ...n, isRead: true })));
    }
  }, [showNotificationsModal]);

  useEffect(() => {
    if (activeChatTicketId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeChatTicketId]);

  const defaultTickets = [
    {
      id: 't1',
      title: 'مشکل در دانلود فیلم',
      description: 'سلام، هنگام دانلود با خطای ۴۰۳ مواجه میشم.',
      time: '۲ روز پیش',
      status: 'answered',
      statusLabel: 'پاسخ داده شده',
      iconType: 'download',
      reply: 'سلام، مشکل ۴۰۳ معمولا به دلیل انقضای لینک یا تداخل آی‌پی است. لطفا فیلترشکن خود را خاموش کرده و مجدداً لینک دانلود را دریافت و تست کنید.',
      messages: [
        { id: 'm1', sender: 'user', name: 'شما', time: '۲ روز پیش - ۱۴:۳۲', text: 'سلام، هنگام دانلود هر فیلمی با خطای ۴۵۳ مواجه میشم. لطفا راهنمایی کنید. ممنون' },
        { id: 'm2', sender: 'admin', name: 'پشتیبانی', time: '۲ روز پیش - ۱۶:۴۵', text: `سلام و وقت بخیر،
لطفا موارد زیر رو بررسی کنید:
• اتصال اینترنت خود را چک کنید.
• در صورت استفاده از VPN آن را خاموش کنید.
• کش مرورگر یا اپلییکیشن را پاک کنید و دوباره امتحان کنید.

در صورت ادامه مشکل، لطفا اطلاعات بیشتری ارسال کنید.
ممنون از صبر و شکیبایی شما.` },
        { id: 'm3', sender: 'user', name: 'شما', time: '۱ روز پیش - ۱۰:۲۰', text: 'سلام، VPN خاموش بود و کش رو هم پاک کردم. مشکل حل شد، ممنون از راهنماییتون.' }
      ]
    },
    {
      id: 't2',
      title: 'درخواست فیلم جدید',
      description: 'سلام، امکانش هست بخش جدید این فیلم رو اضافه کنید؟',
      time: '۵ روز پیش',
      status: 'answered',
      statusLabel: 'پاسخ داده شده',
      iconType: 'tv',
      reply: 'سلام وقت بخیر، این فیلم به همراه زیرنویس فارسی چسبیده اختصاصی به بخش آرشیو فیلم‌ها اضافه گردید. تماشای خوبی داشته باشید!',
      messages: [
        { id: 'm1', sender: 'user', name: 'شما', time: '۵ روز پیش - ۱۱:۱۰', text: 'سلام، امکانش هست بخش جدید این فیلم رو اضافه کنید؟' },
        { id: 'm2', sender: 'admin', name: 'پشتیبانی', time: '۵ روز پیش - ۱۴:۲۵', text: 'سلام وقت بخیر، این فیلم به همراه زیرنویس فارسی چسبیده اختصاصی به بخش آرشیو فیلم‌ها اضافه گردید. تماشای خوبی داشته باشید!' }
      ]
    },
    {
      id: 't3',
      title: 'مشکل در پخش آنلاین',
      description: 'فیلم‌ها بعضی وقتا لود نمیشن.',
      time: '۱ هفته پیش',
      status: 'pending',
      statusLabel: 'در حال بررسی',
      iconType: 'play',
      reply: 'سلام، پوزش می‌طلبیم. ترافیک زیادی روی سرور پخش آنلاین قرار دارد و تیم فنی ما در حال بهینه‌سازی و ارتقای پهنای باند سرورها می‌باشد.',
      messages: [
        { id: 'm1', sender: 'user', name: 'شما', time: '۱ هفته پیش - ۱۸:۳۰', text: 'فیلم‌ها بعضی وقتا لود نمیشن.' },
        { id: 'm2', sender: 'admin', name: 'پشتیبانی', time: '۱ هفته پیش - ۱۹:۱۵', text: 'سلام، پوزش می‌طلبیم. ترافیک زیادی روی سرور پخش آنلاین قرار دارد و تیم فنی ما در حال بهینه‌سازی و ارتقای پهنای باند سرورها می‌باشد.' }
      ]
    },
    {
      id: 't4',
      title: 'پیشنهاد و انتقاد',
      description: 'سلام، سایتتون خیلی خوبه، فقط اگه بخش ...',
      time: '۲ هفته پیش',
      status: 'closed',
      statusLabel: 'بسته شده',
      iconType: 'message',
      reply: 'با سلام و تشکر از بازخورد ارزشمند شما، پیشنهاد توسعه قابلیت تماشای گروهی ثبت گردید و در برنامه تیم توسعه فرانت‌اند قرار خواهد گرفت.',
      messages: [
        { id: 'm1', sender: 'user', name: 'شما', time: '۲ هفته پیش - ۰۹:۱۵', text: 'سلام، سایتتون خیلی خوبه، فقط اگه بخش پخش گروهی رو هم اضافه کنید عالی میشه...' },
        { id: 'm2', sender: 'admin', name: 'پشتیبانی', time: '۲ هفته پیش - ۱۱:۴۰', text: 'با سلام و تشکر از بازخورد ارزشمند شما، پیشنهاد توسعه قابلیت تماشای گروهی ثبت گردید و در برنامه تیم توسعه فرانت‌اند قرار خواهد گرفت.' }
      ]
    },
    {
      id: 't5',
      title: 'ارتقای اشتراک ویژه VIP',
      description: 'سلام، تراکنش من موفقیت‌آمیز بود ولی اکانتم شارژ نشده.',
      time: '۳ روز پیش',
      status: 'answered',
      statusLabel: 'پاسخ داده شده',
      iconType: 'message',
      reply: 'سلام و احترام، اکانت شما بررسی شد و فعال‌سازی دستی با موفقیت انجام گرفت. پوزش بابت تاخیر سیستم بانکی.',
      messages: [
        { id: 'm1', sender: 'user', name: 'شما', time: '۳ روز پیش - ۱۰:۰۰', text: 'سلام، تراکنش من موفقیت‌آمیز بود ولی اکانتم شارژ نشده.' },
        { id: 'm2', sender: 'admin', name: 'پشتیبانی', time: '۳ روز پیش - ۱۰:۳۰', text: 'سلام و احترام، اکانت شما بررسی شد و فعال‌سازی دستی با موفقیت انجام گرفت. پوزش بابت تاخیر سیستم بانکی.' }
      ]
    },
    {
      id: 't6',
      title: 'کیفیت 4K فیلم‌ها',
      description: 'درخواست قرار دادن کیفیت ۴کی برای فیلم‌های جدید دارم.',
      time: '۴ روز پیش',
      status: 'answered',
      statusLabel: 'پاسخ داده شده',
      iconType: 'download',
      reply: 'سلام وقت بخیر، کیفیت ۴کی برای آثار پربازدید و جدید به صورت تدریجی اضافه خواهد شد.',
      messages: [
        { id: 'm1', sender: 'user', name: 'شما', time: '۴ روز پیش - ۱۶:۰۰', text: 'درخواست قرار دادن کیفیت ۴کی برای فیلم‌های جدید دارم.' },
        { id: 'm2', sender: 'admin', name: 'پشتیبانی', time: '۴ روز پیش - ۱۷:۱۵', text: 'سلام وقت بخیر، کیفیت ۴کی برای آثار پربازدید و جدید به صورت تدریجی اضافه خواهد شد.' }
      ]
    },
    {
      id: 't7',
      title: 'مشکل زیرنویس هماهنگ',
      description: 'زیرنویس سریال مینی فیگور با صدا هماهنگ نیست.',
      time: '۶ روز پیش',
      status: 'pending',
      statusLabel: 'در حال بررسی',
      iconType: 'tv',
      reply: 'سلام، گزارش شما برای بخش ترجمه و فیلم‌ها ارسال گردید. به زودی زیرنویس هماهنگ آپلود می‌شود.',
      messages: [
        { id: 'm1', sender: 'user', name: 'شما', time: '۶ روز پیش - ۲۲:۰۰', text: 'زیرنویس سریال مینی فیگور با صدا هماهنگ نیست.' },
        { id: 'm2', sender: 'admin', name: 'پشتیبانی', time: '۶ روز پیش - ۲۳:۰۰', text: 'سلام، گزارش شما برای بخش ترجمه و فیلم‌ها ارسال گردید. به زودی زیرنویس هماهنگ آپلود می‌شود.' }
      ]
    },
    {
      id: 't8',
      title: 'قطع و وصل شدن صدا',
      description: 'در پخش آنلاین بعضی فیلم ها صدا قطع میشه.',
      time: '۱ هفته پیش',
      status: 'closed',
      statusLabel: 'بسته شده',
      iconType: 'play',
      reply: 'سلام دوست عزیز، لطفا پلیر خود را بروزرسانی کرده یا از مرورگر کروم استفاده کنید. مشکل برطرف خواهد شد.',
      messages: [
        { id: 'm1', sender: 'user', name: 'شما', time: '۱ هفته پیش - ۱۲:۰۰', text: 'در پخش آنلاین بعضی فیلم ها صدا قطع میشه.' },
        { id: 'm2', sender: 'admin', name: 'پشتیبانی', time: '۱ هفته پیش - ۱۵:۰۰', text: 'سلام دوست عزیز، لطفا پلیر خود را بروزرسانی کرده یا از مرورگر کروم استفاده کنید. مشکل برطرف خواهد شد.' }
      ]
    },
    {
      id: 't9',
      title: 'مشکل ورود به حساب کاربری',
      description: 'کد تایید ورود پیامک نمیشه برام.',
      time: '۱ هفته پیش',
      status: 'answered',
      statusLabel: 'پاسخ داده شده',
      iconType: 'message',
      reply: 'سلام، سامانه پیامکی موقتا دچار اختلال شده بود. لطفا مجددا تلاش فرمایید.',
      messages: [
        { id: 'm1', sender: 'user', name: 'شما', time: '۱ هفته پیش - ۰۹:۰۰', text: 'کد تایید ورود پیامک نمیشه برام.' },
        { id: 'm2', sender: 'admin', name: 'پشتیبانی', time: '۱ هفته پیش - ۱۰:۰۰', text: 'سلام، سامانه پیامکی موقتا دچار اختلال شده بود. لطفا مجددا تلاش فرمایید.' }
      ]
    },
    {
      id: 't10',
      title: 'اضافه کردن دوبله فارسی',
      description: 'لطفا دوبله دوزبانه فیلم گلادیاتور ۲ را اضافه کنید.',
      time: '۲ هفته پیش',
      status: 'answered',
      statusLabel: 'پاسخ داده شده',
      iconType: 'tv',
      reply: 'سلام، فایل صوتی دوبله گلادیاتور ۲ بر روی سایت و اپلیکیشن بارگذاری شد.',
      messages: [
        { id: 'm1', sender: 'user', name: 'شما', time: '۲ هفته پیش - ۱۴:۰۰', text: 'لطفا دوبله دوزبانه فیلم گلادیاتور ۲ را اضافه کنید.' },
        { id: 'm2', sender: 'admin', name: 'پشتیبانی', time: '۲ هفته پیش - ۱۷:۰۰', text: 'سلام، فایل صوتی دوبله گلادیاتور ۲ بر روی سایت و اپلیکیشن بارگذاری شد.' }
      ]
    },
    {
      id: 't11',
      title: 'اپلیکیشن تلویزیون هوشمند Android TV',
      description: 'نسخه مخصوص اندروید تی وی در دست ساخته؟',
      time: '۲ هفته پیش',
      status: 'pending',
      statusLabel: 'در حال بررسی',
      iconType: 'play',
      reply: 'با سلام، بله نسخه اختصاصی Android TV در مرحله تست نهایی قرار دارد و بزودی منتشر خواهد شد.',
      messages: [
        { id: 'm1', sender: 'user', name: 'شما', time: '۲ هفته پیش - ۱۱:۰۰', text: 'نسخه مخصوص اندروید تی وی در دست ساخته؟' },
        { id: 'm2', sender: 'admin', name: 'پشتیبانی', time: '۲ هفته پیش - ۱۳:۰۰', text: 'با سلام، بله نسخه اختصاصی Android TV در مرحله تست نهایی قرار دارد و بزودی منتشر خواهد شد.' }
      ]
    },
    {
      id: 't12',
      title: 'کندی دانلود در ساعات شلوغی',
      description: 'سرعت سرورها ساعت ۱۲ شب به بعد خیلی پایین میاد.',
      time: '۳ هفته پیش',
      status: 'closed',
      statusLabel: 'بسته شده',
      iconType: 'download',
      reply: 'سلام، سرورهای کمکی اضافه شدند و پهنای باند کلی شبکه دانلود تا دو برابر ارتقا یافت تا مشکل کاملا مرتفع شود.',
      messages: [
        { id: 'm1', sender: 'user', name: 'شما', time: '۳ هفته پیش - ۰۱:۰۰', text: 'سرعت سرورها ساعت ۱۲ شب به بعد خیلی پایین میاد.' },
        { id: 'm2', sender: 'admin', name: 'پشتیبانی', time: '۳ هفته پیش - ۰۹:۰۰', text: 'سلام، سرورهای کمکی اضافه شدند و پهنای باند کلی شبکه دانلود تا دو برابر ارتقا یافت تا مشکل کاملا مرتفع شود.' }
      ]
    },
    {
      id: 't13',
      title: 'درخواست نقد و بررسی فیلم',
      description: 'بخش بررسی و بحث درباره فیلم‌ها رو اضافه کنید.',
      time: '۳ هفته پیش',
      status: 'answered',
      statusLabel: 'پاسخ داده شده',
      iconType: 'message',
      reply: 'سلام، این قابلیت در دستور کار تیم فنی فرانت‌اند قرار دارد و در بروزرسانی‌های بعدی فعال خواهد شد.',
      messages: [
        { id: 'm1', sender: 'user', name: 'شما', time: '۳ هفته پیش - ۱۵:۰۰', text: 'بخش بررسی و بحث درباره فیلم‌ها رو اضافه کنید.' },
        { id: 'm2', sender: 'admin', name: 'پشتیبانی', time: '۳ هفته پیش - ۱۷:۰۰', text: 'سلام، این قابلیت در دستور کار تیم فنی فرانت‌اند قرار دارد و در بروزرسانی‌های بعدی فعال خواهد شد.' }
      ]
    },
    {
      id: 't14',
      title: 'گزارش خرابی لینک قسمت ۵ سریال سگ‌های ولگرد',
      description: 'لینک دانلود کیفیت ۱۰۸۰ قسمت ۵ سریال سگ‌ها خراب است.',
      time: '۴ هفته پیش',
      status: 'answered',
      statusLabel: 'پاسخ داده شده',
      iconType: 'download',
      reply: 'سلام وقت بخیر، لینک دانلود این قسمت مجددا بازسازی و اصلاح گردید. پوزش بابت اختلال ایجاد شده.',
      messages: [
        { id: 'm1', sender: 'user', name: 'شما', time: '۴ هفته پیش - ۱۸:۰۰', text: 'لینک دانلود کیفیت ۱۰۸۰ قسمت ۵ سریال سگ‌ها خراب است.' },
        { id: 'm2', sender: 'admin', name: 'پشتیبانی', time: '۴ هفته پیش - ۱۹:۳۰', text: 'سلام وقت بخیر، لینک دانلود این قسمت مجددا بازسازی و اصلاح گردید. پوزش بابت اختلال ایجاد شده.' }
      ]
    },
    {
      id: 't15',
      title: 'پیشنهاد تغییر فونت سایت',
      description: 'پیشنهاد میکنم فونت سایت رو به ایران سنس ارتقا بدین.',
      time: '۱ ماه پیش',
      status: 'closed',
      statusLabel: 'بسته شده',
      iconType: 'message',
      reply: 'باسلام و درود، پیشنهاد شما به تیم دیزاین و یوآی سایت ارجاع گردید. ممنون از توجه و همراهی شما.',
      messages: [
        { id: 'm1', sender: 'user', name: 'شما', time: '۱ ماه پیش - ۱۰:۰۰', text: 'پیشنهاد میکنم فونت سایت رو به ایران سنس ارتقا بدین.' },
        { id: 'm2', sender: 'admin', name: 'پشتیبانی', time: '۱ ماه پیش - ۱۲:۰۰', text: 'با سلام و درود، پیشنهاد شما به تیم دیزاین و یوآی سایت ارجاع گردید. ممنون از توجه و همراهی شما.' }
      ]
    }
  ];

  const [ticketsList, setTicketsList] = useState<any[]>(() => {
    const saved = localStorage.getItem('user_tickets_list');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.length < 15) return defaultTickets;
        return parsed;
      } catch {
        return defaultTickets;
      }
    }
    return defaultTickets;
  });

  const handleAddNewTicket = (title: string, desc: string, iconType: string) => {
    const newId = 't_' + Date.now();
    const newTicket = {
      id: newId,
      title: title || 'تیکت پشتیبانی جدید',
      description: desc,
      time: 'هم‌اکنون',
      status: 'pending',
      statusLabel: 'در حال بررسی',
      iconType: iconType || 'message',
      reply: 'پیام شما ثبت شده است و کارشناسان ما به زودی آن را بررسی کرده و پاسخ خواهند داد.',
      messages: [
        { id: 'm1', sender: 'user', name: 'شما', time: 'هم‌اکنون', text: desc }
      ]
    };
    const updated = [newTicket, ...ticketsList];
    setTicketsList(updated);
    localStorage.setItem('user_tickets_list', JSON.stringify(updated));
    
    const nextCount = updated.length;
    setTicketCount(nextCount);
    localStorage.setItem('user_tickets_count', nextCount.toString());
    window.dispatchEvent(new Event('ticketsUpdated'));
  };

  const getTicketMessages = (ticket: any) => {
    if (ticket.messages && ticket.messages.length > 0) return ticket.messages;
    const msgs = [
      { id: 'm_u', sender: 'user', name: 'شما', time: ticket.time + ' - ۱۰:۰۰', text: ticket.description }
    ];
    if (ticket.reply) {
      msgs.push({ id: 'm_a', sender: 'admin', name: 'پشتیبانی', time: ticket.time + ' - ۱۲:۰۰', text: ticket.reply });
    }
    return msgs;
  };

  const handleSendReplyMessage = (ticketId: string, text: string) => {
    const updated = ticketsList.map(t => {
      if (t.id === ticketId) {
        const msgs = getTicketMessages(t);
        const newMsg = {
          id: 'm_' + Date.now(),
          sender: 'user',
          name: 'شما',
          time: 'هم‌اکنون - ' + new Date().toLocaleTimeString('fa-IR', { hour: 'numeric', minute: 'numeric' }),
          text: text
        };
        return {
          ...t,
          messages: [...msgs, newMsg]
        };
      }
      return t;
    });
    setTicketsList(updated);
    localStorage.setItem('user_tickets_list', JSON.stringify(updated));
  };

  const [commentCount, setCommentCount] = useState<number>(() => {
    const saved = localStorage.getItem('user_comments_count');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [membershipDays, setMembershipDays] = useState<number>(0);

  // Daily check-in restriction & countdown timer
  const [lastCheckInTime, setLastCheckInTime] = useState<number>(() => {
    const saved = localStorage.getItem('user_last_check_in_time');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [nextCheckInTimeLeft, setNextCheckInTimeLeft] = useState<number>(0);

  // Monitor tickets and comments updates in real-time
  useEffect(() => {
    const handleTicketsUpdate = () => {
      const saved = localStorage.getItem('user_tickets_count');
      setTicketCount(saved ? parseInt(saved, 10) : 4);
      
      const savedList = localStorage.getItem('user_tickets_list');
      if (savedList) {
        try {
          setTicketsList(JSON.parse(savedList));
        } catch {}
      }
    };

    const handleCommentsUpdate = () => {
      const saved = localStorage.getItem('user_comments_count');
      setCommentCount(saved ? parseInt(saved, 10) : 0);
    };

    window.addEventListener('ticketsUpdated', handleTicketsUpdate);
    window.addEventListener('commentsUpdated', handleCommentsUpdate);
    return () => {
      window.removeEventListener('ticketsUpdated', handleTicketsUpdate);
      window.removeEventListener('commentsUpdated', handleCommentsUpdate);
    };
  }, []);

  // Update counters when isLoggedIn triggers
  useEffect(() => {
    const isReg = localStorage.getItem('userRegistered') === 'true';
    const savedTickets = localStorage.getItem('user_tickets_count');
    setTicketCount(savedTickets ? parseInt(savedTickets, 10) : (isReg ? 3 : 0));

    const savedComments = localStorage.getItem('user_comments_count');
    setCommentCount(savedComments ? parseInt(savedComments, 10) : 0);

    const getCleanUsername = () => {
      const saved = localStorage.getItem('user_profile_name');
      if (saved && saved.trim() && saved !== 'کاربر عضو شده' && saved !== 'کاربر مهمان') {
        if (saved.includes('@')) {
          return saved.split('@')[0];
        }
        return saved;
      }
      const email = localStorage.getItem('user_email');
      if (email && email.trim() && email.includes('@')) {
        return email.trim().split('@')[0];
      }
      return 'کاربر عزیز';
    };

    setUserName(getCleanUsername());
  }, [isLoggedIn]);

  // Real-time ticking memberships and daily mission timer
  useEffect(() => {
    const updateRealTimeData = () => {
      // 1. Membership Days (static calculation increments every 24h, no ticking UI)
      const isReg = localStorage.getItem('userRegistered') === 'true';
      if (!isReg) {
        setMembershipDays(0);
      } else {
        let regTime = localStorage.getItem('user_registered_time');
        if (!regTime) {
          const defaultTime = Date.now() - 45 * 24 * 60 * 60 * 1000;
          localStorage.setItem('user_registered_time', defaultTime.toString());
          regTime = defaultTime.toString();
        }
        const diffMs = Date.now() - parseInt(regTime, 10);
        const daysFloor = Math.floor(diffMs / (24 * 60 * 60 * 1000));
        setMembershipDays(daysFloor);
      }

      // 2. Daily Check-in Countdown & Rollback check
      const savedLast = localStorage.getItem('user_last_check_in_time');
      const lastTime = savedLast ? parseInt(savedLast, 10) : 0;
      
      if (lastTime > 0 && (Date.now() - lastTime) > 48 * 60 * 60 * 1000) {
        // User forgot to check-in for a day! Roll back 5 days
        const currentStreak = parseInt(localStorage.getItem('user_active_streak') || '0', 10);
        const rolledBack = Math.max(0, currentStreak - 5);
        setActiveStreak(rolledBack);
        localStorage.setItem('user_active_streak', rolledBack.toString());
        
        // Reset last check-in time so they don't roll back again and can check in immediately
        const newTime = Date.now() - 24 * 60 * 60 * 1000;
        localStorage.setItem('user_last_check_in_time', newTime.toString());
        setNextCheckInTimeLeft(0);
      } else {
        const timeLeft = Math.max(0, (lastTime + 24 * 60 * 60 * 1000) - Date.now());
        setNextCheckInTimeLeft(timeLeft);
      }
    };

    updateRealTimeData();
    const interval = setInterval(updateRealTimeData, 1000);
    return () => clearInterval(interval);
  }, [isLoggedIn]);

  const formatTimeLeft = (ms: number) => {
    const totalSecs = Math.floor(ms / 1000);
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    
    const hStr = hrs.toString().padStart(2, '0');
    const mStr = mins.toString().padStart(2, '0');
    const sStr = secs.toString().padStart(2, '0');
    
    return `${hStr}:${mStr}:${sStr}`;
  };

  // Profile Edit states
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [userName, setUserName] = useState(() => {
    const saved = localStorage.getItem('user_profile_name');
    if (saved && saved !== 'کاربر عضو شده' && saved !== 'کاربر مهمان') {
      if (saved.includes('@')) {
        return saved.split('@')[0];
      }
      return saved;
    }
    const email = localStorage.getItem('user_email');
    if (email && email.includes('@')) {
      return email.split('@')[0];
    }
    return 'کاربر عزیز';
  });
  const [selectedAvatar, setSelectedAvatar] = useState(() => {
    return localStorage.getItem('user_selected_avatar') || 'lion';
  });
  const currentAvatarObj = AVATARS.find(a => a.id === selectedAvatar) || AVATARS[0];
  const [purchasedAvatars, setPurchasedAvatars] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('user_purchased_avatars');
      return saved ? JSON.parse(saved) : ['lion'];
    } catch {
      return ['lion'];
    }
  });
  const [userCoins, setUserCoins] = useState(() => {
    const saved = localStorage.getItem('userCoins');
    return saved ? parseInt(saved, 10) : 100;
  });

  // Sticker Edit/Purchase States
  const [activeEditTab, setActiveEditTab] = useState<'avatar' | 'sticker'>('avatar');
  const [purchasedStickers, setPurchasedStickers] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('user_purchased_stickers');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [selectedSticker, setSelectedSticker] = useState<string | null>(() => {
    return localStorage.getItem('user_selected_sticker') || null;
  });

  // Temp states for editing
  const [editName, setEditName] = useState(userName);
  const [tempSelectedAvatar, setTempSelectedAvatar] = useState(selectedAvatar);
  const [tempSelectedSticker, setTempSelectedSticker] = useState<string | null>(null);
  const [modalNotice, setModalNotice] = useState<{ type: 'success' | 'error', msg: string } | null>(null);
  const [isPurchasing, setIsPurchasing] = useState(false);

  // Simulated Ad states
  const [isWatchingAd, setIsWatchingAd] = useState(false);
  const [adCountdown, setAdCountdown] = useState(10);
  const [adMuted, setAdMuted] = useState(false);
  const [adClaimed, setAdClaimed] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isWatchingAd && adCountdown > 0) {
      interval = setInterval(() => {
        setAdCountdown(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isWatchingAd, adCountdown]);

  useEffect(() => {
    if (isWatchingAd && adCountdown === 0 && !adClaimed) {
      const currentCoins = parseInt(localStorage.getItem('userCoins') || '100', 10);
      const updatedCoins = currentCoins + 10;
      localStorage.setItem('userCoins', updatedCoins.toString());
      setUserCoins(updatedCoins);
      window.dispatchEvent(new Event('coinsUpdated'));
      setAdClaimed(true);
    }
  }, [isWatchingAd, adCountdown, adClaimed]);

  const handleStartAd = () => {
    setAdCountdown(10);
    setAdClaimed(false);
    setIsWatchingAd(true);
  };

  useEffect(() => {
    const handleCoinsUpdate = () => {
      const saved = localStorage.getItem('userCoins');
      setUserCoins(saved ? parseInt(saved, 10) : 100);
    };
    window.addEventListener('coinsUpdated', handleCoinsUpdate);
    return () => window.removeEventListener('coinsUpdated', handleCoinsUpdate);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      const activeElement = scrollRef.current.querySelector('[data-active="true"]');
      if (activeElement) {
        activeElement.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  }, [activeStreak]);

  const handleCheckIn = () => {
    // Enforcement check
    const savedLast = localStorage.getItem('user_last_check_in_time');
    const lastTime = savedLast ? parseInt(savedLast, 10) : 0;
    if (Date.now() - lastTime < 24 * 60 * 60 * 1000) {
      return; // 24 hours cool-down active
    }

    const nextStreak = activeStreak + 1;
    setActiveStreak(nextStreak);
    localStorage.setItem('user_active_streak', nextStreak.toString());
    localStorage.setItem('user_last_check_in_time', Date.now().toString());
    setLastCheckInTime(Date.now());

    if (nextStreak > bestStreak) {
      setBestStreak(nextStreak);
      localStorage.setItem('user_best_streak', nextStreak.toString());
    }

    if (nextStreak % 7 === 0) {
      const currentCoins = parseInt(localStorage.getItem('userCoins') || '100', 10);
      const updatedCoins = currentCoins + 70;
      localStorage.setItem('userCoins', updatedCoins.toString());
      setRewardMsg(`تبریک! شما به رکورد ${nextStreak} روز رسیدید و 70 سکه جایزه گرفتید!`);
      window.dispatchEvent(new Event('coinsUpdated'));
    } else {
      setRewardMsg(null);
    }
  };

  const handleSimulateAbsence = () => {
    const rolledBack = Math.max(0, activeStreak - 5);
    setActiveStreak(rolledBack);
    localStorage.setItem('user_active_streak', rolledBack.toString());
    setRewardMsg(null);
  };

  const getActionButtonText = () => {
    if (activeEditTab === 'avatar') {
      const av = AVATARS.find(a => a.id === tempSelectedAvatar);
      if (!av) return 'ذخیره تغییرات';
      return purchasedAvatars.includes(tempSelectedAvatar) 
        ? 'ذخیره تغییرات' 
        : `خرید با ${av.price} سکه`;
    } else {
      if (!tempSelectedSticker) return 'ذخیره تغییرات';
      const st = STICKERS.find(s => s.id === tempSelectedSticker);
      if (!st) return 'ذخیره تغییرات';
      return purchasedStickers.includes(tempSelectedSticker) 
        ? 'ذخیره تغییرات' 
        : `خرید با ${st.price} سکه`;
    }
  };

  const handleSave = () => {
    const finalName = editName.trim().slice(0, 15);
    if (!finalName) {
      setModalNotice({ type: 'error', msg: 'لطفا نام معتبری وارد کنید' });
      return;
    }

    if (activeEditTab === 'avatar') {
      const av = AVATARS.find(a => a.id === tempSelectedAvatar) || AVATARS[0];
      const isOwned = purchasedAvatars.includes(av.id);

      if (isOwned) {
        setUserName(finalName);
        setSelectedAvatar(tempSelectedAvatar);
        localStorage.setItem('user_profile_name', finalName);
        localStorage.setItem('user_selected_avatar', tempSelectedAvatar);
        setIsEditOpen(false);
        setModalNotice(null);
      } else {
        const currentCoins = parseInt(localStorage.getItem('userCoins') || '100', 10);
        if (currentCoins < av.price) {
          setModalNotice({ type: 'error', msg: 'سکه کافی ندارید! ماموریت‌های روزانه را انجام دهید.' });
          return;
        }

        const remainingCoins = currentCoins - av.price;
        localStorage.setItem('userCoins', remainingCoins.toString());
        setUserCoins(remainingCoins);
        
        const nextPurchased = [...purchasedAvatars, av.id];
        setPurchasedAvatars(nextPurchased);
        localStorage.setItem('user_purchased_avatars', JSON.stringify(nextPurchased));
        
        setUserName(finalName);
        setSelectedAvatar(tempSelectedAvatar);
        localStorage.setItem('user_profile_name', finalName);
        localStorage.setItem('user_selected_avatar', tempSelectedAvatar);
        
        window.dispatchEvent(new Event('coinsUpdated'));
        setModalNotice(null);
      }
    } else {
      if (!tempSelectedSticker) {
        setUserName(finalName);
        localStorage.setItem('user_profile_name', finalName);
        setIsEditOpen(false);
        setModalNotice(null);
        return;
      }
      const st = STICKERS.find(s => s.id === tempSelectedSticker);
      if (!st) {
        setIsEditOpen(false);
        return;
      }

      const isOwned = purchasedStickers.includes(st.id);
      if (isOwned) {
        setUserName(finalName);
        setSelectedSticker(tempSelectedSticker);
        localStorage.setItem('user_profile_name', finalName);
        localStorage.setItem('user_selected_sticker', tempSelectedSticker);
        setIsEditOpen(false);
        setModalNotice(null);
      } else {
        const currentCoins = parseInt(localStorage.getItem('userCoins') || '100', 10);
        if (currentCoins < st.price) {
          setModalNotice({ type: 'error', msg: 'سکه کافی ندارید! ماموریت‌های روزانه را انجام دهید.' });
          return;
        }

        const remainingCoins = currentCoins - st.price;
        localStorage.setItem('userCoins', remainingCoins.toString());
        setUserCoins(remainingCoins);

        const nextPurchased = [...purchasedStickers, st.id];
        setPurchasedStickers(nextPurchased);
        localStorage.setItem('user_purchased_stickers', JSON.stringify(nextPurchased));

        setUserName(finalName);
        setSelectedSticker(tempSelectedSticker);
        localStorage.setItem('user_profile_name', finalName);
        localStorage.setItem('user_selected_sticker', tempSelectedSticker);

        window.dispatchEvent(new Event('coinsUpdated'));
        setModalNotice(null);
        setIsEditOpen(false);
      }
    }
  };

  if (showNotificationsModal) {
    return (
      <div className={`fixed inset-0 z-[160] w-full h-full overflow-y-auto flex flex-col ${isDarkMode ? 'bg-black text-white' : 'bg-[#f8f9fa] text-gray-900'}`} dir="rtl">
        {/* Header */}
        <div className="flex flex-col p-4 shrink-0 border-b border-gray-500/10">
          <div className="flex items-center justify-between relative h-10 w-full">
            {/* Right Side: Back arrow */}
            <button 
              onClick={() => setShowNotificationsModal(false)}
              className="p-2 -mr-2 rounded-xl transition-all active:scale-95 cursor-pointer flex items-center justify-center"
            >
              <ChevronRight className={`w-6 h-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`} />
            </button>
            
            {/* Centered title */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
              <span className="text-xl">🔔</span>
              <h2 className={`font-black text-base ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>اعلان‌ها و خبرها</h2>
            </div>
            
            {/* Left Side: Mark all as read button */}
            <button 
              onClick={() => {
                setNotificationsList(prev => prev.map(n => ({ ...n, isRead: true })));
              }}
              className={`text-[10px] font-bold px-2.5 py-1.5 rounded-lg border transition-all active:scale-95 cursor-pointer ${
                isDarkMode ? 'bg-white/5 border-white/10 text-white hover:bg-white/10' : 'bg-gray-100 border-gray-200 text-gray-700 hover:bg-gray-200'
              }`}
            >
              خوانده شد همه
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-4 space-y-3.5 max-w-sm mx-auto w-full">
          {notificationsList.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center opacity-60">
              <span className="text-5xl mb-3">📭</span>
              <p className="text-xs font-bold">هیچ اعلانی یافت نشد</p>
            </div>
          ) : (
            notificationsList.map((notif) => {
              // Icons based on type
              let typeEmoji = "📢";
              if (notif.type === "welcome") typeEmoji = "🎉";
              if (notif.type === "update") typeEmoji = "🚀";
              if (notif.type === "app") typeEmoji = "📱";

              return (
                <div 
                  key={notif.id}
                  onClick={() => {
                    if (!notif.isRead) {
                      setNotificationsList(prev => prev.map(n => n.id === notif.id ? { ...n, isRead: true } : n));
                    }
                  }}
                  className={`p-4 rounded-xl border transition-all relative ${
                    isDarkMode ? 'bg-[#18181b] border-white/5' : 'bg-white border-gray-100'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl mt-0.5 shrink-0">{typeEmoji}</span>
                    <div className="flex-1 min-w-0 text-right">
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <h3 className={`font-extrabold text-xs leading-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                          {notif.title}
                        </h3>
                        <span className={`text-[9px] font-bold ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} shrink-0`}>
                          {notif.date}
                        </span>
                      </div>
                      <p className={`text-[10.5px] leading-relaxed font-semibold ${isDarkMode ? 'text-gray-300' : 'text-gray-650'}`}>
                        {notif.text}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  }

  if (showInviteModal) {
    return (
      <div className={`fixed inset-0 z-[160] w-full h-full overflow-y-auto flex flex-col ${isDarkMode ? 'bg-black text-white' : 'bg-[#f8f9fa] text-gray-900'}`} dir="rtl">
        {/* Header */}
        <div className="flex flex-col p-4 shrink-0 border-b border-gray-500/10">
          <div className="flex items-center justify-between relative h-10 w-full">
            {/* Right Side: Back arrow */}
            <button 
              onClick={() => setShowInviteModal(false)}
              className="p-2 -mr-2 rounded-xl transition-all active:scale-95 cursor-pointer flex items-center justify-center"
            >
              <ChevronRight className={`w-6 h-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`} />
            </button>
            
            {/* Centered title */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
              <span className="text-xl">🎁</span>
              <h2 className={`font-black text-base ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>دعوت از دوستان</h2>
            </div>
            
            {/* Spacer */}
            <div className="w-10"></div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-5 space-y-5 max-w-sm mx-auto w-full">
          {/* Main Illustration Box */}
          <div className={`p-5 rounded-2xl text-center border-2 border-dashed border-[#ffb800]/40 ${isDarkMode ? 'bg-white/5' : 'bg-white shadow-sm'}`}>
            <div className="text-5xl mb-3 animate-bounce">🪙</div>
            <h3 className="font-extrabold text-[15px] text-[#ffb800] mb-2">امتیاز ویژه دعوت از دوستان</h3>
            <p className="text-[11.5px] leading-relaxed opacity-90 font-black mb-4 text-right">
              با فرستادن لینک اختصاصی خود به هر یک از دوستانتان، بعد از ورود موفق آنها <span className="text-[#ffb800] font-black text-[13px]">۵۰ سکه واقعی</span> هدیه بگیرید! هیچ محدودیتی در دفعات دعوت وجود ندارد!
            </p>
            
            <div className={`p-4 rounded-xl border text-center ${isDarkMode ? 'bg-black/35 border-white/10' : 'bg-gray-50 border-gray-100'}`}>
              <div className="text-[10px] opacity-75 font-semibold mb-2">لینک دعوت اختصاصی شما:</div>
              <div className="font-mono text-[11px] bg-[#ffb800]/10 text-[#ffb800] p-3 rounded-lg break-all select-all font-semibold border border-[#ffb800]/20 select-none">
                https://animation-central.ir/invite?user={toPersianNumber(userCoins)}
              </div>
            </div>
          </div>

          {/* Invitation Guideline Roadmap */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-xs text-[#ffb800] border-r-2 border-[#ffb800] pr-2">چگونه کار می‌کند؟</h4>
            <div className="grid grid-cols-1 gap-2 text-right">
              <div className={`p-3 rounded-xl flex items-center gap-3 border ${isDarkMode ? 'bg-white/5 border-white/5' : 'bg-white border-gray-150'}`}>
                <div className="w-6 h-6 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center font-black text-xs shrink-0">۱</div>
                <div className="text-[10.5px] font-bold leading-relaxed">لینک دعوت اختصاصی خود را کپی کنید و برای دوستانتان بفرستید.</div>
              </div>
              <div className={`p-3 rounded-xl flex items-center gap-3 border ${isDarkMode ? 'bg-white/5 border-white/5' : 'bg-white border-gray-150'}`}>
                <div className="w-6 h-6 rounded-lg bg-orange-600/20 text-orange-400 flex items-center justify-center font-black text-xs shrink-0">۲</div>
                <div className="text-[10.5px] font-bold leading-relaxed">دوست شما برنامه را نصب کرده و با لینک شما ثبت نام می‌کند.</div>
              </div>
              <div className={`p-3 rounded-xl flex items-center gap-3 border ${isDarkMode ? 'bg-white/5 border-white/5' : 'bg-white border-gray-150'}`}>
                <div className="w-6 h-6 rounded-lg bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-black text-xs shrink-0">۳</div>
                <div className="text-[10.5px] font-black leading-relaxed text-emerald-400">بلافاصله ۵۰ سکه هدیه به موجودی شما افزوده می‌شود!</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2.5 pt-2">
            <button
              onClick={() => {
                navigator.clipboard.writeText(`https://animation-central.ir/invite?user=${userCoins}`);
                setRewardMsg("لینک دعوت اختصاصی شما در حافظه کپی شد!");
                setTimeout(() => setRewardMsg(null), 4000);
              }}
              className="w-full py-3 bg-[#ffb800] hover:bg-yellow-500 text-black font-black text-xs rounded-xl shadow-lg transition-all"
            >
              کپی کردن لینک دعوت اختصاصی
            </button>
            
            <button
              onClick={() => {
                const newInv = invitedCount + 1;
                setInvitedCount(newInv);
                localStorage.setItem('user_invited_count', newInv.toString());
                
                const newCoins = userCoins + 50;
                localStorage.setItem('userCoins', newCoins.toString());
                setUserCoins(newCoins);
                window.dispatchEvent(new Event('coinsUpdated'));
                
                setRewardMsg(`تبریک! دوست شما دعوت شما را قبول کرد. ۵۰ سکه هدیه اضافه شد!`);
                setTimeout(() => setRewardMsg(null), 4500);
              }}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[11px] rounded-xl transition-all shadow-md active:scale-95 border border-emerald-500/20"
            >
              شبیه‌ساز دعوت موفق دوست جدید (+۵۰ سکه)
            </button>

            {rewardMsg && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10.5px] font-bold rounded-xl text-center select-none animate-bounce">
                {rewardMsg}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (showTicketsModal) {
    if (activeChatTicketId) {
      const currentTicket = ticketsList.find(t => t.id === activeChatTicketId) || defaultTickets.find(t => t.id === activeChatTicketId);
      if (!currentTicket) {
        setActiveChatTicketId(null);
        return null;
      }
      const currentMessages = getTicketMessages(currentTicket);

      return (
        <div className={`fixed inset-0 z-[160] w-full h-full overflow-hidden flex flex-col ${isDarkMode ? 'bg-black text-white' : 'bg-[#f8f9fa] text-gray-900'}`} dir="rtl">
          {/* Header */}
          <div className="flex flex-col p-4 shrink-0 border-b border-gray-500/10">
            <div className="flex items-center justify-between relative h-10 w-full">
              {/* Right Side: Back arrow */}
              <button 
                onClick={() => setActiveChatTicketId(null)}
                className={`p-2 -mr-2 rounded-xl transition-all active:scale-95 cursor-pointer flex items-center justify-center`}
              >
                <ChevronRight className={`w-6 h-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`} />
              </button>
              
              {/* Centered title and logo */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
                <Headset className="w-5 h-5 text-[#3399ff] stroke-[2.5px]" />
                <h2 className={`font-black text-base ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>گفتگو با پشتیبانی</h2>
              </div>
              
              {/* Empty placeholder for balance */}
              <div className="w-10"></div>
            </div>
          </div>

          {/* Messages List Area */}
          <div className="flex-1 overflow-y-auto p-4 pb-20 space-y-6">
            {currentMessages.map((msg: any, index: number) => {
              const isAdmin = msg.sender === 'admin';
              return (
                <div key={index} className={`flex gap-3 items-start w-full ${isAdmin ? 'justify-end' : 'justify-start'}`}>
                  {/* USER Avatar (rendered first, thus on the rightmost side in RTL) */}
                  {!isAdmin ? (
                    <div className={`w-9 h-9 rounded-full bg-gradient-to-tr ${currentAvatarObj.color} flex items-center justify-center text-lg shrink-0 shadow-sm ring-1 ring-white/10`}>
                      {currentAvatarObj.emoji}
                    </div>
                  ) : null}

                  <div className={`flex flex-col max-w-[72%] ${isAdmin ? 'pl-4 items-end text-left' : 'pr-4 items-start text-right'}`}>
                    {/* Name & Date (USER on the right side next to avatar style) */}
                    <div className={`flex flex-col mb-1 ${isAdmin ? 'items-end text-left' : 'items-start text-right'}`}>
                      <span className={`text-[11px] font-black ${isAdmin ? 'text-[#3399ff]' : (isDarkMode ? 'text-white' : 'text-gray-900')}`}>
                        {isAdmin ? msg.name : userName}
                      </span>
                      <span className="text-[9px] text-gray-500 font-bold mt-0.5">{msg.time}</span>
                    </div>

                    {/* Chat Bubble Layout */}
                    <div className={`p-2.5 rounded-xl text-[11px] leading-relaxed font-semibold whitespace-pre-line text-right ${
                      isAdmin 
                        ? (isDarkMode ? 'bg-white/10 border border-white/[0.08]' : 'bg-white border-gray-200/50 text-gray-900 shadow-xs') 
                        : (isDarkMode ? 'bg-blue-950/30 border border-blue-900/40 text-white' : 'bg-blue-500/90 border border-blue-500/20 text-white shadow-xs')
                    }`}>
                      {msg.text}
                    </div>
                  </div>

                  {/* ADMIN Avatar (rendered last, thus on the leftmost side in RTL) */}
                  {isAdmin ? (
                    <div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center shrink-0 text-[#3399ff] border border-blue-500/20">
                      <Headset className="w-5 h-5 stroke-[2.5px]" />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Status Block or Input locked to bottom (Fully transparent background, lower and perfect position at bottom) */}
          <div className="p-4 bg-transparent shrink-0 pb-5">
            {currentTicket.status === 'closed' ? (
              <div className="text-center">
                <div className={`p-4 rounded-xl text-center space-y-1 ${isDarkMode ? 'bg-white/5' : 'bg-gray-50'}`}>
                  <h4 className="text-[11.5px] font-black text-red-500">تیکت بسته شده است</h4>
                  <p className="text-[10px] text-gray-500 font-bold">در صورت نیاز می‌توانید تیکت جدیدی ثبت کنید.</p>
                </div>
              </div>
            ) : (
              <div className="font-medium">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={chatInputText}
                    onChange={(e) => setChatInputText(e.target.value)}
                    placeholder="متن خود را بنویسید..."
                    className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold outline-none transition-all text-right border ${
                      isDarkMode 
                        ? 'bg-white/5 border-white/10 text-white focus:border-blue-500' 
                        : 'bg-white border-gray-200 text-gray-900 focus:border-blue-500'
                    }`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        if (!chatInputText.trim()) return;
                        handleSendReplyMessage(activeChatTicketId, chatInputText);
                        setChatInputText('');
                      }
                    }}
                  />
                  <button 
                    onClick={() => {
                      if (!chatInputText.trim()) return;
                      handleSendReplyMessage(activeChatTicketId, chatInputText);
                      setChatInputText('');
                    }}
                    className="w-10 h-10 rounded-xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shrink-0 active:scale-95 transition-all cursor-pointer shadow-md"
                  >
                    <ArrowRight className="w-4 h-4 rotate-180" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className={`min-h-screen pb-28 pt-4 px-3.5 ${isDarkMode ? 'bg-black text-white' : 'bg-[#f8f9fa] text-gray-900'}`} dir="rtl">
        {/* Header (with back button) */}
        <div className="flex flex-col mb-4 shrink-0 px-1">
          <div className="flex items-center justify-between relative h-10 w-full mb-3">
            <button 
              onClick={() => setShowTicketsModal(false)}
              className="p-2 -mr-2 rounded-xl transition-all active:scale-95 cursor-pointer flex items-center justify-center"
            >
              <ChevronRight className={`w-6 h-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`} />
            </button>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
              <h2 className={`font-black text-base ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>پشتیبانی</h2>
            </div>
            <div className="w-10"></div>
          </div>
          {/* Thin white/gray separator line */}
          <div className={`h-[1px] w-full ${isDarkMode ? 'bg-white/10' : 'bg-gray-200'}`}></div>
        </div>

        {/* Active Tab */}
        <div className="mb-4 w-full">
          <div className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border ${
            isDarkMode ? 'bg-white/10 border-white/[0.08]' : 'bg-white border-gray-200/50'
          } shadow-xs`}>
            <div className="flex items-center gap-2">
              <Ticket className="w-4.5 h-4.5 text-blue-500 fill-blue-500/10" />
              <span className={`text-xs font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>لیست تیکت‌ها</span>
            </div>
            <div className={`text-xs font-sans font-black ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
              {ticketsList.length}
            </div>
          </div>
        </div>

        {isCreateTicketOpen ? (
          /* Create Ticket Form screen */
          <div className={`p-5 rounded-xl border ${isDarkMode ? 'bg-white/10 border-white/[0.08]' : 'bg-white border-gray-150 shadow-md'}`}>
            <h3 className="font-black text-sm text-right mb-4">ثبت تیکت جدید</h3>
            
            <div className="space-y-4 text-right">
              <div>
                <label className={`text-[10px] pr-1 block font-bold mb-1.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-550'}`}>موضوع تیکت</label>
                <input 
                  type="text"
                  value={newTicketTitle}
                  onChange={(e) => setNewTicketTitle(e.target.value)}
                  placeholder="مثلاً مشکل در دانلود، پیشنهاد و..."
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-semibold outline-none transition-all text-right border ${
                    isDarkMode 
                      ? 'bg-black/25 border-white/10 text-white focus:border-[#ffb800]' 
                      : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-indigo-500'
                  }`}
                />
              </div>

              <div>
                <label className={`text-[10px] pr-1 block font-bold mb-1.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-550'}`}>نوع تیکت (آیکون)</label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { type: 'download', label: 'دانلود', icon: <Download className="w-4 h-4" />, col: 'text-purple-500' },
                    { type: 'tv', label: 'محتوا', icon: <Tv className="w-4 h-4" />, col: 'text-amber-500' },
                    { type: 'play', label: 'پخش آنلاین', icon: <Play className="w-3.5 h-3.5 fill-current" />, col: 'text-blue-500' },
                    { type: 'message', label: 'دیگر', icon: <MessageSquare className="w-4 h-4" />, col: 'text-emerald-500' }
                  ].map((opt) => (
                    <button
                      key={opt.type}
                      type="button"
                      onClick={() => setNewTicketType(opt.type)}
                      className={`py-2 px-1 rounded-xl border flex flex-col items-center gap-1.5 transition-all text-center cursor-pointer ${
                        newTicketType === opt.type
                          ? (isDarkMode ? 'bg-white/10 border-indigo-500 text-white' : 'bg-indigo-50/50 border-indigo-500 text-indigo-600')
                          : (isDarkMode ? 'bg-black/20 border-white/5 text-gray-400' : 'bg-gray-50 border-gray-100 text-gray-500 hover:bg-gray-100/50')
                      }`}
                    >
                      <span className={opt.col}>{opt.icon}</span>
                      <span className="text-[9px] font-bold">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
        <label className={`text-[10px] pr-1 block font-bold mb-1.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-550'}`}>متن پیام شما</label>
                <textarea 
                  rows={4}
                  value={newTicketDesc}
                  onChange={(e) => setNewTicketDesc(e.target.value)}
                  placeholder="توضیحات مشکل یا پیام خود را بنویسید..."
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-semibold outline-none transition-all text-right resize-none border ${
                    isDarkMode 
                      ? 'bg-black/25 border-white/10 text-white focus:border-[#ffb800]' 
                      : 'bg-gray-50 border-gray-200 text-gray-950 focus:border-indigo-500'
                  }`}
                />
              </div>

              {formError && (
                <p className="text-[10px] text-red-500 font-bold text-center mt-1">{formError}</p>
              )}

              {formSuccess && (
                <p className="text-[10px] text-emerald-500 font-bold text-center mt-1">تیکت شما با موفقیت ثبت شد!</p>
              )}

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    if (!newTicketTitle.trim()) {
                      setFormError('لطفا موضوع را وارد کنید');
                      return;
                    }
                    if (!newTicketDesc.trim()) {
                      setFormError('لطفا متن پیام را وارد کنید');
                      return;
                    }
                    setFormError(null);
                    handleAddNewTicket(newTicketTitle, newTicketDesc, newTicketType);
                    setFormSuccess(true);
                    setTimeout(() => {
                      setFormSuccess(false);
                      setNewTicketTitle('');
                      setNewTicketDesc('');
                      setIsCreateTicketOpen(false);
                    }, 1000);
                  }}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-[11px] transition-all text-center shadow-md active:scale-95 cursor-pointer"
                >
                  ارسال تیکت
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsCreateTicketOpen(false);
                    setFormError(null);
                  }}
                  className={`py-2.5 px-4 rounded-xl border font-bold text-[11px] transition-all text-center cursor-pointer ${
                    isDarkMode ? 'border-white/10 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10' : 'border-gray-200 bg-gray-100 text-[#555] hover:bg-gray-200'
                  }`}
                >
                  انصراف
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Tickets List view */
          <>
            <div className="space-y-4 mb-6">
              {ticketsList.map((ticket, index) => {
                let statusBg = 'bg-gray-100 text-gray-650';
                if (ticket.status === 'answered') {
                  statusBg = isDarkMode ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-emerald-50 text-emerald-600 border border-emerald-100';
                } else if (ticket.status === 'pending') {
                  statusBg = isDarkMode ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-amber-50 text-amber-600 border border-amber-100';
                } else if (ticket.status === 'closed') {
                  statusBg = isDarkMode ? 'bg-gray-800 text-gray-400 border border-white/5' : 'bg-gray-100 text-gray-500 border border-gray-200';
                }

                return (
                  <div 
                    key={ticket.id || index}
                    onClick={() => setActiveChatTicketId(ticket.id)}
                    className={`rounded-xl p-3.5 border transition-all cursor-pointer hover:shadow-xs active:scale-99 flex flex-row items-center justify-between gap-3 ${
                      isDarkMode 
                        ? 'bg-white/10 border-white/[0.08] text-white hover:bg-white/[0.12]' 
                        : 'bg-white border-gray-200/50 text-gray-900 hover:bg-gray-50/50'
                    }`}
                  >
                    <div className="flex flex-col text-right flex-1 min-w-0 pr-1.5 select-none">
                      <h3 className={`font-extrabold text-[12.5px] leading-tight mb-1 truncate ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                        {ticket.title}
                      </h3>
                      <p className={`text-[10.5px] leading-relaxed font-semibold truncate ${isDarkMode ? 'text-gray-400' : 'text-gray-550'}`}>
                        {ticket.description}...
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-1.5 shrink-0 text-left pl-0.5 select-none">
                      <span className={`text-[10px] font-bold ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {ticket.time}
                      </span>
                      <ChevronLeft className="w-3.5 h-3.5 text-white" />
                      <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-lg text-center ${statusBg}`}>
                        {ticket.statusLabel}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <button 
              onClick={() => setIsCreateTicketOpen(true)}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-1.5"
            >
              + ثبت تیکت پشتیبانی جدید
            </button>
          </>
        )}
      </div>
    );
  }



  const userEmail = localStorage.getItem('user_email') || 'mamoth2438@gmail.com';

  return (
    <div className={`min-h-screen pb-28 pt-4 px-3.5 ${isDarkMode ? 'bg-black text-white' : 'bg-[#f8f9fa] text-gray-900'}`} dir="rtl">
      
      {/* Profile Header Card */}
      <div className={`p-4 rounded-xl mb-4 border-2 border-[#ffb800]/45 relative overflow-hidden ${
        isDarkMode ? 'bg-white/10' : 'bg-white text-gray-900 shadow-xs'
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div className={`w-12 h-12 rounded-full bg-gradient-to-tr ${currentAvatarObj.color} flex items-center justify-center text-2xl shadow-sm`}>
              {currentAvatarObj.emoji}
            </div>
            
            {/* User Info */}
            <div className="text-right flex flex-col justify-center">
              <div className="flex items-center gap-1.5 flex-row">
                <h2 className={`font-black text-xs leading-none ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{userName}</h2>
                <UserMedal />
              </div>
              <p className={`text-[9.5px] font-semibold ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} mt-1`}>عضو انیمیشن سنترال - {userEmail}</p>
            </div>
          </div>

          {/* Edit & Coins */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-2 py-1 rounded-xl bg-[#ffb800]/15 border border-[#ffb800]/30 text-[#ffb800] text-xs font-black font-sans">
              <span>{userCoins}</span>
              <span>🪙</span>
            </div>
            <button
              onClick={() => {
                setEditName(userName);
                setTempSelectedAvatar(selectedAvatar);
                setTempSelectedSticker(null);
                setModalNotice(null);
                setIsEditOpen(true);
              }}
              className={`p-2 rounded-xl border transition-all active:scale-95 cursor-pointer ${
                isDarkMode ? 'bg-white/5 border-white/10 text-white hover:bg-white/10' : 'bg-gray-100 border-gray-200 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-2.5 mb-4">
        <div 
          onClick={() => {
            setShowTicketsModal(true);
            setIsCreateTicketOpen(false);
          }}
          className={`p-3.5 rounded-xl text-center border-2 border-[#ffb800]/45 font-bold cursor-pointer transition-all hover:scale-[1.02] active:scale-95 ${
            isDarkMode ? 'bg-white/10 hover:bg-white/15' : 'bg-white hover:bg-gray-50'
          }`}
        >
          <div className="text-xl font-black font-sans text-[#ffb800]">{ticketCount}</div>
          <div className="text-[11px] opacity-75 font-black mt-1">تعداد تیکت‌ها</div>
        </div>
        
        <div className={`p-3.5 rounded-xl text-center border-2 border-[#ffb800]/45 font-bold ${
          isDarkMode ? 'bg-white/10' : 'bg-white'
        }`}>
          <div className="text-xl font-black font-sans text-[#ffb800]">{commentCount}</div>
          <div className="text-[11px] opacity-75 font-black mt-1">تعداد دیدگاه‌ها</div>
        </div>
        
        <div className={`p-3.5 rounded-xl text-center border-2 border-[#ffb800]/45 font-bold ${
          isDarkMode ? 'bg-white/10' : 'bg-white'
        }`}>
          <div className="text-xl font-black font-sans text-[#ffb800]">{membershipDays}</div>
          <div className="text-[11px] opacity-75 font-black mt-1">روزهای عضویت</div>
        </div>
      </div>

      {/* New Row: Notification, Visited, Invite Friends */}
      <div className="grid grid-cols-3 gap-2.5 mb-4">
        <div 
          onClick={() => {
            setShowNotificationsModal(true);
          }}
          className={`p-3.5 rounded-xl text-center border-2 border-[#ffb800]/45 cursor-pointer transition-all hover:scale-[1.02] active:scale-95 ${isDarkMode ? 'bg-white/10 hover:bg-white/15' : 'bg-white hover:bg-gray-50'}`}
        >
          <div className="text-xl font-black font-sans text-[#ffb800]">{notificationsCount}</div>
          <div className="text-[11px] text-white font-black mt-1">اعلان‌</div>
        </div>
        
        <div 
          onClick={() => {
            if (onWatchedClick) {
              onWatchedClick();
            }
          }}
          className={`p-3.5 rounded-xl text-center border-2 border-[#ffb800]/45 cursor-pointer transition-all hover:scale-[1.02] active:scale-95 ${isDarkMode ? 'bg-white/10 hover:bg-white/15' : 'bg-white hover:bg-gray-50'}`}
        >
          <div className="text-xl font-black font-sans text-[#ffb800]">{watchedCount}</div>
          <div className="text-[11px] text-white font-black mt-1">بازدید شده</div>
        </div>
        
        <div 
          onClick={() => {
            setShowInviteModal(true);
          }}
          className={`p-3.5 rounded-xl text-center border-2 border-[#ffb800]/45 cursor-pointer transition-all hover:scale-[1.02] active:scale-95 ${isDarkMode ? 'bg-white/10 hover:bg-white/15' : 'bg-white hover:bg-gray-50'}`}
        >
          <div className="text-xl font-black font-sans text-[#ffb800]">{invitedCount}</div>
          <div className="text-[11px] text-white font-black mt-1">دعوت دوستان‌</div>
        </div>
      </div>

      {/* Daily Check-In Section */}
      <div className={`py-7 px-3 rounded-xl mb-4 shadow-md border-2 border-[#ffb800]/45 relative overflow-hidden ${isDarkMode ? 'bg-white/10 text-white' : 'bg-white text-gray-900'}`}>
        {/* Header decoration */}
        <div className="flex items-center justify-between mb-3 border-b border-gray-500/10 pb-2">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#ffb800]" />
            <h3 className="font-extrabold text-sm text-white">ماموریت روزانه</h3>
          </div>
          <div className="flex items-center gap-3">
            {nextCheckInTimeLeft > 0 ? (
              <div className="text-sm font-black text-red-500 font-sans" dir="ltr">
                {formatTimeLeft(nextCheckInTimeLeft)}
              </div>
            ) : (
              <div className="text-[13px] font-black text-red-500 animate-pulse">
                علامت بزن
              </div>
            )}
          </div>
        </div>

        <p className="text-xs text-white font-extrabold leading-relaxed mb-4">
          هر روز وارد شوید و علامت بزنید با تکمیل هر 7 روز، <span className="text-[#ffb800] font-black">70 سکه هدیه بگیرید</span> اما اگر یک روز را از دست بدهید 5 روز به عقب برمیگردید.
        </p>

        {/* Horizontal scroll of Days */}
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-2.5 pb-3 px-1 scroll-smooth select-none hide-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {Array.from({ length: Math.max(14, activeStreak + 10) }).map((_, idx) => {
            const dayNum = idx + 1;
            const isCompleted = dayNum <= activeStreak;
            const isCurrent = dayNum === activeStreak + 1;
            const canCheckInNow = isCurrent && nextCheckInTimeLeft <= 0;
            const isMilestone = dayNum % 7 === 0;

            return (
              <div
                key={dayNum}
                data-active={isCurrent ? "true" : "false"}
                onClick={() => {
                  if (canCheckInNow) {
                    handleCheckIn();
                  }
                }}
                className={`flex-shrink-0 w-[64px] h-[80px] rounded-lg flex flex-col items-center justify-between p-2 border transition-all select-none ${
                  isCompleted 
                    ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-400 font-bold cursor-default'
                    : canCheckInNow
                    ? 'bg-[#ffb800]/10 border-[#ffb800] text-[#ffb800] shadow-md shadow-[#ffb800]/5 animate-pulse font-black cursor-pointer'
                    : 'bg-white/5 border-white/10 text-white/50 font-bold cursor-not-allowed opacity-60'
                }`}
              >
                <span className="text-[10px] text-white font-extrabold font-sans">Day {dayNum}</span>
                
                {/* Visual state icon */}
                <div className="my-0.5">
                  {isCompleted ? (
                    <div className="bg-emerald-500 text-black rounded-full p-0.5">
                      <Check className="w-3 h-3 stroke-[3px]" />
                    </div>
                  ) : isMilestone ? (
                    <Star className="w-4 h-4 fill-[#ffb800] text-[#ffb800]" />
                  ) : (
                    <span className="text-xs font-sans font-black text-white">{dayNum}</span>
                  )}
                </div>

                <span className="text-[8.5px] font-black tracking-tight whitespace-nowrap flex items-center justify-center text-white">
                  {isMilestone ? "+70" : canCheckInNow ? "علامت بزن" : isCompleted ? "" : <Lock className="w-2.5 h-2.5 text-white stroke-[2.5px]" />}
                </span>
              </div>
            );
          })}
        </div>

        {/* Reward Message Notice */}
        {rewardMsg && (
          <div className="mt-3 text-xs text-emerald-400 font-extrabold leading-relaxed text-right animate-in fade-in slide-in-from-top-1">
            {rewardMsg}
          </div>
        )}

        {/* Best Record Footer */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-500/10 text-xs">
          <div className="flex items-center gap-1.5">
            <History className="w-4 h-4 text-[#ffb800] stroke-[2.5px]" />
            <span className="text-white font-black">رکورد شما:</span>
          </div>
          <span className="font-sans font-black text-[#ffb800]">{bestStreak} <span className="text-white font-black">روز</span></span>
        </div>
      </div>

      {/* Medals and Achievements Box */}
      <div className={`px-2.5 py-4 rounded-xl mb-4 shadow-md border-2 border-[#ffb800]/45 relative overflow-hidden backdrop-blur-md ${isDarkMode ? 'bg-white/10 text-white' : 'bg-white text-gray-900'}`}>
        <div className="flex items-center justify-between mb-2.5 border-b border-gray-500/10 pb-2 px-1">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#ffb800]" />
            <h3 className="font-black text-sm text-white">مدال‌های افتخار</h3>
          </div>
        </div>

        <p className="text-[11px] text-gray-355 font-bold leading-relaxed mb-3 text-right px-1">
          با انجام فعالیت‌ها و رسیدن به حدنصاب‌ها، مدال افتخار کسب کنید تا در کنار نام شما در تمام بخش‌ها نمایش داده شود.
        </p>

        {/* Requirements Progress Info & Simulation Grid */}
        <div className="space-y-1.5">
          {/* 1. Membership Days */}
          <div className="py-1.5 px-2 rounded-lg bg-black/35 border border-white/40 shadow-[0_0_12px_rgba(255,255,255,0.15)]">
            <div className="flex justify-between items-center text-[10px] mb-1 font-bold">
              <span className="text-white">روزهای عضویت:</span>
              <span className="text-white font-sans font-black">{getProgressText(membershipDays, 50, 100, 150)}</span>
            </div>
            
            <div className="flex gap-[10px] h-[5px] w-full bg-transparent mb-1" dir="ltr">
              <div className="relative h-full flex-1 bg-[#a16207]/20 rounded-sm overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#b45309] transition-all duration-300"
                  style={{ width: `${Math.min(100, (membershipDays / 50) * 100)}%` }}
                />
              </div>
              <div className="relative h-full flex-1 bg-[#94a3b8]/20 rounded-sm overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#94a3b8] transition-all duration-300"
                  style={{ width: `${membershipDays < 50 ? 0 : Math.min(100, ((membershipDays - 50) / 50) * 100)}%` }}
                />
              </div>
              <div className="relative h-full flex-1 bg-[#ffb800]/15 rounded-sm overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#ffb800] transition-all duration-300"
                  style={{ width: `${membershipDays < 100 ? 0 : Math.min(100, ((membershipDays - 100) / 50) * 100)}%` }}
                />
              </div>
            </div>

            <div className="flex justify-between items-center text-[8.5px] text-gray-400 font-extrabold leading-none" dir="ltr">
              <span>برنز: <span className="font-sans">50</span></span>
              <span>نقره: <span className="font-sans">100</span></span>
              <span>طلا: <span className="font-sans">150</span></span>
            </div>
          </div>

          {/* 2. Comments Count */}
          <div className="py-1.5 px-2 rounded-lg bg-black/35 border border-white/40 shadow-[0_0_12px_rgba(255,255,255,0.15)]">
            <div className="flex justify-between items-center text-[10px] mb-1 font-bold">
              <span className="text-white">ثبت دیدگاه:</span>
              <span className="text-white font-sans font-black">{getProgressText(commentCount, 100, 200, 300)}</span>
            </div>
            
            <div className="flex gap-[10px] h-[5px] w-full bg-transparent mb-1" dir="ltr">
              <div className="relative h-full flex-1 bg-[#a16207]/20 rounded-sm overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#b45309] transition-all duration-300"
                  style={{ width: `${Math.min(100, (commentCount / 100) * 100)}%` }}
                />
              </div>
              <div className="relative h-full flex-1 bg-[#94a3b8]/20 rounded-sm overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#94a3b8] transition-all duration-300"
                  style={{ width: `${commentCount < 100 ? 0 : Math.min(100, ((commentCount - 100) / 100) * 100)}%` }}
                />
              </div>
              <div className="relative h-full flex-1 bg-[#ffb800]/15 rounded-sm overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#ffb800] transition-all duration-300"
                  style={{ width: `${commentCount < 200 ? 0 : Math.min(100, ((commentCount - 200) / 100) * 100)}%` }}
                />
              </div>
            </div>

            <div className="flex justify-between items-center text-[8.5px] text-gray-400 font-extrabold leading-none" dir="ltr">
              <span>برنز: <span className="font-sans">100</span></span>
              <span>نقره: <span className="font-sans">200</span></span>
              <span>طلا: <span className="font-sans">300</span></span>
            </div>
          </div>

          {/* 3. Invited Count */}
          <div className="py-1.5 px-2 rounded-lg bg-black/35 border border-white/40 shadow-[0_0_12px_rgba(255,255,255,0.15)]">
            <div className="flex justify-between items-center text-[10px] mb-1 font-bold">
              <span className="text-white">دعوت دوستان:</span>
              <span className="text-white font-sans font-black">{getProgressText(invitedCount, 3, 6, 9)}</span>
            </div>
            
            <div className="flex gap-[10px] h-[5px] w-full bg-transparent mb-1" dir="ltr">
              <div className="relative h-full flex-1 bg-[#a16207]/20 rounded-sm overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#b45309] transition-all duration-300"
                  style={{ width: `${Math.min(100, (invitedCount / 3) * 100)}%` }}
                />
              </div>
              <div className="relative h-full flex-1 bg-[#94a3b8]/20 rounded-sm overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#94a3b8] transition-all duration-300"
                  style={{ width: `${invitedCount < 3 ? 0 : Math.min(100, ((invitedCount - 3) / 3) * 100)}%` }}
                />
              </div>
              <div className="relative h-full flex-1 bg-[#ffb800]/15 rounded-sm overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#ffb800] transition-all duration-300"
                  style={{ width: `${invitedCount < 6 ? 0 : Math.min(100, ((invitedCount - 6) / 3) * 100)}%` }}
                />
              </div>
            </div>

            <div className="flex justify-between items-center text-[8.5px] text-gray-400 font-extrabold leading-none" dir="ltr">
              <span>برنز: <span className="font-sans">3</span></span>
              <span>نقره: <span className="font-sans">6</span></span>
              <span>طلا: <span className="font-sans">9</span></span>
            </div>
          </div>

          {/* 4. Introduced Count */}
          <div className="py-1.5 px-2 rounded-lg bg-black/35 border border-white/40 shadow-[0_0_12px_rgba(255,255,255,0.15)]">
            <div className="flex justify-between items-center text-[10px] mb-1 font-bold">
              <span className="text-white">معرفی فیلم یا سریال:</span>
              <span className="text-white font-sans font-black">{getProgressText(introducedCount, 10, 20, 30)}</span>
            </div>
            
            <div className="flex gap-[10px] h-[5px] w-full bg-transparent mb-1" dir="ltr">
              <div className="relative h-full flex-1 bg-[#a16207]/20 rounded-sm overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#b45309] transition-all duration-300"
                  style={{ width: `${Math.min(100, (introducedCount / 10) * 100)}%` }}
                />
              </div>
              <div className="relative h-full flex-1 bg-[#94a3b8]/20 rounded-sm overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#94a3b8] transition-all duration-300"
                  style={{ width: `${introducedCount < 10 ? 0 : Math.min(100, ((introducedCount - 10) / 10) * 100)}%` }}
                />
              </div>
              <div className="relative h-full flex-1 bg-[#ffb800]/15 rounded-sm overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#ffb800] transition-all duration-300"
                  style={{ width: `${introducedCount < 20 ? 0 : Math.min(100, ((introducedCount - 20) / 10) * 100)}%` }}
                />
              </div>
            </div>

            <div className="flex justify-between items-center text-[8.5px] text-gray-400 font-extrabold leading-none" dir="ltr">
              <span>برنز: <span className="font-sans">10</span></span>
              <span>نقره: <span className="font-sans">20</span></span>
              <span>طلا: <span className="font-sans">30</span></span>
            </div>
          </div>

          {/* 5. Likes Received */}
          <div className="py-1.5 px-2 rounded-lg bg-black/35 border border-white/40 shadow-[0_0_12px_rgba(255,255,255,0.15)]">
            <div className="flex justify-between items-center text-[10px] mb-1 font-bold">
              <span className="text-white">لایک‌های دریافتی:</span>
              <span className="text-white font-sans font-black">{getProgressText(likesReceived, 500, 1000, 1500)}</span>
            </div>
            
            <div className="flex gap-[10px] h-[5px] w-full bg-transparent mb-1" dir="ltr">
              <div className="relative h-full flex-1 bg-[#a16207]/20 rounded-sm overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#b45309] transition-all duration-300"
                  style={{ width: `${Math.min(100, (likesReceived / 500) * 100)}%` }}
                />
              </div>
              <div className="relative h-full flex-1 bg-[#94a3b8]/20 rounded-sm overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#94a3b8] transition-all duration-300"
                  style={{ width: `${likesReceived < 500 ? 0 : Math.min(100, ((likesReceived - 500) / 500) * 100)}%` }}
                />
              </div>
              <div className="relative h-full flex-1 bg-[#ffb800]/15 rounded-sm overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#ffb800] transition-all duration-300"
                  style={{ width: `${likesReceived < 1000 ? 0 : Math.min(100, ((likesReceived - 1000) / 500) * 100)}%` }}
                />
              </div>
            </div>

            <div className="flex justify-between items-center text-[8.5px] text-gray-400 font-extrabold leading-none" dir="ltr">
              <span>برنز: <span className="font-sans">500</span></span>
              <span>نقره: <span className="font-sans">1000</span></span>
              <span>طلا: <span className="font-sans">1500</span></span>
            </div>
          </div>

          {/* 6. Ratings Count */}
          <div className="py-1.5 px-2 rounded-lg bg-black/35 border border-white/40 shadow-[0_0_12px_rgba(255,255,255,0.15)]">
            <div className="flex justify-between items-center text-[10px] mb-1 font-bold">
              <span className="text-white">امتیاز به فیلم و سریال:</span>
              <span className="text-white font-sans font-black">{getProgressText(ratingsCount, 100, 200, 300)}</span>
            </div>
            
            <div className="flex gap-[10px] h-[5px] w-full bg-transparent mb-1" dir="ltr">
              <div className="relative h-full flex-1 bg-[#a16207]/20 rounded-sm overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#b45309] transition-all duration-300"
                  style={{ width: `${Math.min(100, (ratingsCount / 100) * 100)}%` }}
                />
              </div>
              <div className="relative h-full flex-1 bg-[#94a3b8]/20 rounded-sm overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#94a3b8] transition-all duration-300"
                  style={{ width: `${ratingsCount < 100 ? 0 : Math.min(100, ((ratingsCount - 100) / 100) * 100)}%` }}
                />
              </div>
              <div className="relative h-full flex-1 bg-[#ffb800]/15 rounded-sm overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#ffb800] transition-all duration-300"
                  style={{ width: `${ratingsCount < 200 ? 0 : Math.min(100, ((ratingsCount - 200) / 100) * 100)}%` }}
                />
              </div>
            </div>

            <div className="flex justify-between items-center text-[8.5px] text-gray-400 font-extrabold leading-none" dir="ltr">
              <span>برنز: <span className="font-sans">100</span></span>
              <span>نقره: <span className="font-sans">200</span></span>
              <span>طلا: <span className="font-sans">300</span></span>
            </div>
          </div>
        </div>

        {/* Test Section */}
        <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-col gap-1.5">
          <span className="text-[9.5px] text-white/50 font-black px-1">شبیه‌ساز ارتقای فعالیت‌ها (مخصوص تست):</span>
          <div className="flex flex-wrap gap-1">
            <button
              onClick={() => {
                localStorage.setItem('userRegistered', 'true');
                const regDate = Date.now() - 60 * 24 * 60 * 60 * 1000;
                localStorage.setItem('user_registered_time', String(regDate));
                localStorage.setItem('user_comments_count', '120');
                localStorage.setItem('user_invited_count', '4');
                localStorage.setItem('user_introduced_count', '12');
                localStorage.setItem('user_likes_received', '600');
                localStorage.setItem('user_ratings_count', '120');

                setMembershipDays(60);
                setCommentCount(120);
                setInvitedCount(4);
                setIntroducedCount(12);
                setLikesReceived(600);
                setRatingsCount(120);

                window.dispatchEvent(new Event('medalUpdated'));
              }}
              className="flex-1 py-1 px-1.5 bg-amber-800/20 hover:bg-amber-800/30 border border-amber-600/30 rounded text-[9.5px] font-black text-amber-500 transition-all text-center leading-tight whitespace-nowrap cursor-pointer"
            >
              برنز 🥉
            </button>
            <button
              onClick={() => {
                localStorage.setItem('userRegistered', 'true');
                const regDate = Date.now() - 110 * 24 * 60 * 60 * 1000;
                localStorage.setItem('user_registered_time', String(regDate));
                localStorage.setItem('user_comments_count', '220');
                localStorage.setItem('user_invited_count', '7');
                localStorage.setItem('user_introduced_count', '22');
                localStorage.setItem('user_likes_received', '1100');
                localStorage.setItem('user_ratings_count', '220');

                setMembershipDays(110);
                setCommentCount(220);
                setInvitedCount(7);
                setIntroducedCount(22);
                setLikesReceived(1100);
                setRatingsCount(220);

                window.dispatchEvent(new Event('medalUpdated'));
              }}
              className="flex-1 py-1 px-1.5 bg-slate-500/20 hover:bg-slate-500/30 border border-slate-400/30 rounded text-[9.5px] font-black text-slate-300 transition-all text-center leading-tight whitespace-nowrap cursor-pointer"
            >
              نقره 🥈
            </button>
            <button
              onClick={() => {
                localStorage.setItem('userRegistered', 'true');
                const regDate = Date.now() - 160 * 24 * 60 * 60 * 1000;
                localStorage.setItem('user_registered_time', String(regDate));
                localStorage.setItem('user_comments_count', '320');
                localStorage.setItem('user_invited_count', '10');
                localStorage.setItem('user_introduced_count', '35');
                localStorage.setItem('user_likes_received', '1600');
                localStorage.setItem('user_ratings_count', '310');

                setMembershipDays(160);
                setCommentCount(320);
                setInvitedCount(10);
                setIntroducedCount(35);
                setLikesReceived(1600);
                setRatingsCount(310);

                window.dispatchEvent(new Event('medalUpdated'));
              }}
              className="flex-1 py-1 px-1.5 bg-[#ffb800]/10 hover:bg-[#ffb800]/20 border border-[#ffb800]/25 rounded text-[9.5px] font-black text-yellow-400 transition-all text-center leading-tight whitespace-nowrap cursor-pointer"
            >
              طلا 🥇
            </button>
            <button
              onClick={() => {
                localStorage.setItem('userRegistered', 'false');
                localStorage.removeItem('user_registered_time');
                localStorage.setItem('user_comments_count', '0');
                localStorage.setItem('user_invited_count', '0');
                localStorage.setItem('user_introduced_count', '0');
                localStorage.setItem('user_likes_received', '0');
                localStorage.setItem('user_ratings_count', '0');

                setMembershipDays(0);
                setCommentCount(0);
                setInvitedCount(0);
                setIntroducedCount(0);
                setLikesReceived(0);
                setRatingsCount(0);

                window.dispatchEvent(new Event('medalUpdated'));
              }}
              className="flex-1 py-1 px-1.5 bg-red-950/20 hover:bg-red-950/30 border border-red-500/25 rounded text-[9.5px] font-black text-red-400 transition-all text-center leading-tight whitespace-nowrap cursor-pointer"
            >
              ریست
            </button>
          </div>
        </div>
      </div>

      {/* simulated Video Ad section */}
      <div className={`p-5 rounded-xl mb-4 shadow-md border-2 border-[#ffb800]/45 relative overflow-hidden ${isDarkMode ? 'bg-white/10 text-white' : 'bg-white text-gray-900'}`}>
        <div className="flex items-center justify-between mb-3 border-b border-gray-500/10 pb-2">
          <div className="flex items-center gap-2">
            <Tv className="w-5 h-5 text-[#ffb800]" />
            <h3 className={`font-black text-sm text-white`}>تماشای تبلیغ</h3>
          </div>
        </div>

        <p className="text-xs text-white font-black leading-relaxed mb-4">
          با تماشای یک ویدیوی تبلیغاتی، <span className="text-[#ffb800] font-black">10 سکه</span> به موجودی خود اضافه کنید.
        </p>

        <button
          onClick={handleStartAd}
          disabled={isWatchingAd}
          className="w-full py-3 bg-[#ffb800] hover:bg-yellow-500 disabled:opacity-50 text-black font-extrabold text-xs rounded-xl transition-colors shadow-md flex items-center justify-center gap-2"
        >
          <Play className="w-4 h-4 fill-black stroke-black opacity-90" />
          <span>تماشای تبلیغات</span>
        </button>
      </div>

      {/* Navigation Options */}
      <div className={`p-4 rounded-xl mb-4 shadow-md border-2 border-[#ffb800]/45 ${isDarkMode ? 'bg-white/10' : 'bg-white'}`}>
        <div className="flex flex-col gap-2">
          <button 
            onClick={onSupportClick}
            className={`flex items-center p-3 rounded-xl transition-colors w-full text-right ${isDarkMode ? 'hover:bg-white/10 bg-white/5' : 'hover:bg-gray-50 bg-gray-50/55'}`}
          >
            <Headset className="w-5 h-5 text-[#3399ff] stroke-[2.5px] ml-3" />
            <span className="text-sm font-black text-white">پشتیبانی</span>
          </button>
          
          <button 
            onClick={onRulesClick}
            className={`flex items-center p-3 rounded-xl transition-colors w-full text-right ${isDarkMode ? 'hover:bg-white/10 bg-white/5' : 'hover:bg-gray-50 bg-gray-50/55'}`}
          >
            <ShieldCheck className="w-5 h-5 text-[#10b981] ml-3" />
            <span className="text-sm font-black text-white">قوانین و مقررات</span>
          </button>
          
          <button 
            onClick={onDownloadAppClick}
            className={`flex items-center p-3 rounded-xl transition-colors w-full text-right ${isDarkMode ? 'hover:bg-white/10 bg-white/5' : 'hover:bg-gray-50 bg-gray-50/55'}`}
          >
            <Download className="w-5 h-5 text-[#ff9100] stroke-[2.5px] ml-3" />
            <span className="text-sm font-black text-white">دانلود برنامه</span>
          </button>
        </div>
      </div>

      {isEditOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200" dir="rtl">
          <div className={`w-full max-w-sm rounded-2xl p-5 border shadow-2xl relative ${isDarkMode ? 'bg-[#121212] border-white/10 text-white' : 'bg-white border-gray-200 text-gray-900'}`}>
            <h3 className="font-bold text-base mb-4 text-center">ویرایش اطلاعات پروفایل</h3>
            
            {/* Name Input */}
            <div className="mb-4">
              <label className="block text-xs font-semibold mb-1.5 opacity-85">نام کاربری جدید (حداکثر ۱۵ حرف):</label>
              <input 
                type="text" 
                value={editName}
                onChange={(e) => {
                  const cleaned = filterUsernameInput(e.target.value);
                  setEditName(cleaned.slice(0, 15));
                }}
                maxLength={15}
                className={`w-full text-sm font-medium px-4 py-2.5 rounded-xl border outline-none transition-all ${isDarkMode ? 'bg-white/5 border-white/10 focus:border-[#ffb800] text-white' : 'bg-gray-50 border-gray-200 focus:border-[#ffb800] text-gray-900'}`}
                placeholder="نام خود را بنویسید..."
              />
            </div>

            {/* Selector Tabs Header */}
            <div className="mb-3 flex items-center justify-between border-b pb-2 border-zinc-200/5 dark:border-white/5">
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setActiveEditTab('avatar')}
                  className={`text-xs font-black pb-1 border-b-2 transition-all ${activeEditTab === 'avatar' ? 'border-[#ffb800] text-[#ffb800]' : 'border-transparent text-gray-400 hover:text-white'}`}
                >
                  انتخاب آواتار
                </button>
                <button
                  type="button"
                  onClick={() => setActiveEditTab('sticker')}
                  className={`text-xs font-black pb-1 border-b-2 transition-all ${activeEditTab === 'sticker' ? 'border-[#ffb800] text-[#ffb800]' : 'border-transparent text-gray-400 hover:text-white'}`}
                >
                  انتخاب استیکر
                </button>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#ffb800]/10 border border-[#ffb800]/30 text-[#ffb800] shrink-0">
                <span className="font-extrabold text-sm font-sans text-[#ffb800]">{userCoins}</span>
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="9" fill="#FFD700" stroke="#D4AF37" strokeWidth="1.5" />
                  <text x="12" y="15.5" fill="#8B6508" fontSize="12" fontWeight="950" textAnchor="middle" fontFamily="sans-serif">$</text>
                </svg>
              </div>
            </div>

            {/* Tab Contents */}
            {activeEditTab === 'avatar' ? (
              /* Avatar Grid */
              <div className="grid grid-cols-3 gap-2 mb-4 max-h-52 overflow-y-auto pr-1">
                {AVATARS.map((av) => {
                  const isOwned = purchasedAvatars.includes(av.id);
                  const isSelected = tempSelectedAvatar === av.id;
                  return (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => setTempSelectedAvatar(av.id)}
                      className={`p-2 rounded-xl border flex flex-col items-center gap-1.5 transition-all relative ${
                        isSelected 
                          ? 'border-[#ffb800] bg-[#ffb800]/5 scale-102 ring-1 ring-[#ffb800]/30 font-bold' 
                          : (isDarkMode ? 'border-white/5 bg-white/5 hover:bg-white/10' : 'border-gray-200 bg-gray-50 hover:bg-gray-100')
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-tr ${av.color} flex items-center justify-center text-2xl shadow-sm`}>
                        {av.emoji}
                      </div>
                      <span className="text-[10px] font-bold truncate max-w-full text-center">{av.name}</span>
                      <span className="text-[9px] font-semibold opacity-85">
                        {isOwned ? (
                          <span className="text-[#ffb800]">خریداری شده</span>
                        ) : (
                          <span className="text-[#ffb800] flex items-center gap-0.5 justify-center font-sans">
                            {av.price} <span className="text-[8px] font-vazirmatn">سکه</span>
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              /* Sticker Grid */
              <div className="grid grid-cols-3 gap-2 mb-4 max-h-52 overflow-y-auto pr-1">
                {STICKERS.map((st) => {
                  const isOwned = purchasedStickers.includes(st.id);
                  const isSelected = tempSelectedSticker === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setTempSelectedSticker(st.id)}
                      className={`p-2.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all relative ${
                        isSelected 
                          ? 'border-[#ffb800] bg-[#ffb800]/5 scale-102 ring-1 ring-[#ffb800]/30 font-bold' 
                          : (isDarkMode ? 'border-white/5 bg-white/5 hover:bg-white/10' : 'border-gray-200 bg-gray-50 hover:bg-gray-100')
                      }`}
                    >
                      <div className="w-12 h-12 rounded-xl bg-black/20 flex items-center justify-center p-1.5 relative overflow-hidden">
                        <img src={st.url} alt={st.name} className="w-10 h-10 object-contain" referrerPolicy="no-referrer" />
                      </div>
                      <span className="text-[10px] font-bold truncate max-w-full text-center">{st.name}</span>
                      <span className="text-[9px] font-semibold opacity-85">
                        {isOwned ? (
                          <span className="text-[#ffb800]">خریداری شده</span>
                        ) : (
                          <span className="text-[#ffb800] flex items-center gap-0.5 justify-center font-sans font-black">
                            {st.price} <span className="text-[8px] font-vazirmatn">سکه</span>
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Alert / Notice msg inside Modal */}
            {modalNotice && (
              <div className={`mb-4 p-2.5 rounded-xl text-xs text-center font-bold border transition-all ${
                modalNotice.type === 'success' ? 'bg-[#ffb800]/10 border-[#ffb800]/20 text-[#ffb800] font-extrabold' : 'bg-red-500/10 border-red-500/20 text-red-500'
              }`}>
                {modalNotice.msg}
              </div>
            )}

            {/* Action buttons */}
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                disabled={isPurchasing}
                className="flex-grow py-2.5 bg-[#ffb800] hover:bg-yellow-500 disabled:opacity-50 text-black font-extrabold text-sm rounded-xl transition-colors shadow-md flex items-center justify-center gap-1.5"
              >
                {getActionButtonText()}
              </button>
              <button
                onClick={() => {
                  setIsEditOpen(false);
                  setTempSelectedAvatar(selectedAvatar);
                  setTempSelectedSticker(null);
                  setEditName(userName);
                  setModalNotice(null);
                }}
                className={`py-2.5 px-4 font-bold text-sm rounded-xl transition-colors border ${isDarkMode ? 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-300' : 'bg-gray-100 hover:bg-gray-200 border-gray-200 text-gray-700'}`}
              >
                انصراف
              </button>
            </div>
          </div>
        </div>
      )}

      {isWatchingAd && (
        <div id="video-ad-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-in fade-in duration-200" dir="rtl">
          <div className="w-full max-w-sm rounded-2xl p-5 border border-white/10 bg-[#0d0d0d] text-white shadow-2xl relative overflow-hidden flex flex-col items-center">
            
            {/* Header */}
            <div className="w-full flex justify-between items-center mb-4">
              <span className="text-xs font-semibold text-gray-400">تیزر فیلم‌های برتر این هفته</span>
              <div className="px-2.5 py-0.5 rounded-full bg-red-600/20 text-red-500 border border-red-600/30 text-[10px] font-black animate-pulse flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                پخش زنده تبلیغ
              </div>
            </div>

            {/* Video Canvas Box */}
            <div className="w-full aspect-video rounded-xl bg-gray-900 border border-white/5 relative overflow-hidden shadow-inner flex items-center justify-center mb-4">
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/40 via-red-950/30 to-black animate-pulse" />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                <span className="text-3xl mb-1 select-none animate-bounce">🎬</span>
                <h4 className="text-xs font-black text-white px-2 py-0.5 rounded bg-black/50 backdrop-blur-xs">شوالیه تاریکی (The Dark Knight)</h4>
                <p className="text-[9px] text-gray-400 mt-1">برنده دو جایزه اسکار و از بهترین آثار سینمایی تاریخ</p>
              </div>

              <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-md text-white font-sans font-black text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5">
                <span>{adCountdown > 0 ? `${adCountdown}s` : 'پایان'}</span>
                {adCountdown > 0 && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />}
              </div>

              <div className="absolute bottom-2 left-2 flex items-center gap-2">
                <button 
                  onClick={() => setAdMuted(!adMuted)} 
                  className="p-1.5 rounded-lg bg-black/60 hover:bg-black/80 transition-colors text-white"
                >
                  {adMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
                <div 
                  className="h-full bg-red-600 transition-all duration-1000 ease-linear"
                  style={{ width: `${((10 - adCountdown) / 10) * 100}%` }}
                />
              </div>
            </div>

            {/* Text details */}
            <div className="w-full text-center py-2">
              {adCountdown > 0 ? (
                <div className="flex flex-col items-center gap-1.5">
                  <div className="text-xs font-bold text-gray-300">در حال تماشای تیزر برای دریافت جایزه...</div>
                  <div className="text-[10px] text-yellow-500 font-medium">لطفا تا اتمام زمان ویدیو صبور باشید (خروج قبل از پایان = عدم هدیه)</div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 animate-in zoom-in-95 duration-300">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-xl">✓</div>
                  <h4 className="text-sm font-black text-emerald-400">۱۰ سکه با موفقیت به حساب شما اضافه شد!</h4>
                  <p className="text-[10px] text-gray-300">موجودی جدید شما: <span className="font-sans font-black text-[#ffb800]">{userCoins}</span> سکه</p>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="w-full mt-4 flex gap-2">
              {adCountdown > 0 ? (
                <button
                  onClick={() => setIsWatchingAd(false)}
                  className="w-full py-2.5 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white font-bold text-xs rounded-xl border border-white/5 transition-all text-center"
                >
                  انصراف و لغو تبلیغ
                </button>
              ) : (
                <button
                  onClick={() => setIsWatchingAd(false)}
                  className="w-full py-2.5 bg-[#ffb800] hover:bg-yellow-500 text-black font-extrabold text-xs rounded-xl shadow-md transition-all text-center"
                >
                  بستن و دریافت سکه
                </button>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
export default ProfilePage;
