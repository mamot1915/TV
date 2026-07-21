import { MediaItem, Collection, Reel, Article, Actor, Network, Country } from './types';

export const heroData: (MediaItem & { genres: string; duration: string; description: string })[] = [
  { 
    id: 1, 
    title: "شوالیه هفت پادشاهی", 
    year: "2026", 
    rating: "8.9", 
    image: "https://image.tmdb.org/t/p/w500/7gPnS78gIofCOfU789v6VszgqD8.jpg",
    genres: "درام / ماجراجویی / فانتزی",
    duration: "۱ فصل",
    description: "داستان شوالیه شجاع سر دانکن بلند قامت و ملازم جوانش اگ در دنیای هیجان انگیز بازی تاج و تخت."
  },
  { 
    id: 2, 
    title: "تلماسه: بخش دوم", 
    year: "2024", 
    rating: "8.6", 
    image: "https://image.tmdb.org/t/p/w500/1pdfPmHd8P7hI7f0g2pS8gQi85g.jpg",
    genres: "علمی تخیلی / اکشن / ماجراجویی",
    duration: "۲ ساعت و ۴۶ دقیقه",
    description: "سفر حماسی پل اتریدیز در کنار چانی و فریمن‌ها در حالی که به دنبال انتقام از توطئه‌گرانی است که خانوده‌اش را نابود کردند."
  },
  { 
    id: 3, 
    title: "گلادیاتور ۲", 
    year: "2024", 
    rating: "8.1", 
    image: "https://image.tmdb.org/t/p/w500/b33nnax16SgW8VQg04u68978gsu.jpg",
    genres: "اکشن / تاریخی / درام",
    duration: "۲ ساعت و ۲۸ دقیقه",
    description: "سال‌ها پس از تماشای مرگ ماکسیموس شجاع، حالا لوسیوس مجبور می‌شود خود وارد کولوسئوم شده تا برای افتخار روم بجنگد."
  },
  { 
    id: 4, 
    title: "خاندان اژدها", 
    year: "2024", 
    rating: "8.5", 
    image: "https://image.tmdb.org/t/p/w500/7gPnS78gIofCOfU789v6VszgqD8.jpg",
    genres: "فانتزی / ماجراجویی / درام",
    duration: "۲ فصل",
    description: "داستان پر فراز و نشیب و مهیج خاندان تارگرین حدود ۲۰۰ سال قبل از وقایع اصلی بازی تاج و تخت."
  },
  { 
    id: 5, 
    title: "پسران", 
    year: "2024", 
    rating: "8.7", 
    image: "https://image.tmdb.org/t/p/w500/7Nsiof8Oof7I9R67Vzs8fof9P.jpg",
    genres: "اکشن / علمی تخیلی / کمدی سیاه",
    duration: "۴ فصل",
    description: "مجموعه‌ای از پارتیزان‌ها به طور داوطلبانه برای سرنگونی ابرقهرمان‌های سوءاستفاده‌گر و فاسد قیام می‌کنند."
  },
  { 
    id: 6, 
    title: "جان ویک ۴", 
    year: "2023", 
    rating: "7.8", 
    image: "https://image.tmdb.org/t/p/w500/vZVE06PvH6CS609g8U26mY6Lzs2.jpg",
    genres: "اکشن / هیجان انگیز / جنایی",
    duration: "۲ ساعت و ۴۹ دقیقه",
    description: "جان ویک راهی برای شکست دادن شورای عالی پیدا می‌کند، مأموریتی پر از نبردهای مرگبار در سراسر جهان برای آزادی‌اش."
  },
  { 
    id: 7, 
    title: "مکس دیوانه: جاده خشم", 
    year: "1402", 
    rating: "8.1", 
    image: "https://image.tmdb.org/t/p/w500/hT3OJVz0RJUvFJvY2E0g8U26mY6.jpg",
    genres: "اکشن / علمی تخیلی / هیجان انگیز",
    duration: "۲ ساعت",
    description: "در یک بیابان پساآخرالزمانی، زنی قهرمان بر علیه فرمانروای مستبد قیام می‌کند و مکس هم با او همسفر می‌شود."
  }
];

export const selectedTitles: MediaItem[] = [
  { id: 1, title: 'یو‌اف‌سی: یان خلاف فیگوردو', year: '2024', rating: '7.7', image: 'https://image.tmdb.org/t/p/w500/cvCh76fw9p7gYCD5684g8jPfZ0i.jpg', dubbed: false },
  { id: 2, title: 'حتی موش ها هم متعلق به بهشت هستند', year: '2021', rating: '6.7', image: 'https://image.tmdb.org/t/p/w500/kDp1vUBUPm0Y8EbT3gR8UjFWXm4.jpg', dubbed: true },
  { id: 3, title: 'یو‌اف‌سی: کاوینگتون خلاف باکلی', year: '2024', rating: '7.0', image: 'https://image.tmdb.org/t/p/w500/cvCh76fw9p7gYCD5684g8jPfZ0i.jpg', dubbed: false },
  { id: 4, title: 'گلادیاتور ۲', year: '2024', rating: '8.1', image: 'https://image.tmdb.org/t/p/w500/b33nnax16SgW8VQg04u68978gsu.jpg', dubbed: true },
  { id: 5, title: 'تلماسه: بخش دوم', year: '2024', rating: '8.6', image: 'https://image.tmdb.org/t/p/w500/1pdfPmHd8P7hI7f0g2pS8gQi85g.jpg', dubbed: true },
];

export const updatedSeries: MediaItem[] = [
  { id: 6, title: 'شیادان (SAHTEKARLAR)', year: '2025', rating: '6.2', image: 'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg', dubbed: false, isSeries: true },
  { id: 7, title: 'شهر غریب (UZAK SEHIR)', year: '2024', rating: '6.7', image: 'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg', dubbed: true, isSeries: true },
  { id: 8, title: 'مارکوپولو (سریال جدید)', year: '2025', rating: '6.5', image: 'https://image.tmdb.org/t/p/w500/7gPnS78gIofCOfU789v6VszgqD8.jpg', dubbed: false, isSeries: true },
  { id: 9, title: 'خاندان اژدها', year: '2024', rating: '8.5', image: 'https://image.tmdb.org/t/p/w500/7gPnS78gIofCOfU789v6VszgqD8.jpg', dubbed: true, isSeries: true },
  { id: 10, title: 'پسران', year: '2024', rating: '8.7', image: 'https://image.tmdb.org/t/p/w500/7Nsiof8Oof7I9R67Vzs8fof9P.jpg', dubbed: true, isSeries: true },
];

export const newMovies: MediaItem[] = [
  { id: 11, title: 'ماتریکس', year: '1999', rating: '8.7', image: 'https://image.tmdb.org/t/p/w500/f89U3w7z2X2mU76YmU79X8H8COI.jpg', dubbed: true },
  { id: 12, title: 'تلقین', year: '2010', rating: '8.8', image: 'https://image.tmdb.org/t/p/w500/o0qqmpisN8v6fR2O6T8Yv8tpGMc.jpg', dubbed: true },
  { id: 13, title: 'میان‌ستاره‌ای', year: '2014', rating: '8.6', image: 'https://image.tmdb.org/t/p/w500/gEU2Qv6g63m7vOIuE4vhnvR6cXP.jpg', dubbed: false },
  { id: 14, title: 'شوالیه تاریکی', year: '2008', rating: '9.0', image: 'https://image.tmdb.org/t/p/w500/qJ2tWGBbeZJy6wtv2An96vG4gbu.jpg', dubbed: true },
];

export const popularSeries: MediaItem[] = [
  { id: 15, title: 'بریکینگ بد', year: '2008', rating: '9.5', image: 'https://image.tmdb.org/t/p/w500/ztkU2n679S6OIcl7Vi76bV88U6Z.jpg', dubbed: true, isSeries: true },
  { id: 16, title: 'بازی تاج و تخت', year: '2011', rating: '9.2', image: 'https://image.tmdb.org/t/p/w500/1XS70gU64ew66Z67Vzs8fof9P.jpg', dubbed: true, isSeries: true },
  { id: 17, title: 'چرنوبیل', year: '2019', rating: '9.4', image: 'https://image.tmdb.org/t/p/w500/hlLXt2t76f0P9S6fR2O7fs8fof9P.jpg', dubbed: true, isSeries: true },
  { id: 18, title: 'کارآگاه حقیقی', year: '2014', rating: '8.9', image: 'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg', dubbed: false, isSeries: true },
];

export const updatedAnimations: MediaItem[] = [
  { id: 23, title: 'پاندای کونگ‌فوکار ۴', year: '2024', rating: '7.5', image: 'https://image.tmdb.org/t/p/w500/kDp1vUBUPm0Y8EbT3gR8UjFWXm4.jpg', dubbed: true },
  { id: 24, title: 'درون و بیرون ۲', year: '2024', rating: '8.2', image: 'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg', dubbed: true },
  { id: 25, title: 'مرد عنکبوتی: در میان دنیای عنکبوتی', year: '2023', rating: '8.6', image: 'https://image.tmdb.org/t/p/w500/8G3fToCg0W6Z0N36V8sHof9P.jpg', dubbed: true },
  { id: 26, title: 'المنتال', year: '2023', rating: '7.0', image: 'https://image.tmdb.org/t/p/w500/4Y6WI7icS6fUS6z67Vzs8fof9P.jpg', dubbed: true },
];

export const updatedAnimes: MediaItem[] = [
  { id: 27, title: 'حمله به تایتان', year: '2023', rating: '9.1', image: 'https://image.tmdb.org/t/p/w500/hbeOiM5G0MThevCghsaZqZ6079z.jpg', dubbed: true },
  { id: 28, title: 'جوجوتسو کایسن', year: '2023', rating: '8.5', image: 'https://image.tmdb.org/t/p/w500/hbeOiM5G0MThevCghsaZqZ6079z.jpg', dubbed: true },
  { id: 29, title: 'شیطان کش', year: '2024', rating: '8.7', image: 'https://image.tmdb.org/t/p/w500/hbeOiM5G0MThevCghsaZqZ6079z.jpg', dubbed: true },
  { id: 30, title: 'وان پیچ', year: '2024', rating: '8.9', image: 'https://image.tmdb.org/t/p/w500/cMDZzV6u0N6Of6Z67Vzs8fof9P.jpg', dubbed: false },
];

export const iranian: MediaItem[] = [
  { id: 31, title: 'برادران لیلا', year: '1401', rating: '7.8', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: false },
  { id: 32, title: 'متری شیش و نیم', year: '1397', rating: '8.2', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: false },
  { id: 33, title: 'جدایی نادر از سیمین', year: '1389', rating: '8.3', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: false },
  { id: 34, title: 'فروشنده', year: '1395', rating: '7.7', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: false },
];

export const documentaries: MediaItem[] = [
  { id: 35, title: 'سیاره زمین ۲', year: '2016', rating: '9.5', image: 'https://image.tmdb.org/t/p/w500/e9zU0O2pX6uWfs286S6VszgqD8.jpg', dubbed: true },
  { id: 36, title: 'کیهان: ادیسه‌ای فضازمانی', year: '2014', rating: '9.3', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true },
  { id: 37, title: 'آخرین رقص', year: '2020', rating: '9.1', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true },
  { id: 38, title: 'معلم هشت‌پای من', year: '2020', rating: '8.1', image: 'https://image.tmdb.org/t/p/w500/e9zU0O2pX6uWfs286S6VszgqD8.jpg', dubbed: true },
];

export const nostalgic: MediaItem[] = [
  { id: 39, title: 'پدرخوانده', year: '1972', rating: '9.2', image: 'https://image.tmdb.org/t/p/w500/3bhkrj6UGg6f6R6zfy9u36v9YgX.jpg', dubbed: true },
  { id: 40, title: 'رستگاری در شاوشنک', year: '1994', rating: '9.3', image: 'https://image.tmdb.org/t/p/w500/9cqN6v0YgXstGoiS60c9Y6vE4v.jpg', dubbed: true },
  { id: 41, title: 'فارست گامپ', year: '1994', rating: '8.8', image: 'https://image.tmdb.org/t/p/w500/ar0B3b967v7s0.jpg', dubbed: true },
  { id: 42, title: 'داستان عامه‌پسند', year: '1994', rating: '8.9', image: 'https://image.tmdb.org/t/p/w500/fIE3S0g98co.jpg', dubbed: true },
];

export const comingSoon: MediaItem[] = [
  { id: 101, title: 'خانه داوود', englishTitle: 'House of David', year: '2026', image: 'https://image.tmdb.org/t/p/w500/7gPnS78gIofCOfU789v6VszgqD8.jpg' },
  { id: 102, title: 'گلادیاتور ۲', englishTitle: 'Gladiator II', year: '2025', image: 'https://image.tmdb.org/t/p/w500/b33nnax16SgW8VQg04u68978gsu.jpg' },
  { id: 103, title: 'مرد عنکبوتی ۴', englishTitle: 'Spider-Man 4', year: '2026', image: 'https://image.tmdb.org/t/p/w500/8G3fToCg0W6Z0N36V8sHof9P.jpg' },
  { id: 104, title: 'آواتار ۳', englishTitle: 'Avatar 3', year: '2025', image: 'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg' },
];

export const indian: MediaItem[] = [
  { id: 105, title: 'شعله (Sholay)', year: '1975', rating: '8.1', image: 'https://image.tmdb.org/t/p/w500/u3bZgnbWSt6Z67Vzs8fof9P.jpg', dubbed: true },
  { id: 106, title: 'دنگل (Dangal)', year: '2016', rating: '8.3', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true },
  { id: 107, title: 'باهوبالی (Baahubali)', year: '2015', rating: '8.0', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true },
  { id: 108, title: 'آرآرآر (RRR)', year: '2022', rating: '7.8', image: 'https://image.tmdb.org/t/p/w500/nEu89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true },
];

export const korean: MediaItem[] = [
  { id: 109, title: 'بازی مرکب', year: '2021', rating: '8.0', image: 'https://image.tmdb.org/t/p/w500/d5i966967v7s0.jpg', dubbed: true, isSeries: true },
  { id: 110, title: 'انگل', year: '2019', rating: '8.5', image: 'https://image.tmdb.org/t/p/w500/7fc6fOL6B7Y8S67Vzs8fof9P.jpg', dubbed: true },
  { id: 111, title: 'قطار بوسان', year: '2016', rating: '7.6', image: 'https://image.tmdb.org/t/p/w500/sn89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true },
  { id: 112, title: 'سقوط بر روی تو', year: '2019', rating: '8.7', image: 'https://image.tmdb.org/t/p/w500/d5i966967v7s0.jpg', dubbed: true, isSeries: true },
];

export const turkish: MediaItem[] = [
  { id: 113, title: 'چوکور', year: '2017', rating: '7.4', image: 'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg', dubbed: true, isSeries: true },
  { id: 114, title: 'عشق ممنوع', year: '2008', rating: '7.6', image: 'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg', dubbed: true, isSeries: true },
  { id: 115, title: 'حریم سلطان', year: '2011', rating: '6.9', image: 'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg', dubbed: true, isSeries: true },
  { id: 116, title: 'قیام ارطغرل', year: '2014', rating: '7.9', image: 'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg', dubbed: true, isSeries: true },
];

export const actionMovies: MediaItem[] = [
  { id: 19, title: 'جان ویک ۴', year: '2023', rating: '7.8', image: 'https://image.tmdb.org/t/p/w500/vZVE06PvH6CS609g8U26mY6Lzs2.jpg', dubbed: true },
  { id: 20, title: 'مکس دیوانه: جاده خشم', year: '2015', rating: '8.1', image: 'https://image.tmdb.org/t/p/w500/hT3OJVz0RJUvFJvY2E0g8U26mY6.jpg', dubbed: true },
  { id: 21, title: 'انتقام‌جویان: پایان بازی', year: '2019', rating: '8.4', image: 'https://image.tmdb.org/t/p/w500/8G3fToCg0W6Z0N36V8sHof9P.jpg', dubbed: true },
  { id: 22, title: 'ماموریت: غیرممکن', year: '2023', rating: '7.9', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: false },
];

export const collections: Collection[] = [
  {
    id: 1,
    title: 'دنیای ژوراسیک',
    count: '3 عنوان',
    image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg',
    images: [
      'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg',
      'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg',
      'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg'
    ],
    items: [
      { id: 301, title: 'دنیای ژوراسیک ۱', year: '2015', rating: '7.0', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true },
      { id: 302, title: 'دنیای ژوراسیک ۲: سقوط پادشاهی', year: '2018', rating: '6.2', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true },
      { id: 303, title: 'دنیای ژوراسیک ۳: قلمرو', year: '2022', rating: '5.6', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true }
    ]
  },
  {
    id: 2,
    title: 'سنت شکن',
    count: '3 عنوان',
    image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg',
    images: [
      'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg',
      'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg',
      'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg'
    ],
    items: [
      { id: 304, title: 'سنت شکن ۱ (Divergent)', year: '2014', rating: '6.6', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true },
      { id: 305, title: 'شورشی (Insurgent)', year: '2015', rating: '6.2', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true },
      { id: 306, title: 'هم‌پیمان (Allegiant)', year: '2016', rating: '5.7', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true }
    ]
  },
  {
    id: 3,
    title: 'ماشین ها',
    count: '3 عنوان',
    image: 'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg',
    images: [
      'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg',
      'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg',
      'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg'
    ],
    items: [
      { id: 307, title: 'ماشین ها ۱', year: '2006', rating: '7.2', image: 'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg', dubbed: true },
      { id: 308, title: 'ماشین ها ۲', year: '2011', rating: '6.2', image: 'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg', dubbed: true },
      { id: 309, title: 'ماشین ها ۳', year: '2017', rating: '6.7', image: 'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg', dubbed: true }
    ]
  },
  {
    id: 4,
    title: 'لبخند',
    count: '2 عنوان',
    image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg',
    images: [
      'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg',
      'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg',
      'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg'
    ],
    items: [
      { id: 310, title: 'لبخند ۱ (Smile)', year: '2022', rating: '6.5', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true },
      { id: 311, title: 'لبخند ۲ (Smile 2)', year: '2024', rating: '7.1', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true }
    ]
  },
  {
    id: 5,
    title: 'جوکر',
    count: '2 عنوان',
    image: 'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg',
    images: [
      'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg',
      'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg',
      'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg'
    ],
    items: [
      { id: 312, title: 'جوکر ۱ (Joker)', year: '2019', rating: '8.4', image: 'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg', dubbed: true },
      { id: 313, title: 'جوکر ۲: جنون مشترک', year: '2024', rating: '5.3', image: 'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg', dubbed: true }
    ]
  },
  {
    id: 6,
    title: 'ونوم',
    count: '3 عنوان',
    image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg',
    images: [
      'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg',
      'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg',
      'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg'
    ],
    items: [
      { id: 314, title: 'ونوم ۱ (Venom)', year: '2018', rating: '6.6', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true },
      { id: 315, title: 'ونوم ۲: بگذارید کارنیج بیاید', year: '2021', rating: '5.9', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true },
      { id: 316, title: 'ونوم ۳: رقص آخر', year: '2024', rating: '6.2', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true }
    ]
  },
  {
    id: 7,
    title: 'پسر جهنمی',
    count: '3 عنوان',
    image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg',
    images: [
      'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg',
      'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg',
      'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg'
    ],
    items: [
      { id: 317, title: 'پسر جهنمی ۱ (Hellboy)', year: '2004', rating: '6.8', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true },
      { id: 318, title: 'پسر جهنمی ۲: ارتش طلایی', year: '2008', rating: '7.0', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true },
      { id: 319, title: 'پسر جهنمی ۳ (۲۰۱۹)', year: '2019', rating: '5.2', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true }
    ]
  },
  {
    id: 8,
    title: 'ددپول',
    count: '3 عنوان',
    image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg',
    images: [
      'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg',
      'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg',
      'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg'
    ],
    items: [
      { id: 320, title: 'ددپول ۱ (Deadpool)', year: '2016', rating: '8.0', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true },
      { id: 321, title: 'ددپول ۲ (Deadpool 2)', year: '2018', rating: '7.7', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true },
      { id: 322, title: 'ددپول و ولورین', year: '2024', rating: '7.8', image: 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg', dubbed: true }
    ]
  },
  {
    id: 9,
    title: 'مگامیند',
    count: '2 عنوان',
    image: 'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg',
    images: [
      'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg',
      'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg',
      'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg'
    ],
    items: [
      { id: 323, title: 'ابرانیمیشن مگامیند', year: '2010', rating: '7.3', image: 'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg', dubbed: true },
      { id: 324, title: 'مگامیند در برابر سندیکای نابودی', year: '2024', rating: '2.5', image: 'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg', dubbed: true }
    ]
  },
  {
    id: 10,
    title: 'گارفیلد',
    count: '3 عنوان',
    image: 'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg',
    images: [
      'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg',
      'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg',
      'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg'
    ],
    items: [
      { id: 325, title: 'فیلم گارفیلد (۲۰۲۴)', year: '2024', rating: '6.4', image: 'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg', dubbed: true },
      { id: 326, title: 'گارفیلد ۱ (۲۰۰۴)', year: '2004', rating: '5.0', image: 'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg', dubbed: true },
      { id: 327, title: 'گارفیلد ۲ (۲۰۰۶)', year: '2006', rating: '5.0', image: 'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg', dubbed: true }
    ]
  }
];

export const countries: Country[] = [
  { id: 1, name: 'ایران', image: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?q=80&w=500' },
  { id: 2, name: 'آمریکا', image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?q=80&w=500' },
  { id: 3, name: 'کره جنوبی', image: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?q=80&w=500' },
  { id: 4, name: 'هند', image: 'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=500' },
];

export const actors: Actor[] = [
  { id: 1, name: 'Cillian Murphy', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150', role: 'بازیگر' },
  { id: 2, name: 'Keanu Reeves', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150', role: 'بازیگر' },
  { id: 3, name: 'Arnold Schwarzenegger', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150', role: 'بازیگر' },
  { id: 4, name: 'Leonardo DiCaprio', image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=150', role: 'بازیگر' },
  { id: 5, name: 'Tom Hardy', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150', role: 'بازیگر' },
];

export const networks: Network[] = [
  { id: 1, name: 'Khatereh TV', image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=300' },
  { id: 2, name: 'ICC TV', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=300' },
  { id: 3, name: 'FX TV 2', image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=300' },
  { id: 4, name: 'HBO', image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?q=80&w=300' },
];

export const allSearchData: MediaItem[] = [
  ...selectedTitles,
  ...updatedSeries,
  ...newMovies,
  ...popularSeries,
  ...actionMovies,
  ...updatedAnimations,
  ...updatedAnimes,
  ...iranian,
  ...documentaries,
  ...nostalgic,
  ...comingSoon,
  ...indian,
  ...korean,
  ...turkish
];

export const movieGenres: string[] = ['اکشن', 'کمدی', 'درام', 'ترسناک', 'علمی تخیلی', 'عاشقانه'];
export const seriesGenres: string[] = ['جنایی', 'معمایی', 'فانتزی', 'مستند', 'انیمیشن', 'تاریخی'];

export const reelsData: Reel[] = [
  {
    id: 101,
    title: 'جریان زیبای رودخانه در جنگل آفتابی',
    description: 'رودخانه‌ای زلال و دلنشین در دل طبیعت سبز و پرانرژی',
    videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4',
    likes: 8400,
    dislikes: 12,
    comments: '۴۵',
    shares: '۱۲۰',
    movieId: 1,
    year: '2026',
    genre: 'درام'
  },
  {
    id: 102,
    title: 'شکوفه‌های زیبای زرد درختان بهاری',
    description: 'رقص باد میان برگ‌ها و غنچه‌های طلایی و روح‌بخش',
    videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    likes: 12900,
    dislikes: 35,
    comments: '۹۸',
    shares: '۲۳۰',
    movieId: 2,
    year: '2025',
    genre: 'انیمیشن'
  },
  {
    id: 103,
    title: 'امواج خروشان اقیانوس آبی',
    description: 'حرکت تماشایی موج‌های کف‌آلود اقیانوس بی‌کران',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    likes: 19400,
    dislikes: 84,
    comments: '۱۲۴',
    shares: '۴۱۰',
    movieId: 3,
    year: '2024',
    genre: 'مستند'
  },
  {
    id: 104,
    title: 'ستاره‌های درخشان در فضای بی‌کران کیهان',
    description: 'پرواز در میان خوشه‌های ستاره‌ای و کهکشان‌های رویایی',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    likes: 27100,
    dislikes: 110,
    comments: '۳۴۰',
    shares: '۹۸۰',
    movieId: 4,
    year: '2026',
    genre: 'علمی تخیلی'
  },
  {
    id: 105,
    title: 'جلوه نورهای لیزری انتزاعی رنگارنگ',
    description: 'نمایش شگفت‌انگیز نورها و پترن‌های نئونی متحرک و تماشایی',
    videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4',
    likes: 11500,
    dislikes: 42,
    comments: '۷۲',
    shares: '۱۵۰',
    movieId: 5,
    year: '2025',
    genre: 'هیجان انگیز'
  },
  {
    id: 1,
    title: 'انفجار تماشایی شیشه و صحنه اکشن',
    description: 'سکانس برتر و پرهزینه انفجار در یک اثر سینمایی اکشن',
    videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    likes: 12500,
    dislikes: 342,
    comments: '۸۹۲',
    shares: '۱.۲K',
    movieId: 4,
    year: '2024',
    genre: 'اکشن'
  },
  {
    id: 2,
    title: 'رویارویی احساسی در غار اژدها',
    description: 'درام فوق‌العاده و تاثیرگذار از مبارزه یک دختر برای اژدهای دوست‌داشتنی‌اش',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    likes: 45200,
    dislikes: 1100,
    comments: '۳.۴K',
    shares: '۸.۹K',
    movieId: 7,
    year: '2025',
    genre: 'درام'
  },
  {
    id: 3,
    title: 'ماجراهای فانتزی خرگوش و سنجاب‌ها',
    description: 'سکانس بانمک از انیمیشن معروف درباره دوستی خرگوش بزرگ',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    likes: 89100,
    dislikes: 2300,
    comments: '۱۲.۵K',
    shares: '۲۳.۴K',
    movieId: 1,
    year: '2026',
    genre: 'انیمیشن'
  },
  {
    id: 4,
    title: 'کل‌کل‌ها و شوخی‌های بامزه سینمایی',
    description: 'سکانس خنده‌دار و کمدی آپارتمانی با بازی بازیگران مشهور',
    videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4',
    likes: 54100,
    dislikes: 980,
    comments: '۴.۱K',
    shares: '۱۲.۲K',
    movieId: 5,
    year: '2024',
    genre: 'کمدی'
  },
  {
    id: 5,
    title: 'برنامه فرار بزرگ از چنگال تبهکاران',
    description: 'یکی از دقیق‌ترین نقشه‌های فرار و تعقیب و گریز جنایی سال',
    videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    likes: 19800,
    dislikes: 260,
    comments: '۸۹۰',
    shares: '۲.۴K',
    movieId: 4,
    year: '2025',
    genre: 'جنایی'
  },
  {
    id: 6,
    title: 'دژهای باستانی عجیب و غریب',
    description: 'کاوش در چرخ‌دنده‌ها و سازه‌های سورئال برای بررسی جلوه‌های ویژه علمی تخیلی',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    likes: 15400,
    dislikes: 190,
    comments: '۴۲۰',
    shares: '۱.۱K',
    movieId: 7,
    year: '2026',
    genre: 'علمی تخیلی'
  },
  {
    id: 7,
    title: 'حمله ناگهانی بیگانگان و هیولاهای سایبورگ',
    description: 'جلوه‌های ویژه حیرت‌انگیز هالیوودی و نبرد وحشت‌آور انسان‌ها',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    likes: 38200,
    dislikes: 450,
    comments: '۱.۹K',
    shares: '۵.۶K',
    movieId: 2,
    year: '2025',
    genre: 'ترسناک'
  },
  {
    id: 8,
    title: 'دریفت پرسرعت در اتوبان شبانه',
    description: 'مسابقات خیابانی غیرقانونی پر از لحظات هیجان‌انگیز و تعلیق عالی',
    videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4',
    likes: 67100,
    dislikes: 1200,
    comments: '۵.۲K',
    shares: '۱۴.۱K',
    movieId: 3,
    year: '2024',
    genre: 'هیجان انگیز'
  },
  {
    id: 9,
    title: 'پرواز افسانه‌ای روی عقاب غول‌پیکر',
    description: 'جلوه ویژه شاهکار و خیره‌کننده در دنیای فانتزی و جادویی شوالیه',
    videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    likes: 49000,
    dislikes: 310,
    comments: '۲.۸K',
    shares: '۷.۸K',
    movieId: 6,
    year: '2026',
    genre: 'فانتزی'
  },
  {
    id: 10,
    title: 'کلبه جنگلی آفرود و ماجراجویی سخت',
    description: 'کشف مسیرهای بکر طبیعت با ماشین شاسی‌بلند در دل گل و لای',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    likes: 24700,
    dislikes: 180,
    comments: '۷۱۰',
    shares: '۳.۲K',
    movieId: 8,
    year: '2023',
    genre: 'ماجراجویی'
  },
  {
    id: 11,
    title: 'کارتون جادویی به سبک انیمه ژاپنی',
    description: 'مبارزه بامزه قهرمان داستان با سنجاب پرنده شبیه انیمه‌های قدیمی',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    likes: 92400,
    dislikes: 1800,
    comments: '۹.۹K',
    shares: '۳۸K',
    movieId: 10,
    year: '2026',
    genre: 'انیمه'
  },
  {
    id: 12,
    title: 'بقا در دنیای خالی از سکنه',
    description: 'شهر تسخیر شده توسط ربات‌ها و تکاپوی انسان‌ها برای فرار به پناهگاه در آستانه انقراض',
    videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4',
    likes: 83000,
    dislikes: 2400,
    comments: '۱۰.۵K',
    shares: '۲۱K',
    movieId: 15,
    year: '2025',
    genre: 'آخرالزمان'
  },
  {
    id: 13,
    title: 'نبرد سریع با کونگ‌فو و شمشیر',
    description: 'سکانس رزمی خیره‌کننده و حرفه‌ای شبیه شاهکارهای سینمای کره جنوبی',
    videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    likes: 32600,
    dislikes: 420,
    comments: '۱.۳K',
    shares: '۴.۵K',
    movieId: 11,
    year: '2024',
    genre: 'کره ای'
  },
  {
    id: 14,
    title: 'هیجان انفجار بمب در سکانس بالیوودی',
    description: 'حرکات غیرقابل باور و انفجارهای عجیب به سبک رقص و آواز هندی حماسی',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    likes: 41200,
    dislikes: 850,
    comments: '۲.۹K',
    shares: '۶.۲K',
    movieId: 12,
    year: '2025',
    genre: 'هندی'
  },
  {
    id: 15,
    title: 'سلاطین یونان و تاریخ باستان',
    description: 'سکوهای سنگی باشکوه و معماری تاریخی خیره‌کننده فیلم‌های تاریخی یونانی',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    likes: 19400,
    dislikes: 290,
    comments: '۶۷۰',
    shares: '۱.۸K',
    movieId: 13,
    year: '2023',
    genre: 'تاریخی'
  },
  {
    id: 16,
    title: 'قهرمان کوچک و داستان گرم خانوادگی',
    description: 'مجموعه لحظات شاد و جذاب که تمام اعضای خانواده را کنار هم جمع می‌کند',
    videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4',
    likes: 51000,
    dislikes: 380,
    comments: '۲.۱K',
    shares: '۵.۹K',
    movieId: 14,
    year: '2026',
    genre: 'خانوادگی'
  },
  {
    id: 17,
    title: 'تمرینات سخت کاتانا و کاراته رزمی',
    description: 'حرکات آهسته هنر رزمی شیاولین و ضربات نینجوتسو بی‌پایان',
    videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    likes: 28900,
    dislikes: 310,
    comments: '۹۸۰',
    shares: '۳.۱K',
    movieId: 16,
    year: '2025',
    genre: 'رزمی'
  }
];

export const articlesData: Article[] = [
  {
    id: 1,
    title: 'آخر هفته چه فیلمی ببینیم؟ | از ارزش عاطفی تا مورد عجیب آنجلیکا',
    comments: '۶',
    date: '۴ روز قبل',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80',
    glowColor: 'rgba(168, 100, 50, 0.15)',
    likes: 124,
    dislikes: 3
  },
  {
    id: 2,
    title: 'برندگان و بازندگان احتمالی گیشه سینما در سال ۲۰۲۶',
    comments: '۷',
    date: '۵ روز قبل',
    image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&auto=format&fit=crop&q=80',
    glowColor: 'rgba(150, 120, 80, 0.15)',
    likes: 85,
    dislikes: 12
  },
  {
    id: 3,
    title: '۱۰ اپیزود برتر انیمه اتک آن تایتان',
    comments: '۵۱',
    date: '۹ روز قبل',
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80',
    glowColor: 'rgba(50, 100, 150, 0.15)',
    likes: 342,
    dislikes: 15
  },
  {
    id: 4,
    title: 'آخر هفته چه فیلمی ببینیم؟ | از پلی به سوی ترابیتیا تا بازی های جنگی',
    comments: '۴',
    date: '۱۱ روز قبل',
    image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&auto=format&fit=crop&q=80',
    glowColor: 'rgba(120, 80, 60, 0.15)',
    likes: 56,
    dislikes: 2
  },
  {
    id: 5,
    title: 'نقد و بررسی فیلم تلماسه: بخش دوم | شاهکار بصری دنی ویلنوو',
    comments: '۲۳',
    date: '۱۲ روز قبل',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800&auto=format&fit=crop&q=80',
    glowColor: 'rgba(200, 150, 50, 0.15)',
    likes: 145,
    dislikes: 12
  },
  {
    id: 6,
    title: 'بهترین سریال‌های علمی تخیلی که باید در سال ۲۰۲۶ تماشا کنید',
    comments: '۱۸',
    date: '۱۵ روز قبل',
    image: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=800&auto=format&fit=crop&q=80',
    glowColor: 'rgba(50, 150, 200, 0.15)',
    likes: 89,
    dislikes: 4
  }
];

const MOVIE_UNSPLASH_BASES: Record<string, string> = {
  'شوالیه هفت پادشاهی': 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa',
  'بازی تاج و تخت': 'https://images.unsplash.com/photo-1599727497121-6e3e56a42207',
  'خاندان اژدها': 'https://images.unsplash.com/photo-1608889175123-8ec330b86f84',
  'خانه داوود': 'https://images.unsplash.com/photo-1461360370896-922624d12aa1',
  'قیام ارطغرل': 'https://images.unsplash.com/photo-1519074002996-a69e7ac46a42',

  'تلماسه: بخش دوم': 'https://images.unsplash.com/photo-1547234935-80c7145ec969',
  'آواتار ۳': 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc',
  'میان‌ستاره‌ای': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa',
  'تلقین': 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad',
  'ماتریکس': 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5',
  'کیهان: ادیسه‌ای فضازمانی': 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564',

  'گلادیاتور ۲': 'https://images.unsplash.com/photo-1552832230-c0197dd311b5',
  'رستگاری در شاوشنک': 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65',
  'پدرخوانده': 'https://images.unsplash.com/photo-1507679799987-c73779587ccf',
  'داستان عامه‌پسند': 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf',

  'جان ویک ۴': 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5',
  'مکس دیوانه: جاده خشم': 'https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96',
  'انتقام‌جویان: پایان بازی': 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90',
  'ماموریت: غیرممکن': 'https://images.unsplash.com/photo-1480044965905-02098d419e96',
  'مرد عنکبوتی: در میان دنیای عنکبوتی': 'https://images.unsplash.com/photo-1635805737707-575885ab0820',
  'مرد عنکبوتی ۴': 'https://images.unsplash.com/photo-1635805737707-575885ab0820',
  'شوالیه تاریکی': 'https://images.unsplash.com/photo-1534447677768-be436bb09401',
  'پسران': 'https://images.unsplash.com/photo-1533928298208-27ff66555d8d',

  'بریکینگ بد': 'https://images.unsplash.com/photo-1532187863486-abf9d39d66e8',
  'کارآگاه حقیقی': 'https://images.unsplash.com/photo-1478720568477-152d9b164e26',
  'چرنوبیل': 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5',

  'پاندای کونگ‌فوکار ۴': 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071',
  'درون و بیرون ۲': 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853',
  'المنتال': 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119',
  'حمله به تایتان': 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f',
  'جوجوتسو کایسن': 'https://images.unsplash.com/photo-1578632767115-351597cf2477',
  'شیطان کش': 'https://images.unsplash.com/photo-1542838132-92c53300491e',
  'وان پیچ': 'https://images.unsplash.com/photo-1557682250-33bd709cbe85',
  'وان پیس': 'https://images.unsplash.com/photo-1557682250-33bd709cbe85',

  'یو‌اف‌سی: یان خلاف فیگوردو': 'https://images.unsplash.com/photo-1517438476312-10d79c019309',
  'یو‌اف‌سی: کاوینگتون خلاف باکلی': 'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3',
  'بازی مرکب': 'https://images.unsplash.com/photo-1542751371-adc38448a05e',
  'انگل': 'https://images.unsplash.com/photo-1513694203232-719a280e022f',
  'قطار بوسان': 'https://images.unsplash.com/photo-1541447270888-83e8e9542ae6',
  'سقوط بر روی تو': 'https://images.unsplash.com/photo-1517154421773-0529f29ea451',
  'چوکور': 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
  'عشق ممنوع': 'https://images.unsplash.com/photo-1518199266791-5375a83190b7',
  'حریم سلطان': 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7',
  'شعله (Sholay)': 'https://images.unsplash.com/photo-1505664194779-8bebcb95c00e',
  'دنگل (Dangal)': 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5',
  'آرآرآر (RRR)': 'https://images.unsplash.com/photo-1533928298208-27ff66555d8d',

  'برادران لیلا': 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba',
  'متری شیش و نیم': 'https://images.unsplash.com/photo-1505664194779-8bebcb95c00e',
  'جدایی نادر از سیمین': 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b',
  'فروشنده': 'https://images.unsplash.com/photo-1516307364728-22f22d515a02',

  'سیاره زمین ۲': 'https://images.unsplash.com/photo-1546182990-dffeafbe841d',
  'آخرین رقص': 'https://images.unsplash.com/photo-1546519638-68e109498ffc',
  'معلم هشت‌پای من': 'https://images.unsplash.com/photo-1544551763-46a013bb70d5',

  'فارست گامپ': 'https://images.unsplash.com/photo-1502082553048-f009c37129b9',

  'حتی موش ها هم متعلق به بهشت هستند': 'https://images.unsplash.com/photo-1534447677768-be436bb09401',
  'شیادان (SAHTEKARLAR)': 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5',
  'شهر غریب (UZAK SEHIR)': 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0',
  'مارکوپولو (سریال جدید)': 'https://images.unsplash.com/photo-1534447677768-be436bb09401',

  'دنیای ژوراسیک': 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e',
  'دنیای ژوراسیک ۱': 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e',
  'دنیای ژوراسیک ۲: سقوط پادشاهی': 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e',
  'دنیای ژوراسیک ۳: قلمرو': 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e',

  'سنت شکن': 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86',
  'سنت شکن ۱ (Divergent)': 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86',
  'شورشی (Insurgent)': 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86',
  'هم‌پیمان (Allegiant)': 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86',

  'ماشین ها': 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c',
  'ماشین ها ۱': 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c',
  'ماشین ها ۲': 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c',
  'ماشین ها ۳': 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c',

  'لبخند': 'https://images.unsplash.com/photo-1509248961158-e54f6934749c',
  'لبخند ۱ (Smile)': 'https://images.unsplash.com/photo-1509248961158-e54f6934749c',
  'لبخند ۲ (Smile 2)': 'https://images.unsplash.com/photo-1509248961158-e54f6934749c',

  'جوکر': 'https://images.unsplash.com/photo-1531747118685-ca8fa6e08806',
  'جوکر ۱ (Joker)': 'https://images.unsplash.com/photo-1531747118685-ca8fa6e08806',
  'جوکر ۲: جنون مشترک': 'https://images.unsplash.com/photo-1531747118685-ca8fa6e08806',

  'ونوم': 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0',
  'ونوم ۱ (Venom)': 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0',
  'ونوم ۲: بگذارید کارنیج بیاید': 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0',
  'ونوم ۳: رقص آخر': 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0',

  'پسر جهنمی': 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23',
  'پسر جهنمی ۱ (Hellboy)': 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23',
  'پسر جهنمی ۲: ارتش طلایی': 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23',
  'پسر جهنمی ۳ (۲۰۱۹)': 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23',

  'ددپول': 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90',
  'ددپول ۱ (Deadpool)': 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90',
  'ددپول ۲ (Deadpool 2)': 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90',
  'ددپول و ولورین': 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90',

  'مگامیند': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa',
  'ابرانیمیشن مگامیند': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa',
  'مگامیند در برابر سندیکای نابودی': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa',

  'گارفیلد': 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba',
  'فیلم گارفیلد (۲۰۲۴)': 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba',
  'گارفیلد ۱ (۲۰۰۴)': 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba',
  'گارفیلد ۲ (۲۰۰۶)': 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba'
};

const FALLBACK_POSTERS = [
  'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba',
  'https://images.unsplash.com/photo-1536440136628-849c177e76a1',
  'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c',
  'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0',
  'https://images.unsplash.com/photo-1478720568477-152d9b164e26',
  'https://images.unsplash.com/photo-1509198397868-475647b2a1e5',
  'https://images.unsplash.com/photo-1534447677768-be436bb09401'
];

const REAL_TMDB_POSTERS: Record<string, string> = {
  'شوالیه هفت پادشاهی': 'https://image.tmdb.org/t/p/w500/7gPnS78gIofCOfU789v6VszgqD8.jpg',
  'تلماسه: بخش دوم': 'https://image.tmdb.org/t/p/w500/1pdfPmHd8P7hI7f0g2pS8gQi85g.jpg',
  'گلادیاتور ۲': 'https://image.tmdb.org/t/p/w500/b33nnax16SgW8VQg04u68978gsu.jpg',
  'خاندان اژدها': 'https://image.tmdb.org/t/p/w500/7gPnS78gIofCOfU789v6VszgqD8.jpg',
  'پسران': 'https://image.tmdb.org/t/p/w500/7Nsiof8Oof7I9R67Vzs8fof9P.jpg',
  'جان ویک ۴': 'https://image.tmdb.org/t/p/w500/vZVE06PvH6CS609g8U26mY6Lzs2.jpg',
  'مکس دیوانه: جاده خشم': 'https://image.tmdb.org/t/p/w500/hT3OJVz0RJUvFJvY2E0g8U26mY6.jpg',
  'یو‌اف‌سی: یان خلاف فیگوردو': 'https://image.tmdb.org/t/p/w500/cvCh76fw9p7gYCD5684g8jPfZ0i.jpg',
  'حتی موش ها هم متعلق به بهشت هستند': 'https://image.tmdb.org/t/p/w500/kDp1vUBUPm0Y8EbT3gR8UjFWXm4.jpg',
  'یو‌اف‌سی: کاوینگتون خلاف باکلی': 'https://image.tmdb.org/t/p/w500/cvCh76fw9p7gYCD5684g8jPfZ0i.jpg',
  'شیادان (SAHTEKARLAR)': 'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg',
  'شهر غریب (UZAK SEHIR)': 'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg',
  'مارکوپولو (سریال جدید)': 'https://image.tmdb.org/t/p/w500/7gPnS78gIofCOfU789v6VszgqD8.jpg',
  'ماتریکس': 'https://image.tmdb.org/t/p/w500/f89U3w7z2X2mU76YmU79X8H8COI.jpg',
  'تلقین': 'https://image.tmdb.org/t/p/w500/o0qqmpisN8v6fR2O6T8Yv8tpGMc.jpg',
  'میان‌ستاره‌ای': 'https://image.tmdb.org/t/p/w500/gEU2Qv6g63m7vOIuE4vhnvR6cXP.jpg',
  'شوالیه تاریکی': 'https://image.tmdb.org/t/p/w500/qJ2tWGBbeZJy6wtv2An96vG4gbu.jpg',
  'بریکینگ بد': 'https://image.tmdb.org/t/p/w500/ztkU2n679S6OIcl7Vi76bV88U6Z.jpg',
  'بازی تاج و تخت': 'https://image.tmdb.org/t/p/w500/1XS70gU64ew66Z67Vzs8fof9P.jpg',
  'چرنوبیل': 'https://image.tmdb.org/t/p/w500/hlLXt2t76f0P9S6fR2O7fs8fof9P.jpg',
  'کارآگاه حقیقی': 'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg',
  'پاندای کونگ‌فوکار ۴': 'https://image.tmdb.org/t/p/w500/kDp1vUBUPm0Y8EbT3gR8UjFWXm4.jpg',
  'درون و بیرون ۲': 'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg',
  'مرد عنکبوتی: در میان دنیای عنکبوتی': 'https://image.tmdb.org/t/p/w500/8G3fToCg0W6Z0N36V8sHof9P.jpg',
  'المنتال': 'https://image.tmdb.org/t/p/w500/4Y6WI7icS6fUS6z67Vzs8fof9P.jpg',
  'حمله به تایتان': 'https://image.tmdb.org/t/p/w500/hbeOiM5G0MThevCghsaZqZ6079z.jpg',
  'جوجوتسو کایسن': 'https://image.tmdb.org/t/p/w500/hbeOiM5G0MThevCghsaZqZ6079z.jpg',
  'شیطان کش': 'https://image.tmdb.org/t/p/w500/hbeOiM5G0MThevCghsaZqZ6079z.jpg',
  'وان پیچ': 'https://image.tmdb.org/t/p/w500/cMDZzV6u0N6Of6Z67Vzs8fof9P.jpg',
  'برادران لیلا': 'https://images.weserv.nl/?url=shatelland.co/upload/images/8dbd842b-586b-4ac4-9cf5-16fb191f63e6.jpg',
  'متری شیش و نیم': 'https://images.weserv.nl/?url=filmnet.ir/images/611b8be8-204b-4b21-99bd-fa58d626a4af.jpg',
  'جدایی نادر از سیمین': 'https://images.weserv.nl/?url=upload.wikimedia.org/wikipedia/fa/2/29/A_separation.JPG',
  'فروشنده': 'https://images.weserv.nl/?url=upload.wikimedia.org/wikipedia/fa/8/87/The_salesman_poster.jpg',
  'سیاره زمین ۲': 'https://image.tmdb.org/t/p/w500/e9zU0O2pX6uWfs286S6VszgqD8.jpg',
  'کیهان: ادیسه‌ای فضازمانی': 'https://image.tmdb.org/t/p/w500/laU89X66YmU76Z67Vzs8fof9P.jpg',
  'آخرین رقص': 'https://image.tmdb.org/t/p/w500/7Nsiof8Oof7I9R67Vzs8fof9P.jpg',
  'معلم هشت‌پای من': 'https://image.tmdb.org/t/p/w500/e9zU0O2pX6uWfs286S6VszgqD8.jpg',
  'پدرخوانده': 'https://image.tmdb.org/t/p/w500/3bhkrj6UGg6f6R6zfy9u36v9YgX.jpg',
  'رستگاری در شاوشنک': 'https://image.tmdb.org/t/p/w500/9cqN6v0YgXstGoiS60c9Y6vE4v.jpg',
  'فارست گامپ': 'https://image.tmdb.org/t/p/w500/ar0B3b967v7s0.jpg',
  'داستان عامه‌پسند': 'https://image.tmdb.org/t/p/w500/fIE3S0g98co.jpg',
  'خانه داوود': 'https://image.tmdb.org/t/p/w500/7gPnS78gIofCOfU789v6VszgqD8.jpg',
  'مرد عنکبوتی ۴': 'https://image.tmdb.org/t/p/w500/8G3fToCg0W6Z0N36V8sHof9P.jpg',
  'آواتار ۳': 'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg',
  'شعله (Sholay)': 'https://image.tmdb.org/t/p/w500/u3bZgnbWSt6Z67Vzs8fof9P.jpg',
  'دنگل (Dangal)': 'https://image.tmdb.org/t/p/w500/z77Z8yS3K5XOnu2y16SgW8VQg04u.jpg',
  'باهوبالی (Baahubali)': 'https://image.tmdb.org/t/p/w500/9iN9M66YmU76Z67Vzs8fof9P.jpg',
  'آرآرآر (RRR)': 'https://image.tmdb.org/t/p/w500/v9Q66YmU76Z67Vzs8fof9P.jpg',
  'بازی مرکب': 'https://image.tmdb.org/t/p/w500/d5i966967v7s0.jpg',
  'انگل': 'https://image.tmdb.org/t/p/w500/7fc6fOL6B7Y8S67Vzs8fof9P.jpg',
  'قطار بوسان': 'https://image.tmdb.org/t/p/w500/sn89X66YmU76Z67Vzs8fof9P.jpg',
  'سقوط بر روی تو': 'https://image.tmdb.org/t/p/w500/d5i966967v7s0.jpg',
  'چوکور': 'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg',
  'عشق ممنوع': 'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg',
  'حریم سلطان': 'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg',
  'قیام ارطغرل': 'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg',
  'انتقام‌جویان: پایان بازی': 'https://image.tmdb.org/t/p/w500/8G3fToCg0W6Z0N36V8sHof9P.jpg',
  'ماموریت: غیرممکن': 'https://image.tmdb.org/t/p/w500/6659ofOfqfU7A6iCzkPqU68W7Y3.jpg',
  'دنیای ژوراسیک ۱': 'https://image.tmdb.org/t/p/w500/r7D7fM76395HGgOUgK9S88oSp05.jpg', 
  'دنیای ژوراسیک ۲: سقوط پادشاهی': 'https://image.tmdb.org/t/p/w500/lhg8u6AnvS9WcuWsbRRL6gJgI7r.jpg',
  'دنیای ژوراسیک ۳: قلمرو': 'https://image.tmdb.org/t/p/w500/caY7fH63wHGg9o6Sp8o01rSl05.jpg', 
  'سنت شکن ۱ (Divergent)': 'https://image.tmdb.org/t/p/w500/y7c96K6P8SS6P26p9Z.jpg', 
  'شورشی (Insurgent)': 'https://image.tmdb.org/t/p/w500/g1N1YvH0C3pbeR87SSTG6P26p9Z.jpg', 
  'هم‌پیمان (Allegiant)': 'https://image.tmdb.org/t/p/w500/u0bZgnbWSt6Z67Vzs8fof9P.jpg',
  'ماشین ها ۱': 'https://image.tmdb.org/t/p/w500/vp6Y54m4gVvXkbYgA4gGuX37C70.jpg', 
  'ماشین ها ۲': 'https://image.tmdb.org/t/p/w500/okIz66YmU76Z67Vzs8fof9P.jpg', 
  'ماشین ها ۳': 'https://image.tmdb.org/t/p/w500/f86D4967v7z0.jpg',
  'لبخند ۱ (Smile)': 'https://image.tmdb.org/t/p/w500/aY7fH63wHGg9o6Sp8o01rSl05.jpg', 
  'لبخند ۲ (Smile 2)': 'https://image.tmdb.org/t/p/w500/fZVE06PvH6CS609g8U26mY6Lzs2.jpg',
  'جوکر ۱ (Joker)': 'https://image.tmdb.org/t/p/w500/udDcl707C7N8S67Vzs8fof9P.jpg', 
  'جوکر ۲: جنون مشترک': 'https://image.tmdb.org/t/p/w500/or98X66YmU76Z67Vzs8fof9P.jpg',
  'ونوم ۱ (Venom)': 'https://image.tmdb.org/t/p/w500/2u0B3b967v7s0.jpg', 
  'ونوم ۲: بگذارید کارنیج بیاید': 'https://image.tmdb.org/t/p/w500/vZVE06PvH6CS609g8U26mY6Lzs2.jpg', 
  'ونوم ۳: رقص آخر': 'https://image.tmdb.org/t/p/w500/kDp1vUBUPm0Y8EbT3gR8UjFWXm4.jpg',
  'پسر جهنمی ۱ (Hellboy)': 'https://image.tmdb.org/t/p/w500/690g8U26mY6Lzs2.jpg', 
  'پسر جهنمی ۲: ارتش طلایی': 'https://image.tmdb.org/t/p/w500/690g8U26mY6Lzs2.jpg', 
  'پسر جهنمی ۳ (۲۰۱۹)': 'https://image.tmdb.org/t/p/w500/690g8U26mY6Lzs2.jpg',
  'ددپول ۱ (Deadpool)': 'https://image.tmdb.org/t/p/w500/fIE3S0g98co.jpg', 
  'ددپول ۲ (Deadpool 2)': 'https://image.tmdb.org/t/p/w500/ar0B3b967v7s0.jpg', 
  'ددپول و ولورین': 'https://image.tmdb.org/t/p/w500/7gPnS78gIofCOfU789v6VszgqD8.jpg',
  'ابرانیمیشن مگامیند': 'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg', 
  'مگامیند در برابر سندیکای نابودی': 'https://image.tmdb.org/t/p/w500/vpnVM9B69M4967v7z0.jpg',
  'فیلم گارفیلد (۲۰۲۴)': 'https://image.tmdb.org/t/p/w500/kDp1vUBUPm0Y8EbT3gR8UjFWXm4.jpg', 
  'گارفیلد ۱ (۲۰۰۴)': 'https://image.tmdb.org/t/p/w500/8G3fToCg0W6Z0N36V8sHof9P.jpg', 
  'گارفیلد ۲ (۲۰۰۶)': 'https://image.tmdb.org/t/p/w500/4Y6WI7icS6fUS6z67Vzs8fof9P.jpg'
};

export function getBeautifulPoster(title: string | undefined, isWide: boolean = false): string {
  if (!title) {
    const base = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba';
    return isWide 
      ? `${base}?w=1200&auto=format&fit=crop&ar=16:9&q=80`
      : `${base}?w=600&auto=format&fit=crop&ar=2:3&q=80`;
  }

  let basePhoto = MOVIE_UNSPLASH_BASES[title];
  if (!basePhoto) {
    const key = Object.keys(MOVIE_UNSPLASH_BASES).find(k => title.includes(k) || k.includes(title));
    if (key) {
      basePhoto = MOVIE_UNSPLASH_BASES[key];
    }
  }

  if (!basePhoto) {
    let hash = 0;
    for (let i = 0; i < title.length; i++) {
      hash += title.charCodeAt(i);
    }
    basePhoto = FALLBACK_POSTERS[hash % FALLBACK_POSTERS.length];
  }

  return isWide 
    ? `${basePhoto}?w=1200&auto=format&fit=crop&ar=16:9&q=80`
    : `${basePhoto}?w=600&auto=format&fit=crop&ar=2:3&q=80`;
}

export function proxyImage(url: string | undefined): string | undefined {
  if (!url) return url;
  
  if (url.startsWith('data:') || url.includes('images.weserv.nl') || url.includes('wsrv.nl')) {
    return url;
  }

  if (url.startsWith('/api/image-proxy')) {
    const match = url.match(/url=([^&]+)/);
    if (match) {
      url = decodeURIComponent(match[1]);
    } else {
      return url;
    }
  }

  if (url.startsWith('http://') || url.startsWith('https://')) {
    const cleanUrl = url.replace(/^https?:\/\//, '');
    return `https://images.weserv.nl/?url=${encodeURIComponent(cleanUrl)}`;
  }
  
  return url;
}

const movieArrays = [
  heroData,
  selectedTitles,
  updatedSeries,
  newMovies,
  popularSeries,
  updatedAnimations,
  updatedAnimes,
  iranian,
  documentaries,
  nostalgic,
  comingSoon,
  indian,
  korean,
  turkish,
  actionMovies,
];

for (const arr of movieArrays) {
  for (const item of arr) {
    if (item && 'title' in item) {
      item.image = getBeautifulPoster(item.title);
    }
  }
}

// Retain Unsplash for countries/actors/networks/articles
const otherArrays = [
  countries,
  actors,
  networks,
  articlesData,
];

for (const arr of otherArrays) {
  for (const item of arr) {
    if (item && 'image' in item) {
      item.image = proxyImage(item.image) || '';
    }
  }
}

for (const col of collections) {
  if (col.title) {
    col.image = getBeautifulPoster(col.title, true);
  }
  if (col.images && col.items) {
    col.images = col.items.slice(0, 3).map(it => getBeautifulPoster(it.title));
  }
  if (col.items) {
    for (const item of col.items) {
      if (item.title) {
        item.image = getBeautifulPoster(item.title);
      }
    }
  }
}

