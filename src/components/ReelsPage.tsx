import React, { useState, useRef, useEffect } from 'react';
import { ThumbsUp, ThumbsDown, MessageCircle, Share2, Play, Volume2, VolumeX, ChevronLeft, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Reel } from '../types';

const toPersianNumber = (num: number | string): string => {
  const farsiDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(num).replace(/[0-9]/g, (w) => farsiDigits[parseInt(w, 10)]);
};

export function ReelItem({ 
  reel, 
  isActive, 
  isMuted, 
  onMuteToggle, 
  isDarkMode, 
  likes, 
  toggleLike, 
  dislikes, 
  toggleDislike, 
  onItemClick 
}: { 
  reel: Reel, 
  isActive: boolean, 
  isMuted: boolean, 
  onMuteToggle: () => void, 
  isDarkMode: boolean, 
  likes: Record<string, { count: number, liked: boolean }>, 
  toggleLike: (id: string | number, defaultCount?: number) => void, 
  dislikes: Record<string, { count: number, disliked: boolean }>, 
  toggleDislike: (id: string | number, defaultCount?: number) => void, 
  onItemClick: (item: any) => void,
  key?: React.Key
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      if (isActive) {
        videoRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      } else {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
        setIsPlaying(false);
      }
    }
  }, [isActive]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    }
  };

  const itemLikes = likes[`reel_${reel.id}`] || { count: reel.likes, liked: false };
  const itemDislikes = dislikes[`reel_${reel.id}`] || { count: reel.dislikes, disliked: false };

  return (
    <div className="relative w-full h-full snap-start snap-always bg-black flex items-center justify-center">
      <video
        ref={videoRef}
        src={reel.videoUrl}
        className="w-full h-full object-cover"
        loop
        playsInline
        muted={isMuted}
        onClick={togglePlay}
        preload="auto"
      />

      {/* Overlay controls */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none" />

      {/* Play/Pause state overlay */}
      <AnimatePresence>
        {!isPlaying && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="absolute p-4 rounded-full bg-black/40 backdrop-blur-md pointer-events-none"
          >
            <Play className="w-8 h-8 text-white fill-current translate-x-0.5" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Yellow Centered Watch Movie Button */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10" dir="rtl">
        <button 
          onClick={() => onItemClick({ id: reel.movieId, title: reel.title, image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=500" })}
          className="px-8 py-3.5 rounded-full bg-yellow-400 hover:bg-yellow-500 text-zinc-950 font-black text-xs sm:text-sm tracking-wider transition-all shadow-xl shadow-yellow-400/35 active:scale-95 flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
        >
          <Play className="w-4.5 h-4.5 fill-current" />
          <span>مشاهده فیلم</span>
        </button>
      </div>
    </div>
  );
}

export function ReelsPage({ 
  reels, 
  isDarkMode, 
  likes, 
  toggleLike, 
  dislikes, 
  toggleDislike, 
  onItemClick 
}: { 
  reels: Reel[], 
  isDarkMode: boolean, 
  likes: Record<string, { count: number, liked: boolean }>, 
  toggleLike: (id: string | number, defaultCount?: number) => void, 
  dislikes: Record<string, { count: number, disliked: boolean }>, 
  toggleDislike: (id: string | number, defaultCount?: number) => void, 
  onItemClick: (item: any) => void 
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedGenre, setSelectedGenre] = useState<string>('همه');
  const [isYearOpen, setIsYearOpen] = useState(false);
  const [isGenreOpen, setIsGenreOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const YEARS = ['all', ...Array.from({ length: 2026 - 1900 + 1 }, (_, i) => String(2026 - i))];
  const GENRES = ['همه', 'اکشن', 'درام', 'انیمیشن', 'کمدی', 'جنایی', 'علمی تخیلی', 'ترسناک', 'هیجان انگیز', 'فانتزی', 'ماجراجویی', 'انیمه', 'آخرالزمان', 'کره ای', 'هندی', 'تاریخی', 'خانوادگی', 'رزمی'];

  const filteredReels = reels.filter(reel => {
    const matchesYear = selectedYear === 'all' || reel.year === selectedYear;
    const matchesGenre = selectedGenre === 'همه' || reel.genre === selectedGenre;
    return matchesYear && matchesGenre;
  });

  const handleScroll = () => {
    if (containerRef.current) {
      const { scrollTop, clientHeight } = containerRef.current;
      const index = Math.round(scrollTop / clientHeight);
      if (index !== activeIndex && index >= 0 && index < filteredReels.length) {
        setActiveIndex(index);
      }
    }
  };

  useEffect(() => {
    setActiveIndex(0);
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  }, [selectedYear, selectedGenre]);

  return (
    <div className="fixed inset-0 top-0 bottom-16 w-full max-w-md mx-auto overflow-hidden bg-black pb-0">
      {/* Year Filter Option */}
      <div className="absolute top-3 right-4 z-30 w-[calc(50%-22px)]" dir="rtl">
        <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-1.5 text-[9px] font-black pointer-events-none z-20 text-[#ffb800] bg-black">
          سال
        </span>
        <button
          onClick={() => {
            setIsYearOpen(!isYearOpen);
            setIsGenreOpen(false);
          }}
          className="w-full px-3.5 py-2.5 rounded-xl text-xs font-black transition-all bg-black/75 backdrop-blur-md text-white border border-[#ffb800] hover:bg-black/90 active:scale-95 flex items-center justify-between gap-1 shadow-lg select-none cursor-pointer"
        >
          <span className="truncate">{selectedYear === 'all' ? 'همه' : selectedYear}</span>
          <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${isYearOpen ? 'rotate-180 text-[#ffb800]' : 'text-[#ffb800]'}`} />
        </button>
        
        <AnimatePresence>
          {isYearOpen && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="absolute top-full right-0 left-0 mt-1.5 max-h-60 overflow-y-auto bg-black/95 backdrop-blur-md rounded-xl border border-white/15 z-55 py-1 flex flex-col shadow-2xl scrollbar-none"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {YEARS.map((year) => {
                const isSelected = selectedYear === year;
                return (
                  <button
                    key={year}
                    onClick={() => {
                      setSelectedYear(year);
                      setIsYearOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-right text-xs font-bold transition-all hover:bg-white/10 cursor-pointer ${
                      isSelected ? 'text-[#ffb800] bg-white/5 font-black' : 'text-zinc-300'
                    }`}
                  >
                    {year === 'all' ? 'همه' : year}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Genre Filter Option */}
      <div className="absolute top-3 left-4 z-30 w-[calc(50%-22px)]" dir="rtl">
        <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-1.5 text-[9px] font-black pointer-events-none z-20 text-[#ffb800] bg-black">
          ژانر
        </span>
        <button
          onClick={() => {
            setIsGenreOpen(!isGenreOpen);
            setIsYearOpen(false);
          }}
          className="w-full px-3.5 py-2.5 rounded-xl text-xs font-black transition-all bg-black/75 backdrop-blur-md text-white border border-[#ffb800] hover:bg-black/90 active:scale-95 flex items-center justify-between gap-1 shadow-lg select-none cursor-pointer"
        >
          <span className="truncate">{selectedGenre === 'همه' ? 'همه' : selectedGenre}</span>
          <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${isGenreOpen ? 'rotate-180 text-[#ffb800]' : 'text-[#ffb800]'}`} />
        </button>
        
        <AnimatePresence>
          {isGenreOpen && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="absolute top-full right-0 left-0 mt-1.5 max-h-60 overflow-y-auto bg-black/95 backdrop-blur-md rounded-xl border border-white/15 z-55 py-1 flex flex-col shadow-2xl scrollbar-none"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {GENRES.map((genre) => {
                const isSelected = selectedGenre === genre;
                return (
                  <button
                    key={genre}
                    onClick={() => {
                      setSelectedGenre(genre);
                      setIsGenreOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-right text-xs font-bold transition-all hover:bg-white/10 cursor-pointer ${
                      isSelected ? 'text-[#ffb800] bg-white/5 font-black' : 'text-zinc-300'
                    }`}
                  >
                    {genre === 'همه' ? 'همه' : genre}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div 
        ref={containerRef}
        onScroll={handleScroll}
        className="w-full h-full overflow-y-auto snap-y snap-mandatory scrollbar-none"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {filteredReels.length > 0 ? (
          filteredReels.map((reel, idx) => (
            <ReelItem
              key={reel.id}
              reel={reel}
              isActive={idx === activeIndex}
              isMuted={isMuted}
              onMuteToggle={() => setIsMuted(!isMuted)}
              isDarkMode={isDarkMode}
              likes={likes}
              toggleLike={toggleLike}
              dislikes={dislikes}
              toggleDislike={toggleDislike}
              onItemClick={onItemClick}
            />
          ))
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 text-zinc-400 bg-zinc-950" dir="rtl">
            <Play className="w-10 h-10 text-zinc-600 mb-3 animate-pulse" />
            <p className="font-black text-sm">رکوردی برای فیلتر انتخاب شده پیدا نشد.</p>
          </div>
        )}
      </div>
    </div>
  );
}
export default ReelsPage;
