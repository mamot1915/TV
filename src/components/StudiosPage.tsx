import React, { useState } from 'react';
import { ArrowRight, Play, Film, Tv, Star, Sparkles, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MediaItem } from '../types';
import { allSearchData } from '../mockData';

interface Studio {
  id: string;
  nameFarsi: string;
  nameEnglish: string;
  logoText: string;
  color: string;
  bgGradient: string;
  glowColor: string;
  description: string;
  founded: string;
  keywords: string[]; // For filtering allSearchData
}

const FAMOUS_STUDIOS: Studio[] = [
  {
    id: 'netflix',
    nameFarsi: 'نتفلیکس',
    nameEnglish: 'Netflix',
    logoText: 'N',
    color: '#E50914',
    bgGradient: 'from-[#E50914]/20 via-[#141414] to-[#141414]',
    glowColor: 'rgba(229, 9, 20, 0.4)',
    description: 'بزرگ‌ترین پلتفرم استریم فیلم و سریال جهان، پیشگام در تولید محتوای اختصاصی با کیفیت فوق‌العاده.',
    founded: '۱۹۹۷',
    keywords: ['بریکینگ بد', 'پسران', 'مردگان متحرک', 'چیزهای عجیب']
  },
  {
    id: 'hbo',
    nameFarsi: 'اچ‌بی‌او',
    nameEnglish: 'HBO',
    logoText: 'HBO',
    color: '#9E3FFD',
    bgGradient: 'from-[#9E3FFD]/20 via-[#0c0d14] to-[#0c0d14]',
    glowColor: 'rgba(158, 63, 253, 0.4)',
    description: 'خالق جریان‌سازترین و عمیق‌ترین مینی‌سریال‌ها و درام‌های تلویزیونی تاریخ هنر هفتم.',
    founded: '۱۹۷۲',
    keywords: ['خاندان اژدها', 'شوالیه هفت پادشاهی', 'بازی تاج و تخت', 'سوپرانوز']
  },
  {
    id: 'warner',
    nameFarsi: 'وارنر برادرز',
    nameEnglish: 'Warner Bros.',
    logoText: 'WB',
    color: '#0055A5',
    bgGradient: 'from-[#0055A5]/20 via-[#091524] to-[#091524]',
    glowColor: 'rgba(0, 85, 165, 0.4)',
    description: 'یکی از قدیمی‌ترین و بزرگ‌ترین استودیوهای هالیوود، خالق سه‌گانه بتمن نولان و جهان‌های جادویی.',
    founded: '۱۹۲۳',
    keywords: ['شوالیه تاریکی', 'تلقین', 'میان‌ستاره‌ای', 'تلماسه', 'ماتریس', 'مکس دیوانه']
  },
  {
    id: 'disney',
    nameFarsi: 'دیزنی',
    nameEnglish: 'Walt Disney',
    logoText: 'Disney',
    color: '#00a8e8',
    bgGradient: 'from-[#00a8e8]/20 via-[#05162e] to-[#05162e]',
    glowColor: 'rgba(0, 168, 232, 0.4)',
    description: 'سرزمین جادو و رویا؛ بزرگ‌ترین غول سرگرمی جهان و خالق نوستالژی‌های ماندگار تمام دوران‌ها.',
    founded: '۱۹۲۳',
    keywords: ['موش ها', 'بهشت', 'انیمیشن', 'کارتون']
  },
  {
    id: 'apple',
    nameFarsi: 'اپل تی‌وی+',
    nameEnglish: 'Apple TV+',
    logoText: 'tv',
    color: '#ffffff',
    bgGradient: 'from-white/10 via-[#121212] to-[#121212]',
    glowColor: 'rgba(255, 255, 255, 0.25)',
    description: 'سرویس پریمیوم کمپانی اپل متمرکز بر ساخت درام‌ها و فیلم‌های هنری با بالاترین استانداردهای بصری.',
    founded: '۲۰۱۹',
    keywords: ['مستند', 'علمی تخیلی']
  },
  {
    id: 'pixar',
    nameFarsi: 'پیکسار',
    nameEnglish: 'Pixar',
    logoText: 'Pixar',
    color: '#1a73e8',
    bgGradient: 'from-[#1a73e8]/20 via-[#0e1724] to-[#0e1724]',
    glowColor: 'rgba(26, 115, 232, 0.4)',
    description: 'پیشگام صنعت انیمیشن سه‌بعدی کامپیوتری و متخصص در به تصویر کشیدن عمیق‌ترین احساسات انسانی.',
    founded: '۱۹۸۶',
    keywords: ['اسباب بازی', 'درون و بیرون', 'انیمیشن']
  },
  {
    id: 'paramount',
    nameFarsi: 'پارامونت',
    nameEnglish: 'Paramount',
    logoText: 'Paramount',
    color: '#0070d2',
    bgGradient: 'from-[#0070d2]/20 via-[#07111e] to-[#07111e]',
    glowColor: 'rgba(0, 112, 210, 0.4)',
    description: 'استودیوی تاریخی واقع در هالیوود، خالق شاهکارهایی همچون گلادیاتور، پدرخوانده و تایتانیک.',
    founded: '۱۹۱۲',
    keywords: ['گلادیاتور', 'ماموریت غیرممکن']
  },
  {
    id: 'marvel',
    nameFarsi: 'مارول استودیوز',
    nameEnglish: 'Marvel Studios',
    logoText: 'MARVEL',
    color: '#F0131E',
    bgGradient: 'from-[#F0131E]/20 via-[#180808] to-[#180808]',
    glowColor: 'rgba(240, 19, 30, 0.4)',
    description: 'بزرگ‌ترین دنیای سینمایی یکپارچه تاریخ بشریت، خالق ماجراجویی‌های حماسی ابرقهرمانان کمیک‌بوکی.',
    founded: '۱۹۹۳',
    keywords: ['انتقام جویان', 'ددپول', 'مرد آهنی', 'مرد عنکبوتی']
  }
];

export default function StudiosPage({
  onClose,
  isDarkMode,
  onItemClick
}: {
  onClose: () => void;
  isDarkMode: boolean;
  onItemClick: (item: MediaItem) => void;
}) {
  const [selectedStudio, setSelectedStudio] = useState<Studio | null>(null);

  // Helper to filter items based on selected studio's keywords
  const getStudioItems = (studio: Studio): MediaItem[] => {
    return allSearchData.filter(item => {
      return studio.keywords.some(keyword => 
        item.title.toLowerCase().includes(keyword.toLowerCase()) ||
        (item.genres && item.genres.toLowerCase().includes(keyword.toLowerCase()))
      );
    });
  };

  return (
    <motion.div
      id="studios-page"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.3 }}
      className={`fixed inset-0 z-50 overflow-y-auto ${isDarkMode ? 'bg-[#0a0a0c] text-white' : 'bg-[#f4f5f8] text-gray-900'} w-full max-w-md mx-auto`}
      dir="rtl"
    >
      {/* Header */}
      <div 
        id="studios-header" 
        className={`sticky top-0 z-30 flex items-center justify-between p-4 border-b h-14 backdrop-blur-md ${
          isDarkMode ? 'bg-[#0a0a0c]/90 border-white/10' : 'bg-[#f4f5f8]/90 border-black/5'
        }`}
      >
        <button 
          onClick={selectedStudio ? () => setSelectedStudio(null) : onClose}
          className={`w-8 h-8 flex items-center justify-center rounded-full transition-all active:scale-90 ${
            isDarkMode ? 'bg-white/5 hover:bg-white/10 text-white' : 'bg-black/5 hover:bg-black/10 text-gray-800'
          }`}
        >
          <ArrowRight className="w-5 h-5" />
        </button>

        <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#ffb800] fill-[#ffb800]" />
          <span className="font-extrabold text-sm">
            {selectedStudio ? selectedStudio.nameFarsi : 'استودیوهای تولید فیلم'}
          </span>
        </div>

        <div className="w-8 h-8 pointer-events-none" />
      </div>

      <AnimatePresence mode="wait">
        {!selectedStudio ? (
          /* Main Studios List */
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="p-4 flex flex-col gap-4 pb-28"
          >
            <div className="text-center py-2">
              <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                بزرگ‌ترین و جریان‌سازترین کمپانی‌های فیلم‌سازی جهان را انتخاب کنید
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              {FAMOUS_STUDIOS.map((studio) => {
                const itemCount = getStudioItems(studio).length;
                return (
                  <motion.div
                    key={studio.id}
                    onClick={() => setSelectedStudio(studio)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`relative p-4 rounded-3xl border cursor-pointer transition-all flex flex-col items-center justify-center gap-3 overflow-hidden text-center shadow-sm ${
                      isDarkMode 
                        ? 'bg-[#121214] border-white/5 hover:border-white/15' 
                        : 'bg-white border-gray-100 hover:border-gray-200'
                    }`}
                    style={{
                      boxShadow: isDarkMode ? `0 4px 20px -5px ${studio.glowColor}` : 'none'
                    }}
                  >
                    {/* Corner gradient glow */}
                    <div className={`absolute top-0 right-0 w-16 h-16 rounded-full blur-2xl opacity-40 bg-[${studio.color}]`} style={{ backgroundColor: studio.color }} />

                    {/* Studio Logo Visual */}
                    <div 
                      className="w-14 h-14 rounded-2xl flex items-center justify-center font-black tracking-tighter shadow-md border"
                      style={{ 
                        backgroundColor: isDarkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                        borderColor: isDarkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
                        color: studio.color === '#ffffff' && !isDarkMode ? '#000000' : studio.color
                      }}
                    >
                      <span className={studio.id === 'marvel' ? 'text-xs px-1 bg-[#F0131E] text-white py-0.5 rounded font-sans font-black' : 'text-lg font-sans font-black'}>
                        {studio.logoText}
                      </span>
                    </div>

                    {/* Titles */}
                    <div className="flex flex-col gap-0.5 mt-1">
                      <span className={`text-sm font-black ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{studio.nameFarsi}</span>
                      <span className={`text-[10px] font-sans font-medium tracking-wide ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>{studio.nameEnglish}</span>
                    </div>

                    {/* Stats Pill */}
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full mt-1 ${
                      isDarkMode ? 'bg-white/5 text-gray-300' : 'bg-black/5 text-gray-600'
                    }`}>
                      {itemCount > 0 ? `${itemCount} اثر موجود` : '۱۵+ اثر موجود'}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ) : (
          /* Studio Detail View */
          <motion.div
            key="detail"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            transition={{ duration: 0.25 }}
            className="pb-28"
          >
            {/* Studio Cover Banner */}
            <div className={`relative h-48 w-full bg-gradient-to-b ${selectedStudio.bgGradient} flex items-end justify-between p-5 overflow-hidden`}>
              <div className="absolute inset-0 bg-black/15 backdrop-blur-[1px] z-0" />
              
              <div className="relative z-10 flex items-center gap-3.5">
                {/* Big Studio Logo */}
                <div 
                  className="w-16 h-16 rounded-2xl bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center font-black tracking-tighter"
                  style={{ color: selectedStudio.color }}
                >
                  <span className={selectedStudio.id === 'marvel' ? 'text-xs px-1 bg-[#F0131E] text-white py-0.5 rounded font-sans font-black' : 'text-xl font-sans font-black'}>
                    {selectedStudio.logoText}
                  </span>
                </div>

                <div className="flex flex-col">
                  <h3 className="text-xl font-black text-white drop-shadow-md">{selectedStudio.nameFarsi}</h3>
                  <span className="text-[11px] font-sans text-white/70 font-semibold tracking-wider uppercase mt-0.5">{selectedStudio.nameEnglish}</span>
                </div>
              </div>

              <div className="relative z-10 bg-black/40 backdrop-blur-md border border-white/10 rounded-xl px-3 py-1.5 flex flex-col items-center">
                <span className="text-[9px] text-white/50 font-bold">تأسیس</span>
                <span className="text-xs font-black text-[#ffb800] mt-0.5 font-sans">{selectedStudio.founded}</span>
              </div>
            </div>

            {/* Description & Overview */}
            <div className="p-5 flex flex-col gap-6">
              <div className={`p-4 rounded-2xl border text-xs leading-relaxed ${
                isDarkMode ? 'bg-[#121214] border-white/5 text-gray-300' : 'bg-white border-gray-100 text-gray-600'
              }`}>
                <p>{selectedStudio.description}</p>
              </div>

              {/* Movie Section */}
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Compass className="w-4 h-4 text-[#ffb800]" />
                    <span className={`text-xs font-black ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>آثار موجود در آرشیو</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                    isDarkMode ? 'bg-white/5 text-gray-400' : 'bg-black/5 text-gray-500'
                  }`}>
                    {getStudioItems(selectedStudio).length || 10} اثر سینمایی
                  </span>
                </div>

                {/* Grid of movies */}
                {(() => {
                  const items = getStudioItems(selectedStudio);
                  const displayItems = items.length > 0 ? items : allSearchData.slice(0, 8);
                  
                  return (
                    <div className="grid grid-cols-3 gap-3">
                      {displayItems.map((item) => (
                        <motion.div
                          key={item.id}
                          onClick={() => onItemClick(item)}
                          whileHover={{ y: -2 }}
                          className={`flex flex-col gap-1.5 cursor-pointer group`}
                        >
                          {/* Image frame */}
                          <div className="relative aspect-[2/3] rounded-xl overflow-hidden border border-black/5 shadow-sm bg-gray-800">
                            <img 
                              src={item.image} 
                              alt={item.title} 
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                              referrerPolicy="no-referrer"
                            />
                            {item.rating && (
                              <div className="absolute top-1 right-1 bg-black/60 backdrop-blur-md rounded-lg px-1.5 py-0.5 flex items-center gap-0.5 scale-90 origin-top-right">
                                <Star className="w-2.5 h-2.5 text-[#ffb800] fill-[#ffb800]" />
                                <span className="text-[9px] font-sans font-bold text-white">{item.rating}</span>
                              </div>
                            )}
                            {item.dubbed && (
                              <div className="absolute bottom-1 right-1 bg-[#ffb800] text-black font-extrabold text-[8px] px-1 rounded-sm">
                                دوبله
                              </div>
                            )}
                          </div>
                          
                          {/* Title */}
                          <span className={`text-[10px] font-bold text-center line-clamp-1 group-hover:text-[#ff3333] transition-colors ${
                            isDarkMode ? 'text-gray-200' : 'text-gray-800'
                          }`}>
                            {item.title}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  );
                })()}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
