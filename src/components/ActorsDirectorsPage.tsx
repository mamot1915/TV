import React, { useState, useEffect } from 'react';
import { Search, ChevronDown, ChevronRight, ChevronLeft, Users, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
// @ts-ignore
import actorsCollageImg from '../assets/images/imdb_top_250_poster_final_1781003436430.png';

const OscarIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    {/* Base of the statue */}
    <path d="M7 21H17V22H7V21Z" fill="#ffb800" />
    <path d="M8 19H16V20H8V19Z" fill="#ffa000" />
    <path d="M9 16C9 16 9 18 10 18H14C15 18 15 16 15 16H9Z" fill="#ffb800" />
    {/* Pedestal connect */}
    <path d="M11 15H13V16H11V15Z" fill="#ffa000" />
    {/* Body / Torso & legs */}
    <path d="M10 8C10 7 11 6.5 12 6.5C13 6.5 14 7 14 8C14 11 13 14 12.5 15H11.5C11 14 10 11 10 8Z" fill="#ffd700" />
    {/* Crossed arms */}
    <path d="M11 7.5H13V8.5H11V7.5Z" fill="#ffa000" />
    <path d="M10.5 7.5C10.5 7.5 11 9 12 9C13 9 13.5 7.5 13.5 7.5" stroke="#ffd700" strokeWidth="0.8" strokeLinecap="round" />
    {/* Sword details (held in front) */}
    <line x1="12" y1="7.2" x2="12" y2="12.5" stroke="#ffa000" strokeWidth="0.8" strokeLinecap="round" />
    <line x1="11.2" y1="7.5" x2="12.8" y2="7.5" stroke="#ffa000" strokeWidth="0.8" strokeLinecap="round" />
    {/* Head */}
    <circle cx="12" cy="5" r="1.5" fill="#ffd700" />
  </svg>
);

const FAMOUS_SEEDS = [
  { id: 101, name: 'Cillian Murphy (کیلین مورفی)', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300', roles: ['بازیگر'], gender: 'male', searchCount: 195000 },
  { id: 102, name: 'Keanu Reeves (کیانو ریوز)', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300', roles: ['بازیگر'], gender: 'male', searchCount: 182000 },
  { id: 103, name: 'Leonardo DiCaprio (لئوناردو دی‌کاپریو)', image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=300', roles: ['بازیگر'], gender: 'male', searchCount: 220000 },
  { id: 104, name: 'Tom Hardy (تام هاردی)', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300', roles: ['بازیگر'], gender: 'male', searchCount: 145000 },
  { id: 105, name: 'Scarlett Johansson (اسکارلت جوهانسون)', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300', roles: ['بازیگر'], gender: 'female', searchCount: 175000 },
  { id: 106, name: 'Al Pacino (آل پاچینو)', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300', roles: ['بازیگر'], gender: 'male', searchCount: 162000 },
  { id: 107, name: 'Christopher Nolan (کریستوفر نولان)', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300', roles: ['کارگردان'], gender: 'male', searchCount: 210000 },
  { id: 108, name: 'Quentin Tarantino (کوئنتین تارانتینو)', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300', roles: ['بازیگر', 'کارگردان'], gender: 'male', searchCount: 188000 },
  { id: 109, name: 'Martin Scorsese (مارتین اسکورسیزی)', image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=300', roles: ['کارگردان'], gender: 'male', searchCount: 153000 },
  { id: 110, name: 'Brad Pitt (برد پیت)', image: 'https://images.unsplash.com/photo-1504257404768-a4290f9689b0?q=80&w=300', roles: ['بازیگر'], gender: 'male', searchCount: 169000 },
  { id: 111, name: 'Johnny Depp (جانی دپ)', image: 'https://images.unsplash.com/photo-1489980508314-941910ded1f4?q=80&w=300', roles: ['بازیگر'], gender: 'male', searchCount: 177000 },
  { id: 112, name: 'Clint Eastwood (کلینت ایستوود)', image: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?q=80&w=300', roles: ['بازیگر', 'کارگردان'], gender: 'male', searchCount: 135000 },
  { id: 113, name: 'Marilyn Monroe (مریلین مونرو)', image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=300', roles: ['بازیگر'], gender: 'female', searchCount: 110000 },
  { id: 114, name: 'Margot Robbie (مارگو رابی)', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300', roles: ['بازیگر'], gender: 'female', searchCount: 189000 },
  { id: 115, name: 'Natalie Portman (ناتالی پورتمن)', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=300', roles: ['بازیگر'], gender: 'female', searchCount: 142000 }
];

const generatePeopleData = () => {
  const list = [...FAMOUS_SEEDS];
  const maleFirstEn = ['Robert', 'Tom', 'Christian', 'Heath', 'Joaquin', 'Hugh', 'Matt', 'Will', 'Denzel', 'Gary', 'Morgan', 'Samuel', 'Daniel', 'Liam', 'Ryan', 'Jason', 'Russell', 'Harrison', 'Mark', 'Edward'];
  const maleFirstFa = ['رابرت', 'تام', 'کریستین', 'هیث', 'واکین', 'هیو', 'مت', 'ویل', 'دنزل', 'گری', 'مورگان', 'ساموئل', 'دنیل', 'لیام', 'رایان', 'جیسون', 'راسل', 'هریسون', 'مارک', 'ادوارد'];
  
  const femaleFirstEn = ['Angelina', 'Emma', 'Jennifer', 'Anne', 'Emily', 'Jessica', 'Gal', 'Cate', 'Keira', 'Sandra', 'Charlize', 'Meryl', 'Penelope', 'Kate', 'Natalie', 'Scarlett', 'Margot', 'Amy', 'Jessica', 'Zoe'];
  const femaleFirstFa = ['آنجلینا', 'اما', 'جنیفر', 'آن', 'امیلی', 'جسیکا', 'گال', 'کیت', 'کیرا', 'ساندرا', 'شارلیز', 'مریل', 'پنلوپه', 'کیت', 'ناتالی', 'اسکارلت', 'مارگو', 'امی', 'جسیکا', 'زویی'];
  
  const lastEn = ['Hanks', 'Bale', 'Ledger', 'Phoenix', 'Jackman', 'Damon', 'Smith', 'Washington', 'Oldman', 'Freeman', 'Jackson', 'Craig', 'Neeson', 'Gosling', 'Statham', 'Jolie', 'Watson', 'Lawrence', 'Hathaway', 'Blunt', 'Chastain', 'Gadot', 'Blanchett', 'Knightley', 'Bullock', 'Theron', 'Streep', 'Cruz', 'Winslet', 'Crowe', 'Ford', 'Wahlberg', 'Ruffalo', 'Norton'];
  const lastFa = ['هنکس', 'بیل', 'لجر', 'فینیکس', 'جکمن', 'دیمون', 'اسمیت', 'واشنگتن', 'اولدمن', 'فریمن', 'جکسون', 'کریگ', 'نیسون', 'گاسلینگ', 'استاتهام', 'جولی', 'واتسون', 'لورنس', 'هتوی', 'بلانت', 'چستین', 'گادوت', 'بلانشت', 'نایتلی', 'بولاک', 'ترون', 'استریپ', 'کروز', 'وینسلت', 'کرو', 'فورد', 'والبرگ', 'رافلو', 'نورتون'];

  const images = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300',
    'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=300',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300',
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300',
    'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=300',
    'https://images.unsplash.com/photo-1504257404768-a4290f9689b0?q=80&w=300',
    'https://images.unsplash.com/photo-1489980508314-941910ded1f4?q=80&w=300',
    'https://images.unsplash.com/photo-1552058544-f2b08422138a?q=80&w=300',
    'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=300',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=300'
  ];

  let id = 1000;
  while (list.length < 300) {
    const isMale = Math.random() > 0.35;
    const isActor = Math.random() > 0.2;
    const roles = isActor ? (Math.random() > 0.9 ? ['بازیگر', 'کارگردان'] : ['بازیگر']) : ['کارگردان'];
    
    let enName = '';
    let faName = '';
    
    if (isMale) {
      const idx1 = Math.floor(Math.random() * maleFirstEn.length);
      const idx2 = Math.floor(Math.random() * lastEn.length);
      enName = `${maleFirstEn[idx1]} ${lastEn[idx2]}`;
      faName = `${maleFirstFa[idx1]} ${lastFa[idx2]}`;
    } else {
      const idx1 = Math.floor(Math.random() * femaleFirstEn.length);
      const idx2 = Math.floor(Math.random() * lastEn.length);
      enName = `${femaleFirstEn[idx1]} ${lastEn[idx2]}`;
      faName = `${femaleFirstFa[idx1]} ${lastFa[idx2]}`;
    }

    const fullName = `${enName} (${faName})`;
    if (!list.some(item => item.name === fullName)) {
      list.push({
        id: id++,
        name: fullName,
        image: images[Math.floor(Math.random() * images.length)],
        roles,
        gender: isMale ? 'male' : 'female',
        searchCount: Math.floor(Math.random() * 95000) + 5000
      });
    }
  }
  
  return list.sort((a, b) => b.searchCount - a.searchCount);
};

const PEOPLE_DATA = generatePeopleData();

export function ActorsDirectorsPage({
  onClose,
  isDarkMode,
  onPersonSelect
}: {
  onClose: () => void,
  isDarkMode: boolean,
  onPersonSelect: (person: any) => void
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'actor' | 'director'>('all');
  const [activeGender, setActiveGender] = useState<'all' | 'male' | 'female'>('all');
  const [isRoleOpen, setIsRoleOpen] = useState(false);
  const [isGenderOpen, setIsGenderOpen] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 45;

  // Reset page when any filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, activeFilter, activeGender]);

  // Close dropdowns on click outside or scroll
  useEffect(() => {
    if (!isGenderOpen && !isRoleOpen) return;

    const closeDropdowns = () => {
      setIsGenderOpen(false);
      setIsRoleOpen(false);
    };

    const handleOutsideClickAndScroll = (e: Event) => {
      if (e.type === 'scroll' || e.type === 'touchmove' || e.type === 'wheel') {
        closeDropdowns();
        return;
      }

      const target = e.target as HTMLElement;
      if (!target) return;

      const genderBtn = document.getElementById('gender-dropdown-btn');
      const genderMenu = document.getElementById('gender-dropdown-menu');
      const roleBtn = document.getElementById('role-dropdown-btn');
      const roleMenu = document.getElementById('role-dropdown-menu');

      const clickedGender = (genderBtn?.contains(target)) || (genderMenu?.contains(target));
      const clickedRole = (roleBtn?.contains(target)) || (roleMenu?.contains(target));

      if (!clickedGender && isGenderOpen) {
        setIsGenderOpen(false);
      }
      if (!clickedRole && isRoleOpen) {
        setIsRoleOpen(false);
      }
    };

    window.addEventListener('click', handleOutsideClickAndScroll, { capture: true });
    window.addEventListener('pointerdown', handleOutsideClickAndScroll, { capture: true });
    window.addEventListener('touchstart', handleOutsideClickAndScroll, { capture: true });
    window.addEventListener('scroll', handleOutsideClickAndScroll, { passive: true, capture: true });
    window.addEventListener('touchmove', handleOutsideClickAndScroll, { passive: true, capture: true });
    window.addEventListener('wheel', handleOutsideClickAndScroll, { passive: true, capture: true });

    const pageEl = document.getElementById('actors-directors-page');
    if (pageEl) {
      pageEl.addEventListener('scroll', handleOutsideClickAndScroll, { passive: true });
      pageEl.addEventListener('touchmove', handleOutsideClickAndScroll, { passive: true });
    }

    return () => {
      window.removeEventListener('click', handleOutsideClickAndScroll, { capture: true });
      window.removeEventListener('pointerdown', handleOutsideClickAndScroll, { capture: true });
      window.removeEventListener('touchstart', handleOutsideClickAndScroll, { capture: true });
      window.removeEventListener('scroll', handleOutsideClickAndScroll, { capture: true });
      window.removeEventListener('touchmove', handleOutsideClickAndScroll, { capture: true });
      window.removeEventListener('wheel', handleOutsideClickAndScroll, { capture: true });
      if (pageEl) {
        pageEl.removeEventListener('scroll', handleOutsideClickAndScroll);
        pageEl.removeEventListener('touchmove', handleOutsideClickAndScroll);
      }
    };
  }, [isGenderOpen, isRoleOpen]);

  // Scroll to top when page changes
  useEffect(() => {
    const el = document.getElementById('actors-directors-page');
    if (el) {
      el.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentPage]);

  const parseName = (fullName: string) => {
    const match = fullName.match(/^([^(]+)\s*(?:\(([^)]+)\))?$/);
    if (match) {
      return {
        en: match[1].trim(),
        fa: match[2] ? match[2].trim() : ''
      };
    }
    return { en: fullName, fa: '' };
  };

  const filteredPeople = PEOPLE_DATA.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = 
      activeFilter === 'all' || 
      (activeFilter === 'actor' && p.roles.includes('بازیگر')) ||
      (activeFilter === 'director' && p.roles.includes('کارگردان'));
    const matchesGender = 
      activeGender === 'all' || 
      (activeGender === 'male' && p.gender === 'male') ||
      (activeGender === 'female' && p.gender === 'female');
    return matchesSearch && matchesFilter && matchesGender;
  });

  // Calculate paginated slice
  const totalItems = filteredPeople.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const paginatedPeople = filteredPeople.slice(startIndex, endIndex);

  return (
    <motion.div
      id="actors-directors-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className={`fixed inset-0 z-50 overflow-y-auto ${isDarkMode ? 'bg-[#0b0c10]' : 'bg-[#f4f6fa]'}`}
      dir="rtl"
    >
      {/* Header */}
      <div className={`sticky top-0 z-50 flex items-center justify-between px-4 py-3 border-b backdrop-blur-md h-14 relative ${
        isDarkMode 
          ? 'bg-[#0b0c10]/95 border-white/20' 
          : 'bg-[#f4f6fa]/95 border-black/10'
      }`}>
        {/* Right back arrow button */}
        <button 
          onClick={onClose}
          className={`w-8 h-8 flex items-center justify-center rounded-full transition-all active:scale-90 ${
            isDarkMode 
              ? 'bg-white/5 hover:bg-white/10 text-white' 
              : 'bg-black/5 hover:bg-black/10 text-zinc-800'
          }`}
        >
          <ArrowRight className="w-5 h-5" />
        </button>

        {/* Center Title & Icon */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
          <span className={`font-black text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            هنرمندان
          </span>
        </div>

        {/* Left spacing for centering title */}
        <div className="w-8 h-8 pointer-events-none" />
      </div>

      <div className="px-4 pt-4 pb-24 max-w-md mx-auto">
        
        {/* Permanent yellow frame around search box even without focus */}
        <div id="ad-search-container" className={`relative mb-5 rounded-xl overflow-hidden border border-[#ffb800] ${
          isDarkMode ? 'bg-[#151926]/40' : 'bg-white/40'
        } backdrop-blur-md`}>
          <input
            id="ad-search-input"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="جستجوی هنرمند مورد نظر..."
            autoComplete="off"
            className={`w-full text-xs font-bold px-4 py-4 pr-11 bg-transparent border-none outline-none relative z-10 ${
              isDarkMode ? 'text-white placeholder:text-slate-400' : 'text-slate-900 placeholder:text-slate-500'
            }`}
          />
          <Search className="absolute top-4.5 right-4 w-4 h-4 text-slate-400 pointer-events-none z-20" />
        </div>

        {/* Custom Double Dropdown Filters (Right: Gender, Left: Role) */}
        <div id="ad-filter-container" className="flex gap-2.5 mb-6 justify-center">
          
          {/* Gender Filter Dropdown - Positioned Right */}
          <div className="relative flex-1">
            <span className={`absolute -top-2 left-1/2 -translate-x-1/2 px-1.5 text-[9px] font-black pointer-events-none z-20 text-[#ffb800] ${isDarkMode ? 'bg-[#0b0c10]' : 'bg-[#f4f6fa]'}`}>
              جنسیت
            </span>
            <button
              id="gender-dropdown-btn"
              onClick={() => {
                setIsGenderOpen(!isGenderOpen);
                setIsRoleOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-black transition-all border border-[#ffb800] ${
                isDarkMode ? 'bg-[#151926]/40' : 'bg-white/40'
              } backdrop-blur-md`}
            >
              <span className={`truncate ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{activeGender === 'all' ? 'همه' : activeGender === 'male' ? 'مرد' : 'زن'}</span>
              <ChevronDown className="w-3.5 h-3.5 mr-2 opacity-70 shrink-0 text-[#ffb800]" />
            </button>
            <AnimatePresence>
              {isGenderOpen && (
                <motion.div
                  id="gender-dropdown-menu"
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className={`absolute top-full right-0 left-0 mt-1.5 rounded-xl border p-1 shadow-xl z-40 overflow-hidden ${
                    isDarkMode ? 'bg-[#151926] border-white/10 text-white' : 'bg-white border-slate-200 text-slate-800'
                  }`}
                >
                  {[
                    { key: 'all', label: 'همه' },
                    { key: 'male', label: 'مرد' },
                    { key: 'female', label: 'زن' }
                  ].map((g) => (
                    <button
                      key={g.key}
                      onClick={() => {
                        setActiveGender(g.key as any);
                        setIsGenderOpen(false);
                      }}
                      className={`w-full text-right px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                        activeGender === g.key
                          ? (isDarkMode ? 'text-white font-black bg-white/10' : 'text-gray-900 font-black bg-gray-100')
                          : (isDarkMode ? 'hover:bg-white/5 text-slate-400' : 'hover:bg-slate-100 text-slate-600')
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Role Filter Dropdown - Positioned Left */}
          <div className="relative flex-1">
            <span className={`absolute -top-2 left-1/2 -translate-x-1/2 px-1.5 text-[9px] font-black pointer-events-none z-20 text-[#ffb800] ${isDarkMode ? 'bg-[#0b0c10]' : 'bg-[#f4f6fa]'}`}>
              حرفه
            </span>
            <button
              id="role-dropdown-btn"
              onClick={() => {
                setIsRoleOpen(!isRoleOpen);
                setIsGenderOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-black transition-all border border-[#ffb800] ${
                isDarkMode ? 'bg-[#151926]/40' : 'bg-white/40'
              } backdrop-blur-md`}
            >
              <span className={`truncate ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{activeFilter === 'all' ? 'همه' : activeFilter === 'actor' ? 'بازیگر' : 'کارگردان'}</span>
              <ChevronDown className="w-3.5 h-3.5 mr-2 opacity-70 shrink-0 text-[#ffb800]" />
            </button>
            <AnimatePresence>
              {isRoleOpen && (
                <motion.div
                  id="role-dropdown-menu"
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className={`absolute top-full right-0 left-0 mt-1.5 rounded-xl border p-1 shadow-xl z-40 overflow-hidden ${
                    isDarkMode ? 'bg-[#151926] border-white/10 text-white' : 'bg-white border-slate-200 text-slate-800'
                  }`}
                >
                  {[
                    { key: 'all', label: 'همه' },
                    { key: 'actor', label: 'بازیگر' },
                    { key: 'director', label: 'کارگردان' }
                  ].map((rf) => (
                    <button
                      key={rf.key}
                      onClick={() => {
                        setActiveFilter(rf.key as any);
                        setIsRoleOpen(false);
                      }}
                      className={`w-full text-right px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                        activeFilter === rf.key
                          ? (isDarkMode ? 'text-white font-black bg-white/10' : 'text-gray-900 font-black bg-gray-100')
                          : (isDarkMode ? 'hover:bg-white/5 text-slate-400' : 'hover:bg-slate-100 text-slate-600')
                      }`}
                    >
                      {rf.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* 3 Columns Grid Representation with dynamic paginated items */}
        {paginatedPeople.length > 0 ? (
          <>
            <div id="ad-results-grid" className="grid grid-cols-3 gap-2.5">
              {paginatedPeople.map((person) => {
                const { en, fa } = parseName(person.name);

                return (
                  <div
                    id={`person-card-${person.id}`}
                    key={person.id}
                    className={`group relative flex flex-col items-center p-2 rounded-xl transition-all duration-300 border ${
                      isDarkMode 
                        ? 'bg-white/5 border-white/5 hover:bg-white/10 text-white shadow-md' 
                        : 'bg-gray-50/55 border-slate-200/50 hover:bg-gray-100 shadow-sm hover:shadow-md'
                    }`}
                  >
                    {/* Clean circular photo */}
                    <div className="relative w-14 h-14 mb-2 shrink-0">
                      <img
                        src={person.image}
                        alt={person.name}
                        className="w-full h-full rounded-full object-cover shadow-sm transition-transform duration-300 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Person Text Details centered */}
                    <div className="text-center w-full flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className={`text-[11px] font-black leading-tight line-clamp-1 mb-0.5 ${
                          isDarkMode ? 'text-slate-100' : 'text-slate-800'
                        }`}>
                          {fa || en}
                        </h4>
                        {fa && (
                          <p className="text-[9px] font-medium text-slate-500 line-clamp-1 mb-2">
                            {en}
                          </p>
                        )}
                      </div>

                      {/* Biography Button */}
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onPersonSelect(person);
                        }}
                        className="mt-2.5 w-full py-1.5 text-[10px] font-black text-center rounded-lg bg-[#ffb800] text-black shadow-sm shadow-[#ffb800]/10 hover:bg-yellow-500 transition-all duration-200 active:scale-95 cursor-pointer z-10"
                      >
                        بیوگرافی
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination Controls inside the layout */}
            {totalPages > 1 && (
              <div id="ad-pagination" className="mt-8 flex flex-col items-center gap-3">
                <div className="flex items-center gap-2" dir="rtl">
                  <button
                    id="pagination-prev-btn"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-black transition-all flex items-center gap-1 ${
                      currentPage === 1
                        ? 'opacity-30 cursor-not-allowed border-gray-500 text-gray-500'
                        : 'border-[#ffb800] text-[#ffb800] hover:bg-[#ffb800] hover:text-black active:scale-95'
                    }`}
                  >
                    <ChevronRight className="w-4 h-4" />
                    قبلی
                  </button>

                  <span className={`text-[11px] font-black px-3.5 py-1.5 rounded-xl border border-white/10 ${isDarkMode ? 'bg-white/5 text-slate-300' : 'bg-white text-slate-700'}`}>
                    صفحه {currentPage} از {totalPages}
                  </span>

                  <button
                    id="pagination-next-btn"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-black transition-all flex items-center gap-1 ${
                      currentPage === totalPages
                        ? 'opacity-30 cursor-not-allowed border-gray-500 text-gray-500'
                        : 'border-[#ffb800] text-[#ffb800] hover:bg-[#ffb800] hover:text-black active:scale-95'
                    }`}
                  >
                    بعدی
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>

                {/* Individual direct page numbers */}
                <div className="flex flex-wrap justify-center gap-1 mt-1 max-w-[340px]">
                  {(() => {
                    const getPageNumbers = () => {
                      if (totalPages <= 9) {
                        return Array.from({ length: totalPages }, (_, i) => i + 1);
                      }
                      
                      if (currentPage < 7) {
                        return [1, 2, 3, 4, 5, 6, 7, '...', totalPages];
                      }
                      
                      if (currentPage >= totalPages - 6) {
                        return [1, '...', totalPages - 6, totalPages - 5, totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
                      }
                      
                      return [
                        1,
                        '...',
                        currentPage,
                        currentPage + 1,
                        currentPage + 2,
                        currentPage + 3,
                        currentPage + 4,
                        currentPage + 5,
                        '...',
                        totalPages
                      ];
                    };

                    return getPageNumbers().map((pg, idx) => {
                      if (pg === '...') {
                        return (
                          <span
                            key={`ellipsis-${idx}`}
                            className={`w-7 h-7 flex items-center justify-center text-[10px] font-black select-none ${
                              isDarkMode ? 'text-slate-500' : 'text-slate-400'
                            }`}
                          >
                            ...
                          </span>
                        );
                      }

                      const isActive = pg === currentPage;
                      return (
                        <button
                          key={`page-${pg}`}
                          onClick={() => setCurrentPage(pg as number)}
                          className={`w-7 h-7 rounded-lg text-[10px] font-black transition-all ${
                            isActive
                              ? 'bg-[#ffb800] text-black font-extrabold shadow-md shadow-[#ffb800]/20'
                              : `border border-white/5 ${isDarkMode ? 'bg-white/5 text-slate-400 hover:text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`
                          }`}
                        >
                          {pg}
                        </button>
                      );
                    });
                  })()}
                </div>
              </div>
            )}
          </>
        ) : (
          <div id="ad-empty-state" className="text-center py-16">
            <span className="text-4xl block">🔍</span>
            <p className="text-sm opacity-60 mt-4 font-black">هنرمندی با این مشخصات پیدا نشد!</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default ActorsDirectorsPage;
