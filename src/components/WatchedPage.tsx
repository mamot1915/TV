import React from 'react';
import { History } from 'lucide-react';
import { MediaItem } from '../types';

export function WatchedPage({ 
  isDarkMode, 
  watched, 
  onItemClick 
}: { 
  isDarkMode: boolean, 
  watched: MediaItem[], 
  onItemClick: (item: any) => void 
}) {
  return (
    <div className={`min-h-screen pb-24 pt-6 px-4 ${isDarkMode ? 'bg-black text-white' : 'bg-[#f0f2f5] text-gray-900'}`} dir="rtl">
      {watched.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[50vh] text-center opacity-50">
          <History className="w-16 h-16 mb-4" />
          <p className="text-lg font-medium">تاریخچه تماشای شما خالی است</p>
          <p className="text-sm mt-2">فیلم ها و سریال هایی که تماشا کرده اید اینجا نمایش داده می شوند</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-3">
          {watched.map((item, index) => (
            <div 
              key={item.id ? `watched-${item.id}-${index}` : `watched-idx-${index}`} 
              className="cursor-pointer group animate-in fade-in zoom-in-95 duration-150"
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
      )}
    </div>
  );
}
export default WatchedPage;
