import React from 'react';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

const BOX_OFFICE_MOVIES = [
  { rank: 1, title: 'Deadpool & Wolverine', farsiTitle: 'ددپول و ولورین (۲۰۲۴)', grossWeekend: '$97.0M', grossTotal: '$603.8M', weeks: 5, change: '+5%', status: 'up', image: 'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=300', releaseDate: '2024.07.26' },
  { rank: 2, title: 'Inside Out 2', farsiTitle: 'درون و بیرون ۲', grossWeekend: '$35.2M', grossTotal: '$650.1M', weeks: 11, change: '-12%', status: 'down', image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=300', releaseDate: '2024.06.14' },
  { rank: 3, title: 'Alien: Romulus', farsiTitle: 'بیگانه: رومولوس', grossWeekend: '$16.2M', grossTotal: '$90.5M', weeks: 2, change: 'جدید', status: 'new', image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=300', releaseDate: '2024.08.16' },
  { rank: 4, title: 'It Ends with Us', farsiTitle: 'ما تمامش می‌کنیم', grossWeekend: '$11.8M', grossTotal: '$135.8M', weeks: 3, change: '-30%', status: 'down', image: 'https://images.unsplash.com/photo-1518887570146-0612132dd618?q=80&w=300', releaseDate: '2024.08.09' },
  { rank: 5, title: 'Twisters', farsiTitle: 'گردبادها', grossWeekend: '$6.1M', grossTotal: '$258.0M', weeks: 6, change: '-20%', status: 'down', image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=300', releaseDate: '2024.07.19' },
  { rank: 6, title: 'Despicable Me 4', farsiTitle: 'من نفرت‌انگیز ۴', grossWeekend: '$4.4M', grossTotal: '$354.1M', weeks: 8, change: '-15%', status: 'down', image: 'https://images.unsplash.com/photo-1535498730771-e735b998cd64?q=80&w=300', releaseDate: '2024.07.03' },
  { rank: 7, title: 'Blink Twice', farsiTitle: 'دوبار پلک بزن', grossWeekend: '$7.3M', grossTotal: '$15.2M', weeks: 1, change: 'جدید', status: 'new', image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=300', releaseDate: '2024.08.23' },
  { rank: 8, title: 'Coraline (2024 Re-release)', farsiTitle: 'کورالین', grossWeekend: '$5.0M', grossTotal: '$32.4M', weeks: 2, change: '+18%', status: 'up', image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=300', releaseDate: '2024.08.15' },
  { rank: 9, title: 'Borderlands', farsiTitle: 'بوردرلندز', grossWeekend: '$2.1M', grossTotal: '$15.4M', weeks: 3, change: '-45%', status: 'down', image: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=300', releaseDate: '2024.08.09' },
  { rank: 10, title: 'Longlegs', farsiTitle: 'لانگ‌لگز', grossWeekend: '$1.8M', grossTotal: '$74.2M', weeks: 7, change: '-35%', status: 'down', image: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?q=80&w=300', releaseDate: '2024.07.12' }
];

const renderChange = (change: string) => {
  if (change === 'جدید') return change;
  const match = change.match(/^([+-])(\d+)(%)$/);
  if (match) {
    const [, sign, num, percent] = match;
    return (
      <span dir="ltr" className="inline-flex items-center font-sans font-black">
        <span>{sign}</span>
        <span>{num}</span>
        <span>{percent}</span>
      </span>
    );
  }
  return change;
};

export function BoxOfficePage({
  onClose,
  isDarkMode,
  onMovieClick
}: {
  onClose: () => void,
  isDarkMode: boolean,
  onMovieClick?: (title: string) => void
}) {
  return (
    <motion.div
      id="box-office-page"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-black text-white w-full max-w-md mx-auto"
      dir="rtl"
    >
      {/* Header */}
      <div id="bo-header" className="sticky top-0 z-20 flex items-center justify-between p-4 border-b bg-black border-white/20 backdrop-blur-md h-14">
        {/* Right back arrow button */}
        <button 
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white transition-all active:scale-90"
        >
          <ArrowRight className="w-5 h-5" />
        </button>

        {/* Center Title & Green Logo */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
          <span className="font-extrabold text-sm text-white">باکس آفیس</span>
        </div>

        {/* Left spacing for centering title */}
        <div className="w-8 h-8 pointer-events-none" />
      </div>

      <div className="p-4 max-w-md mx-auto">
        {/* List */}
        <div id="bo-list" className="flex flex-col gap-3 pb-24">
          {BOX_OFFICE_MOVIES.map((movie) => {
            return (
              <div
                id={`bo-card-${movie.rank}`}
                key={movie.rank}
                onClick={() => onMovieClick?.(movie.title)}
                className="p-3.5 sm:p-4 rounded-xl border transition-all flex items-center gap-3 cursor-pointer hover:scale-[1.01] active:scale-99 bg-white/10 border-white/5 text-white"
              >
                {/* Movie Image & Rank Cutout Frame */}
                <div className="relative shrink-0 w-[84px] h-[118px]">
                  {/* Poster Image Container with a radial-gradient mask to cut out the top-right corner */}
                  <div 
                    className="w-full h-full rounded-lg overflow-hidden shadow-md border border-white/5"
                    style={{
                      WebkitMaskImage: 'radial-gradient(circle at 100% 0%, transparent 18px, black 19px)',
                      maskImage: 'radial-gradient(circle at 100% 0%, transparent 18px, black 19px)'
                    }}
                  >
                    <img
                      src={movie.image}
                      alt={movie.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  {/* Rank Number positioned in the cutout corner */}
                  <div className="absolute top-0 right-0 w-[18px] h-[18px] flex items-center justify-center text-white font-sans font-black text-[11px] z-10">
                    <span className="relative leading-none">{movie.rank}</span>
                  </div>
                </div>

                {/* Info block */}
                <div className="flex-grow min-w-0 flex flex-col justify-start pt-1 h-[118px]">
                  <div>
                    <h4 className="text-sm sm:text-base font-black text-white leading-none line-clamp-1">{movie.farsiTitle}</h4>
                  </div>

                  <div className="flex flex-col gap-2.5 mt-1.5 opacity-90">
                    <div className="flex items-center gap-1 text-[12px] sm:text-xs font-bold">
                      <span className="text-zinc-400">فروش آخر هفته:</span>
                      <span className="font-sans font-black text-emerald-400 text-xs sm:text-sm">{movie.grossWeekend}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[12px] sm:text-xs font-bold">
                      <span className="text-zinc-400">کل فروش:</span>
                      <span className="font-sans font-black text-cyan-400 text-xs sm:text-sm">{movie.grossTotal}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[12px] sm:text-xs font-bold">
                      <span className="text-zinc-400">تاریخ انتشار:</span>
                      <span className="font-sans font-black text-orange-400 text-xs sm:text-sm">{movie.releaseDate}</span>
                    </div>
                  </div>
                </div>

                {/* Weeks Badge */}
                <div className="p-3 rounded-xl border border-yellow-400 bg-white/5 flex flex-col items-center justify-center shrink-0 min-w-[62px] self-center">
                  <span className="text-base sm:text-lg font-black font-sans text-white">{movie.weeks}</span>
                  <span className="text-[11px] sm:text-xs font-bold text-zinc-400 mt-0.5">هفته</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

export default BoxOfficePage;
