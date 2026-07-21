import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { MediaItem } from '../types';
import { motion } from 'motion/react';

export function FavoritesPage({ 
  isDarkMode, 
  favorites, 
  onItemClick 
}: { 
  isDarkMode: boolean, 
  favorites: MediaItem[], 
  onItemClick: (item: any) => void 
}) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'movies' | 'series'>('all');

  // Swipe gesture persistence
  const [dragStartX, setDragStartX] = useState<number | null>(null);
  const [dragStartY, setDragStartY] = useState<number | null>(null);

  const startDrag = (clientX: number, clientY: number) => {
    setDragStartX(clientX);
    setDragStartY(clientY);
  };

  const endDrag = (clientX: number, clientY: number) => {
    if (dragStartX === null || dragStartY === null) return;

    const diffX = clientX - dragStartX;
    const diffY = clientY - dragStartY;

    // Check if the gesture is predominantly horizontal (not a vertical page scroll)
    if (Math.abs(diffX) > Math.abs(diffY)) {
      const minDistance = 45; // standard swipe threshold
      if (Math.abs(diffX) > minDistance) {
        const filters: ('all' | 'movies' | 'series')[] = ['all', 'movies', 'series'];
        const currentIndex = filters.indexOf(activeFilter);

        if (diffX > 0) {
          // Swipe Right (drag to right) -> Switch to next tab on the left (increase index)
          if (currentIndex < filters.length - 1) {
            setActiveFilter(filters[currentIndex + 1]);
          }
        } else {
          // Swipe Left (drag to left) -> Switch to next tab on the right (decrease index)
          if (currentIndex > 0) {
            setActiveFilter(filters[currentIndex - 1]);
          }
        }
      }
    }

    setDragStartX(null);
    setDragStartY(null);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches && e.touches[0]) {
      startDrag(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (e.changedTouches && e.changedTouches[0]) {
      endDrag(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    startDrag(e.clientX, e.clientY);
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    endDrag(e.clientX, e.clientY);
  };

  const allFavorites = favorites;
  const movieFavorites = favorites.filter(item => !item.isSeries);
  const seriesFavorites = favorites.filter(item => !!item.isSeries);

  const renderFavoriteGrid = (itemsList: MediaItem[], filterType: 'all' | 'movies' | 'series') => {
    if (itemsList.length === 0) {
      const typeLabel = filterType === 'movies' ? 'فیلمی' : filterType === 'series' ? 'سریالی' : 'موردی';
      return (
        <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in duration-300">
          <div className="w-16 h-16 rounded-full bg-zinc-350 dark:bg-zinc-800 flex items-center justify-center mb-4 shadow-sm border border-zinc-200 dark:border-zinc-700">
            <Heart className="w-8 h-8 text-white fill-white" />
          </div>
          <p className="text-sm font-bold text-zinc-650 dark:text-zinc-300">لیست پسندیده‌های شما خالی است</p>
          <p className="text-[11px] mt-1 text-zinc-400 dark:text-zinc-500">هیچ {typeLabel} به علاقه‌مندی‌ها اضافه نشده است</p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-3 gap-3">
        {itemsList.map((item) => (
          <div 
            key={item.id} 
            className="cursor-pointer group"
            onClick={() => onItemClick(item)}
          >
            <div className="relative aspect-[2/3] rounded-lg overflow-hidden mb-2 shadow-md">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
              
              {/* Rating Badge */}
              {(item.rating || item.rating === '0') && (
                <div className="absolute top-1 left-1 z-10 flex items-center gap-0.5 bg-[#ffb800] px-1.5 py-0.5 rounded-[3px] shadow">
                  <span className="text-black font-extrabold text-[10px]">{item.rating || '8.5'}</span>
                </div>
              )}
              
              {/* Year Badge */}
              {item.year && (
                <div className="absolute top-1 right-1 z-10 bg-black/90 px-1.5 py-0.5 rounded-[3px] text-white font-extrabold text-[10px] shadow">
                  {item.year || '2026'}
                </div>
              )}
              
              {/* Dubbed Badge */}
              {item.dubbed && (
                <div className="absolute bottom-1 right-1 z-10 bg-red-600 text-white font-vazirmatn text-[10px] font-extrabold px-1.5 py-0.5 rounded-[3px] shadow-md text-center inline-block">دوبله</div>
              )}
            </div>
            <div className="h-8 flex items-start justify-center text-center mt-1 w-full">
              <h3 className={`text-[11px] font-medium text-center break-words leading-tight line-clamp-2 px-1 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                {item.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div 
      className={`min-h-screen pb-24 pt-6 px-4 touch-pan-y ${isDarkMode ? 'bg-black/80 text-white' : 'bg-[#f0f2f5] text-gray-900'}`} 
      dir="rtl"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      {/* Dynamic Animated Tabs with exact luxurious alignment from Articles tab */}
      <div className="relative flex gap-1 mb-5 p-1 rounded-2xl bg-zinc-950/20 dark:bg-white/5 border border-zinc-200/50 dark:border-white/10" dir="rtl">
        <button 
          onClick={() => setActiveFilter('all')}
          className="relative flex-grow flex-1 py-1.5 text-xs font-black transition-colors duration-200 cursor-pointer rounded-xl focus:outline-hidden text-center"
        >
          {activeFilter === 'all' && (
            <motion.div 
              layoutId="activeFavoritesFilterTabBg"
              className="absolute inset-0 bg-[#ffb800] rounded-xl z-0 shadow-md shadow-[#ffb800]/25"
              transition={{ type: 'spring', stiffness: 220, damping: 23 }}
            />
          )}
          <span className={`relative z-10 transition-colors duration-200 ${activeFilter === 'all' ? 'text-black font-black' : (isDarkMode ? 'text-zinc-400' : 'text-zinc-500')}`}>
            همه
          </span>
        </button>
        <button 
          onClick={() => setActiveFilter('movies')}
          className="relative flex-grow flex-1 py-1.5 text-xs font-black transition-colors duration-200 cursor-pointer rounded-xl focus:outline-hidden text-center"
        >
          {activeFilter === 'movies' && (
            <motion.div 
              layoutId="activeFavoritesFilterTabBg"
              className="absolute inset-0 bg-[#ffb800] rounded-xl z-0 shadow-md shadow-[#ffb800]/25"
              transition={{ type: 'spring', stiffness: 220, damping: 23 }}
            />
          )}
          <span className={`relative z-10 transition-colors duration-200 ${activeFilter === 'movies' ? 'text-black font-black' : (isDarkMode ? 'text-zinc-400' : 'text-zinc-500')}`}>
            فیلم ها
          </span>
        </button>
        <button 
          onClick={() => setActiveFilter('series')}
          className="relative flex-grow flex-1 py-1.5 text-xs font-black transition-colors duration-200 cursor-pointer rounded-xl focus:outline-hidden text-center"
        >
          {activeFilter === 'series' && (
            <motion.div 
              layoutId="activeFavoritesFilterTabBg"
              className="absolute inset-0 bg-[#ffb800] rounded-xl z-0 shadow-md shadow-[#ffb800]/25"
              transition={{ type: 'spring', stiffness: 220, damping: 23 }}
            />
          )}
          <span className={`relative z-10 transition-colors duration-200 ${activeFilter === 'series' ? 'text-black font-black' : (isDarkMode ? 'text-zinc-400' : 'text-zinc-500')}`}>
            سریال ها
          </span>
        </button>
      </div>

      {/* Smooth Horizontal Swiping / Sliding Panels */}
      <div className="w-full overflow-hidden">
        <motion.div
          animate={{ 
            x: activeFilter === 'all' 
              ? '0%' 
              : activeFilter === 'movies' 
                ? '33.3333%' 
                : '66.6666%' 
          }}
          transition={{ type: 'tween', ease: 'easeInOut', duration: 0.22 }}
          className="flex w-[300%] dir-rtl will-change-transform"
        >
          {/* Column 1: all */}
          <div className="w-1/3 px-1 shrink-0">
            {renderFavoriteGrid(allFavorites, 'all')}
          </div>

          {/* Column 2: movies */}
          <div className="w-1/3 px-1 shrink-0">
            {renderFavoriteGrid(movieFavorites, 'movies')}
          </div>

          {/* Column 3: series */}
          <div className="w-1/3 px-1 shrink-0">
            {renderFavoriteGrid(seriesFavorites, 'series')}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
export default FavoritesPage;
