import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { MediaItem, Collection, Actor, Network, Country } from '../types';

export function TypingText({ texts = [] }: { texts?: string[] }) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!texts || texts.length === 0) return;
    let timer: NodeJS.Timeout;
    const currentFullText = texts[currentTextIndex];
    if (!currentFullText) return;

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayedText(prev => prev.slice(0, -1));
      }, 50);
    } else {
      timer = setTimeout(() => {
        setDisplayedText(currentFullText.slice(0, displayedText.length + 1));
      }, 100);
    }

    if (!isDeleting && displayedText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setCurrentTextIndex(prev => (prev + 1) % texts.length);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentTextIndex, texts]);

  return (
    <div className="flex justify-end items-center h-6" dir="rtl">
      <span className="text-xs font-black text-[#10b981]">{displayedText}</span>
      <span className="w-1 h-4 bg-[#10b981] ml-1 animate-pulse"></span>
    </div>
  );
}

export function Card({ 
  item, 
  isDarkMode, 
  onClick 
}: { 
  item: any; 
  isDarkMode: boolean; 
  onClick?: () => void; 
  key?: React.Key;
}) {
  return (
    <div className="flex-none w-[26vw] sm:w-[120px] max-w-[130px] flex flex-col gap-1.5 cursor-pointer group snap-start" onClick={onClick}>
      <div className={`relative aspect-[2/3] rounded-lg overflow-hidden shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-200'}`}>
        <img 
          src={item.image} 
          alt={item.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 movie-poster"
          referrerPolicy="no-referrer"
        />
        
        {/* Rating Corner Badge */}
        {(item.rating || item.rating === 0 || item.rating === '0') && (
          <div className="absolute top-1 left-1 z-10 flex items-center gap-0.5 bg-[#ffb800] px-1.5 py-0.5 rounded-[3px] shadow">
            <span className="text-black font-extrabold text-[10px]">{item.rating || '8.5'}</span>
          </div>
        )}
        
        {/* Year Corner Badge - Dark High-Contrast Background */}
        {item.year && (
          <div className="absolute top-1 right-1 z-10 bg-black/90 px-1.5 py-0.5 rounded-[3px] text-white font-extrabold text-[10px] shadow">
            {item.year || '2023'}
          </div>
        )}

        {/* Dubbed Corner Badge */}
        {item.dubbed && (
          <div className="absolute bottom-1 right-1 z-10 bg-red-600 text-white font-vazirmatn text-[10px] font-extrabold px-1.5 py-0.5 rounded-[3px] shadow-md text-center">دوبله</div>
        )}
      </div>
      
      {/* Detail Block */}
      <div className="flex flex-col items-center justify-center mt-1 w-full h-8">
        <h3 className={`text-[11px] font-bold break-words w-full text-center leading-tight line-clamp-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`} dir="rtl">
          {item.title}
        </h3>
      </div>
    </div>
  );
}

export function Section({ 
  title, 
  items = [], 
  isDarkMode, 
  onItemClick, 
  onViewMore 
}: { 
  title: string; 
  items: any[]; 
  isDarkMode: boolean; 
  onItemClick?: (item: any) => void; 
  onViewMore?: () => void; 
}) {
  return (
    <div className="flex flex-col gap-8 mb-6" dir="rtl">
      {/* Section Header */}
      <div className={`flex justify-between items-center px-3 py-1.5 mx-2 rounded-2xl border ${isDarkMode ? 'bg-white/10 border-white/5 shadow-md' : 'bg-black/5 border-black/10'}`}>
        <h2 className={`text-[15px] sm:text-[17px] font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          {title}
        </h2>
        {onViewMore && (
          <button onClick={onViewMore} className="flex items-center gap-1 text-xs font-medium text-gray-400 hover:text-gray-300 transition-colors">
            مشاهده بیشتر
            <ChevronLeft className="w-4 h-4 text-[#ffb800]" />
          </button>
        )}
      </div>

      {/* Horizontal Scroll List */}
      <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 px-2 snap-x">
        {items.slice(0, 15).map((item) => (
          <Card key={item.id} item={item} isDarkMode={isDarkMode} onClick={() => onItemClick && onItemClick(item)} />
        ))}
      </div>
    </div>
  );
}

export function ComingSoonSection({ 
  title, 
  items = [], 
  isDarkMode, 
  onItemClick, 
  onViewMore 
}: { 
  title: string; 
  items: any[]; 
  isDarkMode: boolean; 
  onItemClick?: (item: any) => void; 
  onViewMore?: () => void; 
}) {
  const getDaysRemaining = (itemId: number) => {
    // Map target dates for each item id relative to July 2, 2026
    const targetDates: Record<number, string> = {
      101: '2026-07-12T00:00:00', // 10 days from July 2, 2026
      102: '2026-07-26T00:00:00', // 24 days
      103: '2026-08-16T00:00:00', // 45 days
      104: '2026-10-02T00:00:00', // 92 days
    };

    const targetStr = targetDates[itemId] || '2026-07-15T00:00:00';
    const targetDate = new Date(targetStr);
    const currentDate = new Date();
    const diffTime = targetDate.getTime() - currentDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  return (
    <div className="flex flex-col gap-8 mb-6" dir="rtl">
      {/* Section Header */}
      <div className={`flex justify-between items-center px-3 py-1.5 mx-2 rounded-2xl border ${isDarkMode ? 'bg-white/10 border-white/5 shadow-md' : 'bg-black/5 border-black/10'}`}>
        <h2 className={`text-[15px] sm:text-[17px] font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{title}</h2>
        {onViewMore && (
          <button onClick={onViewMore} className="flex items-center gap-1 text-xs font-medium text-gray-400 hover:text-gray-300 transition-colors">
            مشاهده بیشتر
            <ChevronLeft className="w-4 h-4 text-[#ffb800]" />
          </button>
        )}
      </div>

      {/* Horizontal Scroll List */}
      <div className="flex overflow-x-auto hide-scrollbar pb-2 snap-x snap-mandatory">
        {items.slice(0, 15).map((item) => (
          <div key={item.id} className="flex-none w-full px-2 snap-start">
            <div 
              className={`w-full aspect-[16/9.5] relative rounded-2xl overflow-hidden shadow-xl border ${
                isDarkMode 
                  ? 'bg-[#151516] border-white/5 shadow-black/50' 
                  : 'bg-white border-gray-200/80 shadow-gray-200/40'
              }`}
            >
              {/* Image & Dark Overlays (Removed gradients, transparent poster) */}
              <div className="absolute inset-0">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 movie-poster"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Main Content Area (Full Width, with balanced right/left padding) */}
              <div className="absolute inset-0 p-4.5 flex flex-col justify-between z-10" dir="rtl">
                {/* Top Row: Glowing Coming Soon Badge & Symmetrical Timer (no red background) */}
                <div className="flex justify-between items-center w-full">
                  <span className="bg-[#ffb800] text-black text-[9px] font-black px-2 py-0.5 rounded-full shadow-md">
                    بزودی
                  </span>
                  
                  {/* Countdown Timer Badge with no background & equal distance on left */}
                  <span className="text-white text-[11px] font-black flex items-center gap-1.5 drop-shadow-[0_1.5px_2.5px_rgba(0,0,0,0.85)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                    {getDaysRemaining(item.id)} روز دیگر
                  </span>
                </div>

                {/* Bottom Row: Title only (No English letters or year) */}
                <div className="flex flex-col gap-1">
                  <h3 className="text-white font-black text-sm drop-shadow line-clamp-1">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CollectionSection({ 
  title, 
  items = [], 
  isDarkMode, 
  onViewMore, 
  onItemClick 
}: { 
  title: string; 
  items: any[]; 
  isDarkMode: boolean; 
  onViewMore?: () => void; 
  onItemClick?: (item: any) => void; 
}) {
  return (
    <div className="flex flex-col gap-8 mb-6" dir="rtl">
      <div className={`flex justify-between items-center px-3 py-1.5 mx-2 rounded-2xl border ${isDarkMode ? 'bg-white/10 border-white/5 shadow-md' : 'bg-black/5 border-black/10'}`}>
        <h2 className={`text-[15px] sm:text-[17px] font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{title}</h2>
        {onViewMore && (
          <button onClick={onViewMore} className="flex items-center gap-1 text-xs font-medium text-gray-400 hover:text-gray-300 transition-colors">
            مشاهده بیشتر
            <ChevronLeft className="w-4 h-4 text-[#ffb800]" />
          </button>
        )}
      </div>
      <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 px-2">
        {items.slice(0, 15).map((item) => (
          <div 
            key={item.id} 
            onClick={() => onItemClick && onItemClick(item)} 
            className={`flex-none w-[58vw] sm:w-[220px] max-w-[220px] flex flex-col rounded-lg overflow-hidden cursor-pointer shadow-sm border ${
              isDarkMode 
                ? 'bg-[#151516] border-white/5' 
                : 'bg-white border-gray-200/80'
            }`}
          >
            {/* Poster / Image (aspect-3/2 horizontal rectangular layout, no transition or scale) */}
            <div className="relative aspect-[3/2] w-full overflow-hidden">
              <img 
                src={item.images?.[0] || item.image} 
                alt={item.title} 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer" 
              />
            </div>
            
            {/* Attached Box beneath it */}
            <div className="p-2.5 flex items-center justify-center text-center flex-1" dir="rtl">
              <h3 className={`text-xs sm:text-sm font-black text-center line-clamp-1 w-full leading-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {item.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CountrySection({ 
  title, 
  items = [], 
  isDarkMode, 
  onCountryClick 
}: { 
  title: string; 
  items: any[]; 
  isDarkMode: boolean; 
  onCountryClick?: (name: string) => void; 
}) {
  return (
    <div className="flex flex-col gap-8 mb-6">
      <div className={`flex justify-between items-center px-3 py-1.5 mx-2 rounded-2xl border ${isDarkMode ? 'bg-white/10 border-white/5 shadow-md' : 'bg-black/5 border-black/10'}`}>
        <h2 className={`text-[15px] sm:text-[17px] font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{title}</h2>
        <button className={`flex items-center transition-colors text-xs font-medium ${isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900'}`}>
          نمایش همه
          <ChevronLeft className="w-4 h-4 text-[#ffb800]" />
        </button>
      </div>
      <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 px-2 snap-x">
        {items.slice(0, 15).map((item) => (
          <div key={item.id} className="flex-none w-[32%] min-w-[110px] flex flex-col gap-2 cursor-pointer snap-start" onClick={() => onCountryClick?.(item.name)}>
            <div className="relative aspect-[3/2] rounded-xl overflow-hidden shadow-sm">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {/* Wrinkle effect overlay */}
              <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{
                backgroundImage: `linear-gradient(45deg, rgba(0,0,0,0.4) 0%, transparent 20%, rgba(255,255,255,0.4) 40%, transparent 60%, rgba(0,0,0,0.3) 80%, transparent 100%), linear-gradient(-45deg, rgba(255,255,255,0.3) 0%, transparent 30%, rgba(0,0,0,0.4) 70%, transparent 100%)`
              }}></div>
            </div>
            <h3 className={`text-xs font-medium text-center ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{item.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ActorSection({ 
  title, 
  items = [], 
  isDarkMode, 
  onActorClick 
}: { 
  title: string; 
  items: any[]; 
  isDarkMode: boolean; 
  onActorClick?: (actor: any) => void; 
}) {
  return (
    <div className="flex flex-col gap-8 mb-6">
      <div className={`flex justify-between items-center px-3 py-1.5 mx-2 rounded-2xl border ${isDarkMode ? 'bg-white/10 border-white/5 shadow-md' : 'bg-black/5 border-black/10'}`}>
        <h2 className={`text-[15px] sm:text-[17px] font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{title}</h2>
        <button className={`flex items-center transition-colors text-xs font-medium ${isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900'}`}>
          نمایش همه
          <ChevronLeft className="w-4 h-4 text-[#ffb800]" />
        </button>
      </div>
      <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 px-2 snap-x">
        {items.slice(0, 15).map((item) => (
          <div key={item.id} className="flex-none w-[24%] min-w-[85px] flex flex-col gap-2 cursor-pointer snap-start" onClick={() => onActorClick?.(item)}>
            <div className="relative aspect-square rounded-[4px] overflow-hidden">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <h3 className={`text-[10px] font-medium text-center line-clamp-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`} dir="ltr">{item.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export function NetworkSection({ 
  title, 
  items = [], 
  isDarkMode, 
  onNetworkClick 
}: { 
  title: string; 
  items: any[]; 
  isDarkMode: boolean; 
  onNetworkClick?: (name: string) => void; 
}) {
  return (
    <div className="flex flex-col gap-8 mb-6">
      <div className={`flex justify-between items-center px-3 py-1.5 mx-2 rounded-2xl border ${isDarkMode ? 'bg-white/10 border-white/5 shadow-md' : 'bg-black/5 border-black/10'}`}>
        <h2 className={`text-[15px] sm:text-[17px] font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{title}</h2>
        <button className={`flex items-center transition-colors text-xs font-medium ${isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900'}`}>
          نمایش همه
          <ChevronLeft className="w-4 h-4 text-[#ffb800]" />
        </button>
      </div>
      <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 px-2 snap-x">
        {items.slice(0, 15).map((item) => (
          <div key={item.id} className={`flex-none w-[28%] min-w-[100px] flex flex-col gap-2 cursor-pointer snap-start p-2 rounded-2xl ${isDarkMode ? 'bg-white/10 border border-white/5 shadow-md' : 'bg-white shadow-sm border border-gray-200'}`} onClick={() => onNetworkClick?.(item.name)}>
            <div className="relative aspect-square rounded-[4px] overflow-hidden">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <h3 className={`text-[11px] font-medium text-center ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`} dir="ltr">{item.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SearchCard({ 
  item, 
  isDarkMode, 
  onClick 
}: { 
  item: any; 
  isDarkMode: boolean; 
  onClick?: () => void; 
}) {
  return (
    <div className="flex flex-col gap-1.5 cursor-pointer group" onClick={onClick}>
      <div className={`relative aspect-[2/3] rounded-lg overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-gray-200'}`}>
        <img 
          src={item.image} 
          alt={item.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 movie-poster"
          referrerPolicy="no-referrer"
        />
        
        {/* Rating Corner Badge */}
        {(item.rating || item.rating === 0 || item.rating === '0') && (
          <div className="absolute top-1 left-1 z-10 flex items-center gap-0.5 bg-[#ffb800] px-1.5 py-0.5 rounded-[3px] shadow">
            <span className="text-black font-extrabold text-[10px]">{item.rating}</span>
          </div>
        )}

        {/* Year Corner Badge */}
        {item.year && (
          <div className="absolute top-1 right-1 z-10 bg-black/90 px-1.5 py-0.5 rounded-[3px] text-white font-extrabold text-[10px] shadow">
            {item.year}
          </div>
        )}

        {/* Dubbed Corner Badge */}
        {item.dubbed && (
          <div className="absolute bottom-1 right-1 z-10 bg-red-600 text-white font-vazirmatn text-[10px] font-extrabold px-1.5 py-0.5 rounded-[3px] shadow-md">دوبله</div>
        )}
      </div>
      <h3 className={`text-[11px] font-medium line-clamp-2 leading-tight text-center ${isDarkMode ? 'text-white' : 'text-gray-900'}`} dir="auto">
        {item.title}
      </h3>
    </div>
  );
}

export function NavItem({ 
  icon, 
  label, 
  active, 
  onClick, 
  isDarkMode 
}: { 
  icon: any; 
  label: string; 
  active: boolean; 
  onClick: () => void; 
  isDarkMode: boolean; 
}) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1.5 flex-1 py-1 px-1 transition-colors relative ${
        active ? 'text-[#ffb800] font-black' : 'text-white font-bold opacity-100'
      }`}
    >
      <div className={`transition-transform duration-300 ${active ? 'scale-110 text-[#ffb800]' : 'text-white'}`}>
        {icon}
      </div>
      <span className={`text-[10.5px] font-extrabold whitespace-nowrap transition-colors duration-300 ${active ? 'text-[#ffb800]' : 'text-white'}`}>
        {label}
      </span>
    </button>
  );
}
export default Section;
