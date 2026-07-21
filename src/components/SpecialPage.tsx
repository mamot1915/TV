import React, { useState, useEffect, useRef } from 'react';
import { 
  Crown, Search, Play, Clock, Eye, Star, Heart, Share2, 
  Sparkles, Flame, Mic, Podcast, Dumbbell, Calendar, Info, PlayCircle, ChevronLeft, ChevronRight, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SpecialVideo {
  id: number;
  title: string;
  category: string;
  duration: string;
  views: string;
  rating: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  director: string;
  badge?: string;
  releasedDate: string;
  likes: string;
}

const EXCLUSIVE_VIDEOS: SpecialVideo[] = [
  // ROW 1: جديدترين ويديوها (Latest Uploaded)
  {
    id: 1001,
    title: 'مستند سینمایی «حماسه آتش و فولاد: ناگفته‌های خاندان اژدها»',
    category: 'جدیدترین',
    duration: '۳۲ دقیقه',
    views: '۴۲.۵ هزار بازدید',
    rating: '۹.۸',
    description: 'مستندی عمیق، انحصاری و جذاب از روند ساخت، بازیگری، چالش‌های فیلم‌برداری و تکنولوژی‌های شبیه‌سازی اژدها در فصل جدید سریال خاندان اژدها. مصاحبه‌های دیدنی با کارگردان‌های جلوه‌های ویژه و طراحان هنری.',
    thumbnail: 'https://images.unsplash.com/photo-1608889175123-8ec330b86f84?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    director: 'تیم مستندهای اختصاصی سنترال',
    badge: 'داغ',
    releasedDate: '۱۴۰۵/۰۲/۱۵',
    likes: '۱۲.۳ هزار پسند'
  },
  {
    id: 1002,
    title: 'تیزر رسمی و انحصاری سریال حماسی مارکوپولو [کیفیت ۴K]',
    category: 'جدیدترین',
    duration: '۳ دقیقه',
    views: '۶۴.۹ هزار بازدید',
    rating: '۹.۵',
    description: 'اولین نگاه رسمی و تفصیلی به جلوه‌های بصری خیره‌کننده و روایت داستانی جدیدترین محصول تاریخ حماسی مارکوپولو با تحلیل اختصاصی سازندگان و کارگردانان هنری اثر.',
    thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    director: 'استودیو مارکوپولو اینترنشنال',
    badge: 'پیش‌نمایش ویژه',
    releasedDate: '۱۴۰۵/۰۳/۱۰',
    likes: '۱۵.۱ هزار پسند'
  },
  {
    id: 1003,
    title: 'پشت صحنه اختصاصی «پیدایش شوالیه: گشت‌و‌گذار در لوکیشن‌ها»',
    category: 'جدیدترین',
    duration: '۱۸ دقیقه',
    views: '۲۸.۱ هزار بازدید',
    rating: '۹.۱',
    description: 'سفر به اعماق لوکیشن‌های رازآلود و زیبای ایرلند شمالی و قلعه‌های باستانی اسکاتلند که دنیای وستروس جدید را در سریال شوالیه هفت پادشاهی شکل داده‌اند. با حضور جرج آر آر مارتین.',
    thumbnail: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    director: 'تیم تولید و تدارکات سنترال دی',
    badge: 'لوکیشن‌ها',
    releasedDate: '۱۴۰۵/۰۳/۰۲',
    likes: '۸.۷ هزار پسند'
  },
  {
    id: 1004,
    title: 'خلاصه دیدنی و صحنه‌های حذف‌شده انیمیشن پاندای کونگ‌فوکار ۴',
    category: 'جدیدترین',
    duration: '۱۲ دقیقه',
    views: '۳۵.۲ هزار بازدید',
    rating: '۸.۹',
    description: 'بررسی شوخی‌های خنده‌دار و ایده‌های داستانی رد شده در نسخه نهایی انیمیشن پاندای کونگ‌فوکار ۴ همراه با استوری‌بوردهای اولیه طراحی شده توسط طراح ارشد دریم‌ورکس.',
    thumbnail: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    director: 'تیم بررسی انیمیشن سنترال',
    badge: 'انیمیشن',
    releasedDate: '۱۴۰۵/۰۲/۲۸',
    likes: '۱۰.۴ هزار پسند'
  },

  // ROW 2: محبوب‌ترين و داغ‌ترين‌ها (Most Popular / Hot)
  {
    id: 1011,
    title: 'تحلیل علمی و تخصصی «کیهان و زمان در میان‌ستاره‌ای کریستوفر نولان»',
    category: 'محبوب‌ترین',
    duration: '۴۵ دقیقه',
    views: '۱۹۲.۳ هزار بازدید',
    rating: '۹.۹',
    description: 'فیزیکدانان برجسته با همکاری استودیوی ما به واکاوی سیاهچاله گارگانچوا، کرم‌چاله‌ها، اتساع زمان و بعد پنجم در فیلم شاهکار «Interstellar» می‌پردازند. همراه با توضیحات شنیدنی شخص نولان.',
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    director: 'بخش علمی آکادمی سنترال',
    badge: 'شاهکار',
    releasedDate: '۱۴۰۵/۰۱/۲۸',
    likes: '۳۹.۴ هزار پسند'
  },
  {
    id: 1012,
    title: '۱۰ سکانس خارق‌العاده که تاریخ سینمای جهان را دگرگون ساختند',
    category: 'محبوب‌ترین',
    duration: '۲۶ دقیقه',
    views: '۱۴۸.۵ هزار بازدید',
    rating: '۹.۷',
    description: 'از سینمای کلاسیک تا شاهکارهای ماتریکس و تلقین؛ بررسی تکنیک‌های گران‌قیمت تصویربرداری، نوآوری‌های دکوپاژ و تدوین سکانس‌هایی که استانداردهای جدیدی خلق کردند.',
    thumbnail: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    director: 'دپارتمان تحلیل سینما سنترال',
    badge: 'ویژه',
    releasedDate: '۱۴۰۴/۱۲/۲۰',
    likes: '۲۹.۸ هزار پسند'
  },
  {
    id: 1013,
    title: 'اسرار پنهان و روان‌شناسی شخصیت ال‌جی‌بی‌تی و جوکر در سه‌گانه بتمن',
    category: 'محبوب‌ترین',
    duration: '۳۱ دقیقه',
    views: '۱۲۵.۳ هزار بازدید',
    rating: '۹.۶',
    description: 'بررسی عمیق تقابل فلسفی خیر و شر در بتمن کریستوفر نولان، روان‌شناسی نهیلیستی شاهکار واکین فینیکس و نگاهی به هرج و مرج‌های واقعی اجتماعی.',
    thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    director: 'کیهان روان‌شناختی',
    badge: 'تحلیلی',
    releasedDate: '۱۴۰۵/۰۱/۱۵',
    likes: '۲۴.۶ هزار پسند'
  },
  {
    id: 1014,
    title: 'فیلم کوتاه برنده جایزه اسکار «جهان بلورین زمان»',
    category: 'محبوب‌ترین',
    duration: '۱۵ دقیقه',
    views: '۸۹.۴ هزار بازدید',
    rating: '۹.۳',
    description: 'یک درام فانتزی کوتاه و به شدت تحت تاثیرگذار درباره دختری که قادر است زمان را در قالب اجسام بلادین فیزیکی ذخیره و دوباره زندگی کند.',
    thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    director: 'هنرکده مستقل توکیو',
    badge: 'اسکار گرفته',
    releasedDate: '۱۴۰۴/۱۱/۰۵',
    likes: '۱۸.۲ هزار پسند'
  },

  // ROW 3: مصاحبه‌ها (Interviews)
  {
    id: 1021,
    title: 'گفتگوی جنجالی و اختصاصی با سعید روستایی درباره فیلم برادران لیلا',
    category: 'مصاحبه‌ها',
    duration: '۵۸ دقیقه',
    views: '۷۶.۲ هزار بازدید',
    rating: '۹.۴',
    description: 'سعید روستایی در این گفتگوی صریح به چالش‌های نگارش فیلمنامه پرجزئیات، همکاری با نوید محمدزاده و ترانه علیدوستی و لایه‌های پنهان اجتماعی فیلم می‌پردازد.',
    thumbnail: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    director: 'استودیو مرکزی مصاحبه سنترال',
    badge: 'جنجالی',
    releasedDate: '۱۴۰۵/۰۲/۲۲',
    likes: '۱۴.۳ هزار پسند'
  },
  {
    id: 1022,
    title: 'رازهای موسیقی متن تلماسه ۲: ملاقات صوتی با هانز زیمر در استودیو',
    category: 'مصاحبه‌ها',
    duration: '۲۴ دقیقه',
    views: '۵۸.۹ هزار بازدید',
    rating: '۹.۷',
    description: 'هانز زیمر آهنگساز افسانه‌ای تاریخ سینما نشان می‌دهد چطور تکنیک‌های جدید صداهای کویری، اوازهای بادیه نشینان خیالی و حس مهیب شن‌ها را در آثارش پیاده کرده است.',
    thumbnail: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    director: 'تیم گزارش‌های بین‌المللی سنترال',
    badge: 'موسیقی متن',
    releasedDate: '۱۴۰۵/۰۲/۰۳',
    likes: '۱۲.۸ هزار پسند'
  },
  {
    id: 1023,
    title: 'مصاحبه اختصاصی با کریستوفر نولان در جریان پیش اکران فیلم غریب جان',
    category: 'مصاحبه‌ها',
    duration: '۳۵ دقیقه',
    views: '۹۴.۱ هزار بازدید',
    rating: '۹.۸',
    description: 'نولان از علاقه فراوانش به جلوه‌های فیزیکی و امتناعش از CGI صحبت می‌کند و رازهای ضبط نمای عظیم هسته‌ای اوپنهایمر بدون استفاده از جلوه‌های رایانه‌ای را می‌گوید.',
    thumbnail: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    director: 'رسانه رسمی سینما پلاس',
    badge: 'ویژه نولان',
    releasedDate: '۱۴۰۵/۰۱/۱۰',
    likes: '۲۱.۵ هزار پسند'
  },

  // ROW 4: پادکست‌ها (Podcasts)
  {
    id: 1031,
    title: 'پادکست اختصاصی سینمای امروز - قسمت ۱۲: آیا هوش مصنوعی خلاقیت را می‌کشد؟',
    category: 'پادکست‌ها',
    duration: '۴۲ دقیقه',
    views: '۱۲.۳ هزار بازدید',
    rating: '۹.۰',
    description: 'میزگرد هیجان انگیز با منتقدین برتر پیرامون ورود هوش مصنوعی به نویسندگی، طراحی بازیگران دیجیتالی و آینده مبهم هالیوود و سینمای خلاق.',
    thumbnail: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    director: 'رادیو پادکست سنترال',
    badge: 'اپیزود جدید',
    releasedDate: '۱۴۰۵/۰۳/۰۴',
    likes: '۳.۴ هزار پسند'
  },
  {
    id: 1032,
    title: 'پادکست رادیو دیالوگ - بررسی روانشناختی جوکر ۱ و ۲: جنون همگانی',
    category: 'پادکست‌ها',
    duration: '۵۰ دقیقه',
    views: '۱۸.۴ هزار بازدید',
    rating: '۹.۲',
    description: 'تحلیل روانپریشی آرتور فلک، موسیقی متن دلهره‌آور هیلدور گونادوتیر و چرایی ناموفق بودن اکران نسخه موزیکال دوم جوکر در دایره طرفداران.',
    thumbnail: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    director: 'پادکست روانکاوی سینما',
    badge: 'شنیدنی',
    releasedDate: '۱۴۰۵/۰۲/۱۸',
    likes: '۵.۲ هزار پسند'
  },
  {
    id: 1033,
    title: 'پادکست مستند جعبه جادویی - تاریخچه تکامل سینمای دلهره از هیچکاک تا جردن پیل',
    category: 'پادکست‌ها',
    duration: '۳۸ دقیقه',
    views: '۱۵.۶ هزار بازدید',
    rating: '۸.۹',
    description: 'چگونه تعریف ترس در سینما دگرگون شد؟ گذر از جامپ اسکرهای ارزان قیمت کلاسیک به لایه‌های وحشت روانشناختی پنهان در فیلم‌های نوین.',
    thumbnail: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    director: 'دویست سال سینما',
    releasedDate: '۱۴۰۵/۰۱/۳۰',
    likes: '۴.۱ هزار پسند'
  },

  // ROW 5: ورزش (Sports)
  {
    id: 1041,
    title: 'مستند سینمایی «امپراتوری ذهن: فراتر از اراده کریستیانو رونالدو»',
    category: 'ورزش',
    duration: '۳۶ دقیقه',
    views: '۹۸.۴ هزار بازدید',
    rating: '۹.۹',
    description: 'نگاهی کاملا شخصی و متفاوت به تمرینات طاقت‌فرسا، رژیم غذایی علمی، خواب‌های منقطع و فداکاری‌های بی‌حدومرز کریستیانو رونالدو برای ماندن در اوج آمادگی در ۴۱ سالگی.',
    thumbnail: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    director: 'شبکه مستند ورزشی سنمیار',
    badge: 'پرطرفدار',
    releasedDate: '۱۴۰۵/۰۳/۰۱',
    likes: '۲۹.۳ هزار پسند'
  },
  {
    id: 1042,
    title: 'آن سوی رینگ: پشت پرده تمرینات فول کنتاکت قهرمانان سنگین‌وزن UFC',
    category: 'ورزش',
    duration: '۲۲ دقیقه',
    views: '۴۹.۱ هزار بازدید',
    rating: '۹.۴',
    description: 'گزارش اختصاصی از کمپ‌های مبارزه وحشیانه یاران جون جونز و دیگر فوق ستارگان هنرهای رزمی ترکیبی، واکاوی استقامت روانی و رژیم‌های کاهش وزن شدید.',
    thumbnail: 'https://images.unsplash.com/photo-1517438476312-10d79c019309?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    director: 'رزمی‌کاران سنترال دی',
    badge: 'خشن و مهیج',
    releasedDate: '۱۴۰۵/۰۲/۱۴',
    likes: '۱۱.۴ هزار پسند'
  },
  {
    id: 1043,
    title: 'مستند بسکتبال NBA: تحلیل عددی فیزیک پرتاب برترین شوتزن‌های جهان',
    category: 'ورزش',
    duration: '۱۷ دقیقه',
    views: '۳۱.۲ هزار بازدید',
    rating: '۹.۱',
    description: 'فیزیک پرتاب‌های ۳ امتیازی استقن کری چطور کار می‌کند؟ تحلیل عمیق زاویه رها کردن توپ، حرکت مکانیکی مچ دست و تعادل بی‌نظیر حین اوج گرفتن هوایی.',
    thumbnail: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    director: 'آزمایشگاه علوم ورزشی NBA',
    badge: 'آنالیز علمی',
    releasedDate: '۱۴۰۵/۰۲/۰۶',
    likes: '۸.۹ هزار پسند'
  }
];

export default function SpecialPage({ isDarkMode, onItemClick }: { isDarkMode: boolean, onItemClick?: (item: any) => void }) {
  const [selectedVideo, setSelectedVideo] = useState<SpecialVideo | null>(EXCLUSIVE_VIDEOS[0]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [likedVideos, setLikedVideos] = useState<number[]>([]);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Group references for horizontal scrolling in categories
  const scrollContainerRefs = {
    latest: useRef<HTMLDivElement>(null),
    popular: useRef<HTMLDivElement>(null),
    interviews: useRef<HTMLDivElement>(null),
    podcasts: useRef<HTMLDivElement>(null),
    sports: useRef<HTMLDivElement>(null),
  };

  // Scroll function
  const handleScroll = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = 340;
      ref.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const toggleLike = (id: number) => {
    setLikedVideos(prev => 
      prev.includes(id) ? prev.filter(vidId => vidId !== id) : [...prev, id]
    );
  };

  // Filter video list based on dedicated search bar at the top!
  const filteredVideosForSearch = EXCLUSIVE_VIDEOS.filter(video => 
    video.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    video.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
    video.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Separate lists for carousels
  const latestUploaded = EXCLUSIVE_VIDEOS.filter(v => v.category === 'جدیدترین');
  const popularAndHot = EXCLUSIVE_VIDEOS.filter(v => v.category === 'محبوب‌ترین');
  const interviews = EXCLUSIVE_VIDEOS.filter(v => v.category === 'مصاحبه‌ها');
  const podcasts = EXCLUSIVE_VIDEOS.filter(v => v.category === 'پادکست‌ها');
  const sports = EXCLUSIVE_VIDEOS.filter(v => v.category === 'ورزش');

  return (
    <div className={`min-h-screen pb-32 ${isDarkMode ? 'bg-[#09090b] text-white' : 'bg-zinc-50 text-zinc-900'} transition-all`} dir="rtl" id="special-vip-theater">
      
      {/* Header Banner & Dedicated Search Input */}
      <div className={`border-b ${isDarkMode ? 'border-zinc-800 bg-[#0c0c0e]/95' : 'border-zinc-200 bg-white/95'} py-5 px-6 sticky top-0 z-40 backdrop-blur-md transition-colors`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/10 rounded-2xl border border-amber-500/20">
              <Crown className="w-8 h-8 text-[#ffb800] filter drop-shadow-[0_0_4px_rgba(250,204,21,0.5)] animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight text-right flex items-center gap-2">
                ویدیوهای اختصاصی و ویژه <span className="text-[10px] bg-amber-400 text-black px-2 py-0.5 rounded-full font-black">Cinema Central Exclusive</span>
              </h1>
              <p className="text-xs text-zinc-400 mt-1">تولیدات اورجینال، اسرار دکوپاژ سینما، مستندها و پادکست‌های حرفه‌ای</p>
            </div>
          </div>

          {/* Special Dedicated Search bar specifically for this section */}
          <div className="w-full md:w-80 relative">
            <div className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none text-zinc-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجو در آرشیو آثار اختصاصی..."
              className={`w-full py-2.5 pr-10 pl-4 rounded-full text-xs font-bold leading-none border focus:outline-none transition-all ${
                isDarkMode 
                  ? 'bg-zinc-900 border-zinc-800 text-white placeholder-zinc-500 focus:border-amber-400 focus:ring-1 focus:ring-amber-400/20' 
                  : 'bg-zinc-150 border-zinc-200 text-zinc-900 placeholder-zinc-400 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20'
              }`}
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 left-3 flex items-center text-zinc-400 hover:text-zinc-200 shrink-0"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            )}
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-6">

        {/* Cinematic Premium Video Player Screen - Show if a video is selected */}
        {selectedVideo && (
          <div className="mb-12 bg-gradient-to-b from-zinc-950/20 to-transparent p-1.5 rounded-3xl" id="custom-video-arena">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Massive Video Display Container */}
              <div className="lg:col-span-2 flex flex-col gap-4">
                <div className="relative rounded-3xl overflow-hidden aspect-video bg-black shadow-2xl border dark:border-zinc-800 border-zinc-200">
                  <video
                    key={selectedVideo.id}
                    ref={videoRef}
                    src={selectedVideo.videoUrl}
                    poster={selectedVideo.thumbnail}
                    controls
                    autoPlay
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute top-4 right-4 pointer-events-none bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-xl flex items-center gap-1.5 border border-amber-500/20 shadow-lg">
                    <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
                    <span className="text-[10px] font-black text-white">پخش محتوای اختصاصی</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 mt-1">
                  <span className="text-xs bg-amber-400 hover:bg-amber-500 text-black px-3 py-1 rounded-full font-black">
                    {selectedVideo.category}
                  </span>
                  <div className="flex items-center gap-4 text-xs dark:text-zinc-400 text-zinc-600 font-extrabold">
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-amber-400" /> {selectedVideo.duration}</span>
                    <span className="flex items-center gap-1"><Eye className="w-4 h-4 text-amber-400" /> {selectedVideo.views}</span>
                    <span className="flex items-center gap-1"><Heart className={`w-4 h-4 ${likedVideos.includes(selectedVideo.id) ? 'text-rose-500 fill-current' : 'text-zinc-400'}`} /> {selectedVideo.likes}</span>
                    <span className="flex items-center gap-1 text-black bg-amber-400 px-2 py-0.5 rounded font-bold">
                      <Star className="w-3.5 h-3.5 fill-current" /> {selectedVideo.rating}
                    </span>
                  </div>
                </div>
              </div>

              {/* Sidebar Description / Meta details for Active Video */}
              <div className="flex flex-col justify-between p-6 rounded-3xl dark:bg-zinc-900 bg-white border dark:border-zinc-800 border-zinc-200 shadow-xl">
                <div>
                  <div className="flex items-center gap-1.5 text-amber-500 font-black text-[10px] mb-2">
                    <Crown className="w-3.5 h-3.5 fill-current" />
                    <span>مورد پخش ویژه</span>
                  </div>
                  <h2 className="text-base font-black dark:text-white text-zinc-900 mb-3 leading-snug">
                    {selectedVideo.title}
                  </h2>
                  <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed font-bold mb-6 text-justify">
                    {selectedVideo.description}
                  </p>

                  <div className="space-y-3 pt-4 border-t dark:border-zinc-800 border-zinc-200 text-xs font-black">
                    <div className="flex justify-between">
                      <span className="dark:text-zinc-500 text-zinc-400">تولید کننده:</span>
                      <span className="dark:text-zinc-200 text-zinc-850">{selectedVideo.director}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="dark:text-zinc-500 text-zinc-400">تاریخ اکران پلتفرم:</span>
                      <span className="dark:text-zinc-200 text-zinc-850 font-mono">{selectedVideo.releasedDate}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t dark:border-zinc-800 border-zinc-200 mt-6 flex gap-3">
                  <button 
                    onClick={() => {
                      if (videoRef.current) {
                        videoRef.current.currentTime = 0;
                        videoRef.current.play();
                      }
                    }}
                    className="flex-1 py-3 px-4 bg-amber-400 hover:bg-amber-500 text-black font-black text-xs rounded-full flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow-md hover:shadow-amber-500/10"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>شروع مجدد پخش</span>
                  </button>
                  <button 
                    onClick={() => toggleLike(selectedVideo.id)}
                    className={`p-3 rounded-full border transition-all ${
                      likedVideos.includes(selectedVideo.id) 
                        ? 'border-rose-500/25 bg-rose-50 hover:bg-rose-100 text-rose-500' 
                        : 'dark:bg-zinc-800 bg-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-500 dark:text-zinc-300'
                    }`}
                    title="پسندیدن"
                  >
                    <Heart className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Dynamic content area base */}
        {searchQuery ? (
          // If Search is active, render a high-fidelity catalog grid
          <div className="mb-12">
            <div className="flex items-center gap-2 border-r-4 border-amber-400 pr-3 mb-6">
              <h3 className="text-base font-black">نتایج جستجو برای: <span className="text-amber-500 font-extrabold">"{searchQuery}"</span></h3>
              <span className="text-xs text-zinc-400 font-bold">({filteredVideosForSearch.length} ویدیو یافت شد)</span>
            </div>

            {filteredVideosForSearch.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredVideosForSearch.map((video) => (
                  <VideoCard key={video.id} video={video} isPlaying={selectedVideo?.id === video.id} onSelect={() => setSelectedVideo(video)} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 dark:bg-zinc-900/40 bg-zinc-150 p-6 rounded-3xl border border-dashed dark:border-zinc-800 border-zinc-200">
                <p className="text-sm font-bold text-zinc-400 mb-2">هیچ ویدیویی با این مشخصات یافت نشد!</p>
                <button onClick={() => setSearchQuery('')} className="text-xs font-black text-amber-500 border-b border-amber-500/40 pb-0.5">مشاهده همه محتواها</button>
              </div>
            )}
          </div>
        ) : (
          // Standard Netflix / Swiper-like Rows layout ("کشویی")
          <div className="space-y-12">
            
            {/* ROW 1: جديدترين ويديوهای آپلود شده */}
            <VideoRow 
              title="جدیدترین ویدیو‌های آپلود شده" 
              subtitle="آخرین تولیدات و تحلیل‌های داغ سنترال سینما"
              videos={latestUploaded}
              scrollRef={scrollContainerRefs.latest}
              onScrollLeft={() => handleScroll(scrollContainerRefs.latest, 'left')}
              onScrollRight={() => handleScroll(scrollContainerRefs.latest, 'right')}
              selectedId={selectedVideo?.id}
              onSelect={setSelectedVideo}
              categoryIcon={<Sparkles className="w-4.5 h-4.5 text-amber-500 shrink-0" />}
            />

            {/* ROW 2: محبوب‌ترین یا داغ‌ترین ویدیوها */}
            <VideoRow 
              title="محبوب‌ترین و داغ‌ترین ویدیوها" 
              subtitle="پرطرفدارترین بخش‌ها از نگاه مشترکین و مخاطبین حرفه‌ای"
              videos={popularAndHot}
              scrollRef={scrollContainerRefs.popular}
              onScrollLeft={() => handleScroll(scrollContainerRefs.popular, 'left')}
              onScrollRight={() => handleScroll(scrollContainerRefs.popular, 'right')}
              selectedId={selectedVideo?.id}
              onSelect={setSelectedVideo}
              categoryIcon={<Flame className="w-4.5 h-4.5 text-amber-500 shrink-0 animate-bounce" />}
            />

            {/* ROW 3: مصاحبه‌ها */}
            <VideoRow 
              title="مصاحبه‌ها و گفتگوهای خاص" 
              subtitle="صحبت‌های شنیدنی، تحلیل‌های سینمایی و پشت پرده سازندگان"
              videos={interviews}
              scrollRef={scrollContainerRefs.interviews}
              onScrollLeft={() => handleScroll(scrollContainerRefs.interviews, 'left')}
              onScrollRight={() => handleScroll(scrollContainerRefs.interviews, 'right')}
              selectedId={selectedVideo?.id}
              onSelect={setSelectedVideo}
              categoryIcon={<Mic className="w-4.5 h-4.5 text-amber-500 shrink-0" />}
            />

            {/* ROW 4: پادکست‌ها */}
            <VideoRow 
              title="پادکست‌ها و نقد صوتی" 
              subtitle="واکاوی عمیق اتمسفر سینمایی و شاهکارهای ژانرهای مختلف"
              videos={podcasts}
              scrollRef={scrollContainerRefs.podcasts}
              onScrollLeft={() => handleScroll(scrollContainerRefs.podcasts, 'left')}
              onScrollRight={() => handleScroll(scrollContainerRefs.podcasts, 'right')}
              selectedId={selectedVideo?.id}
              onSelect={setSelectedVideo}
              categoryIcon={<Podcast className="w-4.5 h-4.5 text-amber-500 shrink-0" />}
            />

            {/* ROW 5: ورزش */}
            <VideoRow 
              title="مستندهای ورزشی هیجان‌انگیز" 
              subtitle="زندگی حماسی ستارگان ورزشی، مبارزات دیدنی و رازهای پنهان آمادگی جسمانی"
              videos={sports}
              scrollRef={scrollContainerRefs.sports}
              onScrollLeft={() => handleScroll(scrollContainerRefs.sports, 'left')}
              onScrollRight={() => handleScroll(scrollContainerRefs.sports, 'right')}
              selectedId={selectedVideo?.id}
              onSelect={setSelectedVideo}
              categoryIcon={<Dumbbell className="w-4.5 h-4.5 text-amber-500 shrink-0" />}
            />

          </div>
        )}

      </div>
    </div>
  );
}

// Reusable Video Carousel Swiper Component ("کشوی افقی")
function VideoRow({ 
  title, 
  subtitle, 
  videos, 
  scrollRef, 
  onScrollLeft, 
  onScrollRight, 
  selectedId, 
  onSelect,
  categoryIcon
}: {
  title: string;
  subtitle: string;
  videos: SpecialVideo[];
  scrollRef: React.RefObject<HTMLDivElement | null>;
  onScrollLeft: () => void;
  onScrollRight: () => void;
  selectedId?: number;
  onSelect: (video: SpecialVideo) => void;
  categoryIcon?: React.ReactNode;
}) {
  return (
    <div className="relative group/row" id={`video-section-${title.replace(/\s+/g, '-')}`}>
      <div className="flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-2">
          {categoryIcon}
          <div>
            <h3 className="text-sm font-black tracking-tight">{title}</h3>
            <p className="text-[10px] text-zinc-400 mt-0.5">{subtitle}</p>
          </div>
        </div>

        {/* Swipe Control Arrows */}
        <div className="hidden sm:flex items-center gap-1.5">
          <button
            onClick={onScrollLeft}
            className="w-7 h-7 rounded-full flex items-center justify-center border dark:border-zinc-800 border-zinc-200 dark:bg-zinc-900 bg-white dark:hover:bg-zinc-800 hover:bg-zinc-100 transition-all text-zinc-400 hover:text-zinc-200 active:scale-95"
            dir="ltr"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={onScrollRight}
            className="w-7 h-7 rounded-full flex items-center justify-center border dark:border-zinc-800 border-zinc-200 dark:bg-zinc-900 bg-white dark:hover:bg-zinc-800 hover:bg-zinc-100 transition-all text-zinc-400 hover:text-zinc-200 active:scale-95"
            dir="ltr"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Area */}
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto gap-5 pb-4 scrollbar-none scrollbar-hide select-none px-2 scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {videos.map((video) => (
          <div 
            key={video.id} 
            className="shrink-0 w-64 md:w-72"
            onClick={() => {
              onSelect(video);
              // Smooth scroll view into active video player frame if click happens
              const element = document.getElementById('custom-video-arena');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }}
          >
            <VideoCard video={video} isPlaying={selectedId === video.id} onSelect={() => {}} />
          </div>
        ))}
      </div>
    </div>
  );
}

// Beautiful individual card components
function VideoCard({ 
  video, 
  isPlaying, 
  onSelect 
}: { 
  key?: number | string;
  video: SpecialVideo; 
  isPlaying: boolean; 
  onSelect: () => void 
}) {
  return (
    <div 
      className={`group/card relative rounded-[20px] overflow-hidden cursor-pointer border transition-all h-full flex flex-col justify-between ${
        isPlaying 
          ? 'border-amber-400 bg-amber-450/5 dark:bg-amber-400/5 ring-2 ring-amber-400/30' 
          : 'dark:border-zinc-800/80 border-zinc-200 dark:bg-zinc-950/80 bg-white hover:border-zinc-700/60 shadow-md hover:shadow-lg'
      }`}
      onClick={onSelect}
    >
      {/* Thumbnail with overlay gradient */}
      <div className="relative aspect-video overflow-hidden shrink-0">
        <img 
          src={video.thumbnail} 
          alt={video.title} 
          className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-300" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
        
        {video.badge && (
          <div className="absolute top-2.5 right-2.5 bg-red-600 text-white font-black text-[9px] px-2 py-0.5 rounded-full shadow-md z-10 leading-none">
            {video.badge}
          </div>
        )}

        {/* Small playing/crown label */}
        <div className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-md text-[9px] text-amber-400 px-2.5 py-0.5 rounded-full font-black flex items-center gap-1">
          {isPlaying ? (
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" /> در حال پخش</span>
          ) : (
            <span className="flex items-center gap-1"><PlayCircle className="w-3.5 h-3.5 text-amber-400" /> مشاهده اثر</span>
          )}
        </div>

        {/* Play Icon hover popup trigger */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity bg-black/45 duration-200">
          <div className="w-11 h-11 bg-amber-400 rounded-full flex items-center justify-center shadow-2xl transform scale-90 group-hover/card:scale-100 transition-transform">
            <Play className="w-5 h-5 text-black fill-current translate-x-[-1px]" />
          </div>
        </div>
      </div>

      {/* Meta tags and description card body */}
      <div className="p-3.5 text-right flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[9px] text-[#ffb800] bg-amber-500/10 px-2 py-0.5 rounded font-black inline-block mb-1.5">
            {video.category}
          </span>
          <h4 className="text-xs font-black dark:text-white text-zinc-900 line-clamp-1 group-hover/card:text-amber-400 transition-colors">
            {video.title}
          </h4>
          <p className="text-[10px] dark:text-zinc-400 text-zinc-500 line-clamp-2 mt-1.5 leading-relaxed font-bold">
            {video.description}
          </p>
        </div>

        <div className="flex items-center justify-between mt-3.5 pt-2.5 border-t dark:border-zinc-900 border-zinc-100 text-[9px] text-zinc-400 font-black">
          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-zinc-500" /> {video.duration}</span>
          <span className="text-[#ffb800] flex items-center gap-0.5"><Star className="w-3 h-3 fill-current" /> {video.rating}</span>
        </div>
      </div>

    </div>
  );
}
