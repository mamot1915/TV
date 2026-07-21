import React, { useState } from 'react';
import { X, Film, ChevronDown, ChevronUp, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

function getPersonBio(fullName: string, roles: string[] = []) {
  const nameLower = fullName.toLowerCase();
  const primaryRole = roles[0] || 'بازیگر';
  
  if (nameLower.includes('cillian') || nameLower.includes('مورفی')) {
    return {
      name: 'کیلین مورفی',
      birthDate: '۲۵ می ۱۹۷۶',
      nationality: 'ایرلندی',
      birthPlace: 'داگلاس، کورک، ایرلند',
      profession: 'بازیگر'
    };
  }
  if (nameLower.includes('keanu') || nameLower.includes('ریوز')) {
    return {
      name: 'کیانو ریوز',
      birthDate: '۲ سپتامبر ۱۹۶۴',
      nationality: 'کانادایی',
      birthPlace: 'بیروت، لبنان',
      profession: 'بازیگر'
    };
  }
  if (nameLower.includes('dicaprio') || nameLower.includes('کاپریو')) {
    return {
      name: 'لئوناردو دی‌کاپریو',
      birthDate: '۱۱ نوامبر ۱۹۷۴',
      nationality: 'آمریکایی',
      birthPlace: 'لس آنجلس، کالیفرنیا، آمریکا',
      profession: 'بازیگر'
    };
  }
  if (nameLower.includes('hardy') || nameLower.includes('هاردی')) {
    return {
      name: 'تام هاردی',
      birthDate: '۱۵ سپتامبر ۱۹۷۷',
      nationality: 'بریتانیایی',
      birthPlace: 'همرسمیت، لندن، انگلستان',
      profession: 'بازیگر'
    };
  }
  if (nameLower.includes('johansson') || nameLower.includes('جوهانسون')) {
    return {
      name: 'اسکارلت جوهانسون',
      birthDate: '۲۲ نوامبر ۱۹۸۴',
      nationality: 'آمریکایی',
      birthPlace: 'منهتن، نیویورک، آمریکا',
      profession: 'بازیگر'
    };
  }
  if (nameLower.includes('pacino') || nameLower.includes('پاچینو')) {
    return {
      name: 'آل پاچینو',
      birthDate: '۲۵ آوریل ۱۹۴۰',
      nationality: 'آمریکایی',
      birthPlace: 'ایست هارلم، نیویورک، آمریکا',
      profession: 'بازیگر'
    };
  }
  if (nameLower.includes('nolan') || nameLower.includes('نولان')) {
    return {
      name: 'کریستوفر نولان',
      birthDate: '۳۰ جولای ۱۹۷۰',
      nationality: 'بریتانیایی-آمریکایی',
      birthPlace: 'وست‌مینستر، لندن، انگلستان',
      profession: 'کارگردان، نویسنده'
    };
  }
  if (nameLower.includes('tarantino') || nameLower.includes('تارانتینو')) {
    return {
      name: 'کوئنتین تارانتینو',
      birthDate: '۲۷ مارس ۱۹۶۳',
      nationality: 'آمریکایی',
      birthPlace: 'ناکسویل، تنسی، آمریکا',
      profession: 'کارگردان، فیلم‌نامه‌نویس'
    };
  }
  if (nameLower.includes('scorsese') || nameLower.includes('اسکورسیزی')) {
    return {
      name: 'مارتین اسکورسیزی',
      birthDate: '۱۷ نوامبر ۱۹۴۲',
      nationality: 'آمریکایی',
      birthPlace: 'کوئینز، نیویورک، آمریکا',
      profession: 'کارگردان'
    };
  }
  if (nameLower.includes('pitt') || nameLower.includes('پیت')) {
    return {
      name: 'برد پیت',
      birthDate: '۱۸ دسامبر ۱۹۶۳',
      nationality: 'آمریکایی',
      birthPlace: 'شاونی، اوکلاهما، آمریکا',
      profession: 'بازیگر، تهیه‌کننده'
    };
  }
  if (nameLower.includes('depp') || nameLower.includes('دپ')) {
    return {
      name: 'جانی دپ',
      birthDate: '۹ ژوئن ۱۹۶۳',
      nationality: 'آمریکایی',
      birthPlace: 'اوونزبورو، کنتاکی، آمریکا',
      profession: 'بازیگر'
    };
  }
  if (nameLower.includes('eastwood') || nameLower.includes('ایستوود')) {
    return {
      name: 'کلینت ایستوود',
      birthDate: '۳۱ می ۱۹۳۰',
      nationality: 'آمریکایی',
      birthPlace: 'سان فرانسیسکو، کالیفرنیا، آمریکا',
      profession: 'کارگردان، بازیگر'
    };
  }
  if (nameLower.includes('monroe') || nameLower.includes('مونرو')) {
    return {
      name: 'مریلین مونرو',
      birthDate: '۱ ژوئن ۱۹۲۶',
      nationality: 'آمریکایی',
      birthPlace: 'لس آنجلس، کالیفرنیا، آمریکا',
      profession: 'بازیگر'
    };
  }
  if (nameLower.includes('robbie') || nameLower.includes('رابی')) {
    return {
      name: 'مارگو رابی',
      birthDate: '۲ جولای ۱۹۹۰',
      nationality: 'استرالیایی',
      birthPlace: 'دالبی، کوئینزلند، استرالیا',
      profession: 'بازیگر'
    };
  }
  if (nameLower.includes('portman') || nameLower.includes('پورتمن')) {
    return {
      name: 'ناتالی پورتمن',
      birthDate: '۹ ژوئن ۱۹۸۱',
      nationality: 'اسرائیلی-آمریکایی',
      birthPlace: 'اورشلیم',
      profession: 'بازیگر'
    };
  }

  // Generic fallback
  let cleanName = fullName;
  const faMatch = fullName.match(/\(([^)]+)\)/);
  if (faMatch && faMatch[1]) {
    cleanName = faMatch[1].trim();
  } else {
    cleanName = fullName.split('(')[0].trim();
  }

  let hash = 0;
  for (let i = 0; i < fullName.length; i++) {
    hash = fullName.charCodeAt(i) + ((hash << 5) - hash);
  }
  const birthYear = 1960 + Math.abs(hash % 35);
  const day = 1 + Math.abs(hash % 28);
  const months = ['ژانویه', 'فوریه', 'مارس', 'آوریل', 'می', 'ژوئن', 'جولای', 'اوت', 'سپتامبر', 'اکتبر', 'نوامبر', 'دسامبر'];
  const month = months[Math.abs(hash % 12)];

  return {
    name: cleanName,
    birthDate: `${day} ${month} ${birthYear}`,
    nationality: Math.abs(hash) % 2 === 0 ? 'آمریکایی' : 'بریتانیایی',
    birthPlace: Math.abs(hash) % 2 === 0 ? 'لس آنجلس، آمریکا' : 'لندن، انگلستان',
    profession: primaryRole === 'director' || primaryRole === 'کارگردان' ? 'کارگردان' : 'بازیگر'
  };
}

const getPersonImages = (name: string, primaryImage: string) => {
  const unsplashIds = [
    "photo-1534528741775-53994a69daeb",
    "photo-1506794778202-cad84cf45f1d",
    "photo-1507003211169-0a1dd7228f2d",
    "photo-1500648767791-00dcc994a43e",
    "photo-1519085360753-af0119f7cbe7"
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const idx1 = Math.abs(hash % unsplashIds.length);
  const idx2 = Math.abs((hash + 1) % unsplashIds.length);
  const img1 = `https://images.unsplash.com/${unsplashIds[idx1]}?auto=format&fit=crop&q=80&w=600&h=600`;
  const img2 = `https://images.unsplash.com/${unsplashIds[idx2]}?auto=format&fit=crop&q=80&w=600&h=600`;
  return [
    primaryImage,
    img1,
    img2
  ];
};

export function PersonDetailPage({ 
  person, 
  onClose, 
  isDarkMode, 
  onItemClick 
}: { 
  person: any, 
  onClose: () => void, 
  isDarkMode: boolean, 
  onItemClick: (item: any) => void 
}) {
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'highest_rating' | 'lowest_rating'>('newest');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [userRating, setUserRating] = useState<number | null>(() => {
    const saved = localStorage.getItem(`user_rating_${person.name}`);
    return saved ? parseInt(saved, 10) : null;
  });
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [isRatingSubmitted, setIsRatingSubmitted] = useState(() => {
    return localStorage.getItem(`submitted_rating_${person.name}`) === 'true';
  });

  const celebrityImages = React.useMemo(() => {
    return getPersonImages(person.name, person.image);
  }, [person.name, person.image]);

  const { averageRating, voteCount } = React.useMemo(() => {
    let hash = 0;
    const nameStr = person.name || '';
    for (let i = 0; i < nameStr.length; i++) {
      hash = nameStr.charCodeAt(i) + ((hash << 5) - hash);
    }
    const avgVal = 4.0 + (Math.abs(hash % 9) / 10); // Base rating on 5 scale (e.g. 4.0 - 4.8)
    const count = 320 + Math.abs(hash % 1180);
    return { averageRating: avgVal, voteCount: count };
  }, [person.name]);

  const currentVoteCount = isRatingSubmitted ? voteCount + 1 : voteCount;
  const currentAverageRating = React.useMemo(() => {
    if (isRatingSubmitted && userRating !== null) {
      const totalScore = (averageRating * voteCount) + userRating;
      return (totalScore / (voteCount + 1)).toFixed(1);
    }
    return averageRating.toFixed(1);
  }, [averageRating, voteCount, isRatingSubmitted, userRating]);

  // Lock body scroll and set up gesture swiping states
  const [dragStartX, setDragStartX] = useState(0);

  const handleSliderTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    setDragStartX(clientX);
  };

  const handleSliderTouchEnd = (e: React.TouchEvent | React.MouseEvent) => {
    let clientX = 0;
    if ('changedTouches' in e) {
      clientX = e.changedTouches[0].clientX;
    } else {
      clientX = (e as React.MouseEvent).clientX;
    }
    const diff = clientX - dragStartX; // positive if dragged right, negative if dragged left
    
    const threshold = 40;
    if (diff > threshold) {
      // Swiped Right (dragged right, finger moved right) -> next image (wrap-around)
      setCurrentImgIndex((prev) => (prev + 1) % celebrityImages.length);
    } else if (diff < -threshold) {
      // Swiped Left (dragged left, finger moved left) -> previous image (wrap-around)
      setCurrentImgIndex((prev) => (prev - 1 + celebrityImages.length) % celebrityImages.length);
    }
  };

  React.useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  const handleSubmitRating = () => {
    if (userRating !== null) {
      localStorage.setItem(`submitted_rating_${person.name}`, 'true');
      localStorage.setItem(`user_rating_${person.name}`, String(userRating));
      setIsRatingSubmitted(true);
    }
  };

  // Memoize movies list to prevent recalculating / bug where ratings change randomly when state changes
  const baseMovies = React.useMemo(() => {
    const posters = [
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1478720143023-6a9ec2b6efbe?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1542204172-e7052809186d?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1574267431647-2fa75c6d311d?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1585647347483-22b66260dfff?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=400"
    ];

    const cleanName = person.name.split('(')[0].trim();
    let hash = 0;
    for (let j = 0; j < person.name.length; j++) {
      hash = person.name.charCodeAt(j) + ((hash << 5) - hash);
    }

    const nameLower = person.name.toLowerCase();
    let knownWorks: string[] = [];

    if (nameLower.includes('cillian') || nameLower.includes('مورفی')) {
      knownWorks = ['اوپنهایمر', 'پیکی بلایندرز', 'تلقین', 'بتمن آغاز می‌کند', 'دانکرک', 'شوالیه تاریکی', 'یک مکان ساکت ۲', 'بادی که کشتزار جو را تکان می‌دهد', 'لبه تاریکی', 'پرواز شبانه', 'ترس از هرج و مرج', 'ترنسندنس'];
    } else if (nameLower.includes('keanu') || nameLower.includes('ریوز')) {
      knownWorks = ['ماتریکس', 'جان ویک', 'ماتریکس ۲', 'ماتریکس ۳', 'ماتریکس رستاخیزها', 'سرعت', 'کنستانتین', 'وکیل مدافع شیطان', 'نقطه شکست', 'دراکولا', 'خانه دریاچه', 'کپی‌ها'];
    } else if (nameLower.includes('dicaprio') || nameLower.includes('کاپریو')) {
      knownWorks = ['تایتانیک', 'تلقین', 'گرگ وال استریت', 'جزیره شاتر', 'بازگشته', 'رفتگان', 'جانگو آزاد شده', 'هوانورد', 'اگه میتونی منو بگیر', 'گتسبی بزرگ', 'دارودسته‌های نیویورکی', 'الماس خونین'];
    } else if (nameLower.includes('hardy') || nameLower.includes('هاردی')) {
      knownWorks = ['مکس دیوانه: جاده خشم', 'ونوم', 'شوالیه تاریکی برمی‌خیزد', 'تلقین', 'بازگشته', 'دانکرک', 'پیکی بلایندرز', 'مینوتور', 'برادران', 'ماری آنتوانت', 'افسانه', 'یاغی'];
    } else if (nameLower.includes('johansson') || nameLower.includes('جوهانسون')) {
      knownWorks = ['انتقام‌جویان', 'داستان ازدواج', 'لوسی', 'زیر پوست', 'گمشده در ترجمه', 'پرستیژ', 'بیوه سیاه', 'مرد آهنی ۲', 'جوجو خرگوشه', 'وی کیست', 'دختری با گوشواره مروارید', 'لوسی'];
    } else if (nameLower.includes('pacino') || nameLower.includes('پاچینو')) {
      knownWorks = ['پدرخوانده', 'پدرخوانده ۲', 'صورت‌زخمی', 'بعد از ظهر سگی', 'بوی خوش زن', 'مخمصه', 'وکیل مدافع شیطان', 'ایرلندی', 'نفوذی', 'بی‌خوابی', 'گشت‌زنی', 'سرپیکو'];
    } else if (nameLower.includes('nolan') || nameLower.includes('نولان')) {
      knownWorks = ['اوپنهایمر', 'تلقین', 'میان‌ستاره‌ای', 'شوالیه تاریکی', 'بتمن آغاز می‌کند', 'دانکرک', 'پرستیژ', 'یادگاری', 'تنت', 'بی‌خوابی', 'تعقیب', 'شوالیه تاریکی برمی‌خیزد'];
    } else if (nameLower.includes('tarantino') || nameLower.includes('تارانتینو')) {
      knownWorks = ['داستان عامه‌پسند', 'سگ‌های انباری', 'بیل را بکش', 'جانگو آزاد شده', 'پست‌فطرت‌های لعنتی', 'روزی روزگاری در هالیوود', 'هشت نفرت‌انگیز', 'ضد مرگ', 'جکی براون', 'بیل را بکش ۲', 'چهار اتاق', 'بندباز'];
    } else if (nameLower.includes('scorsese') || nameLower.includes('اسکورسیزی')) {
      knownWorks = ['راننده تاکسی', 'رفقای خوب', 'جزیره شاتر', 'گرگ وال استریت', 'ایرلندی', 'کازینو', 'گاو خشمگین', 'رفتگان', 'هوانورد', 'دارودسته‌های نیویورکی', 'سکوت', 'قاتلان ماه کامل'];
    } else if (nameLower.includes('pitt') || nameLower.includes('پیت')) {
      knownWorks = ['باشگاه مشت‌زنی', 'هفت', 'روزی روزگاری در هالیوود', 'مانیبال', 'حرامزاده‌های لعنتی', 'آقا و خانم اسمیت', 'قطار سریع‌السیر', 'بابل', 'قاپ‌زنی', 'یازده یار اوشن', 'تروآ', 'جنگ جهانی زد'];
    } else if (nameLower.includes('depp') || nameLower.includes('دپ')) {
      knownWorks = ['دزدان دریایی کارائیب', 'ادوارد دست‌قیچی', 'سوئینی تود', 'چارلی و کارخانه شکلات‌سازی', 'آلیس در سرزمین عجایب', 'رنجر تنها', 'آمیتیویل', 'کارآگاه دپ', 'خواب‌آلود', 'دون ژوان دمارکو', 'مرد مرده', 'دنی براسکو'];
    } else if (nameLower.includes('eastwood') || nameLower.includes('ایستوود')) {
      knownWorks = ['خوب بد زشت', 'به خاطر یک مشت دلار', 'به خاطر چند دلار بیشتر', 'نابخشوده', 'عزیز میلیون دلاری', 'گرن تورینو', 'تک‌تیرانداز آمریکایی', 'رودخانه مرموز', 'هری کثیف', 'ناپدید شده', 'سولجر', 'جنایت واقعی'];
    } else if (nameLower.includes('monroe') || nameLower.includes('مونرو')) {
      knownWorks = ['بعضی‌ها داغشو دوست دارن', 'خارش هفت‌ساله', 'آقایان موطلایی‌ها را ترجیح می‌دهند', 'چگونه می‌توان با یک میلیونر ازدواج کرد', 'رودخانه بدون بازگشت', 'جنگل آسفالت', 'همه چیز درباره ایو', 'نیاگارا', 'ایستگاه اتوبوس', 'شاهزاده و دختر نمایش', 'ناجورها'];
    } else if (nameLower.includes('robbie') || nameLower.includes('رابی')) {
      knownWorks = ['باربی', 'گرگ وال استریت', 'روزی روزگاری در هالیوود', 'جوخه انتحار', 'من تونیا هستم', 'بابل', 'تمرکز', 'ماری ملکه اسکاتلند', 'پرندگان شکاری', 'رویای زنبور عسل', 'درباره زمان', 'ترمینال'];
    } else if (nameLower.includes('portman') || nameLower.includes('پورتمن')) {
      knownWorks = ['لئون حرفه‌ای', 'قوی سیاه', 'وی مثل وندتا', 'ثور', 'جنگ ستارگان', 'آناکوندا', 'جکی', 'کلوزر', 'فرشتگان و شیازین', 'بلندپرواز', 'حسادت', 'کوهستان سرد'];
    } else {
      knownWorks = ['راز سایه', 'مرز بی‌پایان', 'مسیر تاریک', 'سقوط آزاد', 'خط قرمز', 'آسمان ابری', 'پرواز نهایی', 'شکارچی ذهن', 'آخرین ایستگاه', 'سرآغاز نو', 'دنیای فانتزی', 'ماجراجویی بزرگ'];
    }

    return Array.from({ length: 12 }).map((_, i) => {
      const posterIdx = Math.abs((hash + i) % posters.length);
      const ratingVal = 7.0 + (Math.abs((hash * (i + 1)) % 25) / 10);
      const yearVal = 2026 - i - Math.abs((hash * (i + 3)) % 3);
      const titleText = knownWorks[i] || `اثر ${i + 1} از ${cleanName}`;

      return {
        id: 1000 + i,
        title: titleText,
        image: posters[posterIdx],
        rating: ratingVal.toFixed(1),
        year: yearVal
      };
    });
  }, [person.name]);

  const sortedMovies = React.useMemo(() => {
    return [...baseMovies].sort((a, b) => {
      if (sortBy === 'newest') return b.year - a.year;
      if (sortBy === 'oldest') return a.year - b.year;
      if (sortBy === 'highest_rating') return parseFloat(b.rating) - parseFloat(a.rating);
      if (sortBy === 'lowest_rating') return parseFloat(a.rating) - parseFloat(b.rating);
      return 0;
    });
  }, [baseMovies, sortBy]);

  const bio = getPersonBio(person.name, person.roles || [person.role]);

  const sortLabels = {
    newest: 'جدیدترین',
    oldest: 'قدیمی‌ترین',
    highest_rating: 'بیشترین امتیاز',
    lowest_rating: 'کمترین امتیاز'
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      className="fixed inset-0 z-[55] overflow-y-auto bg-black text-white w-full max-w-md mx-auto overscroll-y-contain"
      dir="rtl"
      onClick={() => {
        if (isSortOpen) setIsSortOpen(false);
      }}
      onScroll={() => {
        if (isSortOpen) setIsSortOpen(false);
      }}
    >
      <div className="min-h-screen w-full bg-black flex flex-col pb-12">
        {/* Large full-width image slider at the top */}
        <div 
          className="relative w-full aspect-square bg-zinc-950 overflow-hidden select-none"
          onMouseDown={handleSliderTouchStart}
          onMouseUp={handleSliderTouchEnd}
          onTouchStart={handleSliderTouchStart}
          onTouchEnd={handleSliderTouchEnd}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={currentImgIndex}
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 80 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 w-full h-full"
            >
              <img 
                src={celebrityImages[currentImgIndex]} 
                alt="" 
                className="w-full h-full object-cover pointer-events-none" 
                referrerPolicy="no-referrer" 
              />
            </motion.div>
          </AnimatePresence>
          
          {/* Soft shadow gradients over image */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 pointer-events-none z-10" />

          {/* Image dot indicators with drag-direction direction */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-row gap-2 z-10" dir="rtl">
            {celebrityImages.map((_, idx) => (
              <div 
                key={idx}
                className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${idx === currentImgIndex ? 'bg-white scale-125' : 'bg-gray-600/65'}`}
              />
            ))}
          </div>
        </div>

      <div className="p-4 flex flex-col items-center pt-3 text-center max-w-md mx-auto">
        
        {/* Bio Info Block */}
        <div className="w-full bg-[#121214] border border-white/10 rounded-2xl p-5 text-right space-y-3.5 shadow-xl">
          <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
            <span className="font-bold text-sm text-white">نام:</span>
            <span className="text-zinc-400 text-xs font-medium">{bio.name}</span>
          </div>
          <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
            <span className="font-bold text-sm text-white">تاریخ تولد:</span>
            <span className="text-zinc-400 text-xs font-medium">{bio.birthDate}</span>
          </div>
          <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
            <span className="font-bold text-sm text-white">محل تولد:</span>
            <span className="text-zinc-400 text-xs font-medium">{bio.birthPlace}</span>
          </div>
          <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
            <span className="font-bold text-sm text-white">حرفه:</span>
            <span className="text-zinc-400 text-xs font-medium">{bio.profession}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-bold text-sm text-white">امتیاز کاربران:</span>
            <div className="flex items-center gap-1.5" dir="rtl">
              <span className="text-zinc-400 text-xs font-normal">({currentVoteCount})</span>
              <span className="text-white text-sm font-bold">{currentAverageRating} از 5</span>
            </div>
          </div>
        </div>

        {/* Rate Artist Section */}
        <div className="w-full mt-4 bg-[#121214] border border-white/10 rounded-2xl p-4 text-center shadow-xl">
          <span className="block text-white text-sm font-black mb-2.5">به این هنرمند امتیاز بده</span>
          <div className="flex items-center justify-center gap-1.5 mb-2" dir="ltr">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => {
                  if (!isRatingSubmitted) {
                    setUserRating(star);
                  }
                }}
                onMouseEnter={() => {
                  if (!isRatingSubmitted) {
                    setHoveredRating(star);
                  }
                }}
                onMouseLeave={() => {
                  if (!isRatingSubmitted) {
                    setHoveredRating(null);
                  }
                }}
                disabled={isRatingSubmitted}
                className="p-1 transition-transform active:scale-95 duration-100"
              >
                <Star 
                  className={`w-6 h-6 transition-all ${
                    (hoveredRating !== null ? star <= hoveredRating : star <= (userRating || 0))
                      ? 'fill-[#ffb800] text-[#ffb800] scale-110 drop-shadow-[0_0_4px_rgba(255,184,0,0.4)]'
                      : 'text-zinc-600'
                  }`}
                />
              </button>
            ))}
          </div>
          {userRating !== null && !isRatingSubmitted && (
            <button
              onClick={handleSubmitRating}
              className="mt-2.5 px-6 py-2 bg-[#ffb800] hover:bg-yellow-500 text-black font-black text-xs rounded-xl transition-all shadow-md active:scale-95"
            >
              ثبت امتیاز
            </button>
          )}
          {isRatingSubmitted && (
            <p className="text-zinc-500 text-xs font-medium mt-2">
              امتیاز شما با موفقیت ثبت شد
            </p>
          )}
        </div>
        
        {/* Works Section */}
        <div className="w-full mt-8 text-right">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-black flex items-center gap-2">
              <Film className="w-5 h-5 text-[#ffb800]" />
              مجموعه آثار ({sortedMovies.length})
            </h2>
            
            {/* Sort Dropdown */}
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button 
                onClick={() => setIsSortOpen(!isSortOpen)}
                className="flex items-center justify-between w-32 bg-[#121214] hover:bg-zinc-800 border border-white/10 px-3 py-1.5 rounded-xl text-xs font-bold text-gray-200 transition-all shadow-sm"
              >
                <span>{sortLabels[sortBy]}</span>
                {isSortOpen ? (
                  <ChevronUp className="w-3.5 h-3.5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                )}
              </button>
              
              {isSortOpen && (
                <div className="absolute left-0 mt-1.5 w-36 bg-[#121214] border border-white/10 rounded-xl shadow-2xl py-1.5 z-30 text-right animate-in fade-in slide-in-from-top-2 duration-150">
                  {(Object.keys(sortLabels) as Array<keyof typeof sortLabels>).map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setSortBy(option);
                        setIsSortOpen(false);
                      }}
                      className={`w-full text-right px-3 py-2 text-xs hover:bg-white/5 transition-colors ${sortBy === option ? 'text-[#ffb800] font-black' : 'text-gray-300'}`}
                    >
                      {sortLabels[option]}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {sortedMovies.map((movie: any) => (
              <div 
                key={movie.id} 
                className="cursor-pointer group"
                onClick={() => {
                  onItemClick(movie);
                }}
              >
                <div className="relative aspect-[2/3] rounded-lg overflow-hidden mb-2 shadow-md">
                  <img src={movie.image} alt={movie.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
                  
                  {/* Rating Badge */}
                  {(movie.rating || movie.rating === '0') && (
                    <div className="absolute top-1 left-1 z-10 flex items-center gap-0.5 bg-[#ffb800] px-1.5 py-0.5 rounded-[3px] shadow">
                      <span className="text-black font-extrabold text-[10px]">{movie.rating || '8.5'}</span>
                    </div>
                  )}
                  
                  {/* Year Badge */}
                  {movie.year && (
                    <div className="absolute top-1 right-1 z-10 bg-black/90 px-1.5 py-0.5 rounded-[3px] text-white font-extrabold text-[10px] shadow">
                      {movie.year || '2026'}
                    </div>
                  )}
                </div>
                <h3 
                  className={`text-center px-1 break-words font-medium ${
                    movie.title.length > 24 
                      ? 'text-[9.5px] leading-tight' 
                      : movie.title.length > 16 
                        ? 'text-[11px] leading-tight' 
                        : 'text-xs'
                  } text-gray-200`}
                >
                  {movie.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </motion.div>
  );
}

export default PersonDetailPage;
