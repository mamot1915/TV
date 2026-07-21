import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ThumbsUp, ThumbsDown, MessageCircle, Clock, Calendar, Flag, CornerDownLeft, Send, CheckCircle2, UserPlus, ChevronDown, ChevronUp, User } from 'lucide-react';
import { Article } from '../types';
import { articlesData as mockArticlesData } from '../mockData';
import { UserMedal } from './UserMedal';
import { getUserMedalTier } from '../utils/medal';

const STICKERS = [
  { id: 'st_popcorn', emoji: '🍿', name: 'پاپ‌کورن', price: 20, url: 'https://cdn-icons-png.flaticon.com/512/3418/3418886.png' },
  { id: 'st_clapper', emoji: '🎬', name: 'کلاکت سینما', price: 30, url: 'https://cdn-icons-png.flaticon.com/512/4221/4221419.png' },
  { id: 'st_ticket', emoji: '🎟️', name: 'بلیط سه بعدی', price: 40, url: 'https://cdn-icons-png.flaticon.com/512/11551/11551322.png' },
  { id: 'st_oscar', emoji: '🏆', name: 'مجسمه اسکار', price: 60, url: 'https://cdn-icons-png.flaticon.com/512/3112/3112946.png' },
  { id: 'st_glasses', emoji: '🕶️', name: 'عینک سه بعدی', price: 25, url: 'https://cdn-icons-png.flaticon.com/512/3163/3163478.png' },
  { id: 'st_fire', emoji: '🔥', name: 'آتشین داغ', price: 15, url: 'https://cdn-icons-png.flaticon.com/512/7872/7872179.png' }
];

export interface Reply {
  id: string;
  author: string;
  text: string;
  date: string;
  replyTo: string;
  likes: number;
  dislikes: number;
  liked?: boolean;
  disliked?: boolean;
  reported?: boolean;
  timestamp?: number;
  isSpoiler?: boolean;
}

export interface CommentItem {
  id: string;
  author: string;
  text: string;
  date: string;
  likes: number;
  dislikes: number;
  liked?: boolean;
  disliked?: boolean;
  reported?: boolean;
  replies: Reply[];
  timestamp?: number;
  isSpoiler?: boolean;
}

const toPersianNumber = (num: number | string): string => {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return num.toString().replace(/\d/g, (x) => persianDigits[parseInt(x)]);
};

const renderCommentText = (text: string) => {
  const stickerRegex = /\[sticker:(st_[a-z0-9_]+)\]/g;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = stickerRegex.exec(text)) !== null) {
    const matchIndex = match.index;
    if (matchIndex > lastIndex) {
      parts.push(text.substring(lastIndex, matchIndex));
    }
    
    const stickerId = match[1];
    const sticker = STICKERS.find(s => s.id === stickerId);
    if (sticker) {
      parts.push(
        <span key={matchIndex} className="inline-block mx-1.5 align-middle">
          <img 
            src={sticker.url} 
            alt={sticker.name} 
            className="w-10 h-10 object-contain inline-block" 
            referrerPolicy="no-referrer"
          />
        </span>
      );
    } else {
      parts.push(match[0]);
    }
    lastIndex = stickerRegex.lastIndex;
  }
  
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }
  
  return parts.length > 0 ? parts : text;
};

const toEnglishNumber = (str: string): string => {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return str.replace(/[۰-۹]/g, (w) => {
    const idx = persianDigits.indexOf(w);
    return idx !== -1 ? idx.toString() : w;
  });
};

const formatRelativeTime = (timeVal: string | number | undefined, fallbackDate?: string): string => {
  if (!timeVal) {
    if (!fallbackDate) return 'لحظاتی پیش';
    timeVal = fallbackDate;
  }
  let timestamp = 0;
  if (typeof timeVal === 'number') {
    timestamp = timeVal;
  } else {
    if (!isNaN(Number(timeVal))) {
      timestamp = Number(timeVal);
    } else if (timeVal === 'c1') {
      timestamp = Date.now() - 2 * 60 * 60 * 1000;
    } else if (timeVal === 'c2') {
      timestamp = Date.now() - 3 * 60 * 60 * 1000 - 15 * 60 * 1000; // slightly over 3 hours
    } else if (timeVal === 'r1_1') {
      timestamp = Date.now() - 1 * 60 * 60 * 1000;
    } else if (timeVal === 'r1_2') {
      timestamp = Date.now() - 45 * 60 * 1000;
    } else if (timeVal.startsWith('c_') || timeVal.startsWith('r_')) {
      const parts = timeVal.split('_');
      if (parts[1] && !isNaN(Number(parts[1]))) {
        timestamp = Number(parts[1]);
      }
    }
  }

  // If timestamp could not be determined directly, parse string representations
  if (!timestamp && typeof timeVal === 'string') {
    const cleanStr = timeVal.trim();
    if (cleanStr === 'امروز' || cleanStr === 'لحظاتی پیش') {
      // 2 hours ago
      timestamp = Date.now() - 2 * 60 * 60 * 1000;
    } else if (cleanStr === 'دیروز') {
      // 1 day ago
      timestamp = Date.now() - 24 * 60 * 60 * 1000;
    } else {
      const engStr = toEnglishNumber(cleanStr);
      const match = engStr.match(/(\d+)/);
      if (match) {
        const num = parseInt(match[1], 10);
        if (cleanStr.includes('ساعت')) {
          timestamp = Date.now() - num * 60 * 60 * 1000;
        } else if (cleanStr.includes('روز') || cleanStr.includes('قبل')) {
          timestamp = Date.now() - num * 24 * 60 * 60 * 1000;
        } else if (cleanStr.includes('هفته')) {
          timestamp = Date.now() - num * 7 * 24 * 60 * 60 * 1000;
        } else if (cleanStr.includes('ماه')) {
          timestamp = Date.now() - num * 30 * 24 * 60 * 60 * 1000;
        } else if (cleanStr.includes('سال')) {
          timestamp = Date.now() - num * 365 * 24 * 60 * 60 * 1000;
        }
      }
    }
  }

  if (!timestamp) return fallbackDate || 'لحظاتی پیش';

  const diffMs = Date.now() - timestamp;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  const diffMonth = Math.floor(diffDay / 30);
  const diffYear = Math.floor(diffMonth / 12);

  if (diffHour < 1) {
    return 'لحظاتی پیش';
  }
  if (diffHour <= 24) {
    return `${toPersianNumber(diffHour)} ساعت پیش`;
  }
  if (diffDay < 30) {
    return `${toPersianNumber(diffDay)} روز پیش`;
  }
  if (diffMonth < 12) {
    return `${toPersianNumber(diffMonth)} ماه پیش`;
  }
  return `${toPersianNumber(diffYear)} سال پیش`;
};

const AVATARS = [
  { id: 'lion', emoji: '🦁', color: 'from-orange-400 to-yellow-500 text-white' },
  { id: 'eagle', emoji: '🦅', color: 'from-amber-400 to-amber-600 text-white' },
  { id: 'ninja', emoji: '🥷', color: 'from-slate-700 to-slate-900 text-white' },
  { id: 'wolf', emoji: '🐺', color: 'from-indigo-600 to-blue-900 text-white' },
  { id: 'dragon', emoji: '🐲', color: 'from-red-600 to-rose-700 text-white' },
  { id: 'astronaut', emoji: '🧑‍🚀', color: 'from-cyan-500 to-blue-600 text-white' }
];

const getLoggedUserAvatar = () => {
  const avatarId = localStorage.getItem('user_selected_avatar') || 'lion';
  return AVATARS.find(a => a.id === avatarId) || AVATARS[0];
};

const getAvatarUrl = (name: string): string => {
  if (name.includes('زهرا') || name.includes('نرگس') || name.includes('سارا') || name.includes('موسوی') || name.includes('محمدی')) {
    return 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80';
  }
  if (name.includes('امیر') || name.includes('رضا') || name.includes('احمد') || name.includes('علی') || name.includes('عباسی') || name.includes('علیزاده') || name.includes('کریمی') || name.includes('مهدی')) {
    return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80';
  }
  return 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80';
};

const getMedalRingClasses = (tier: string, isDarkMode: boolean): string => {
  if (tier === 'gold') {
    return `ring-4 ring-[#ffb800] ring-offset-2 ${isDarkMode ? 'ring-offset-[#1c1c1e]' : 'ring-offset-white'} border border-[#ffb800]`;
  }
  if (tier === 'silver') {
    return `ring-4 ring-slate-300 ring-offset-2 ${isDarkMode ? 'ring-offset-[#1c1c1e]' : 'ring-offset-white'} border border-slate-300`;
  }
  if (tier === 'bronze') {
    return `ring-4 ring-[#b45309] ring-offset-2 ${isDarkMode ? 'ring-offset-[#1c1c1e]' : 'ring-offset-white'} border border-[#b45309]`;
  }
  return '';
};

const getMedalRingClassesReplies = (tier: string, isDarkMode: boolean): string => {
  if (tier === 'gold') {
    return `ring-[2.5px] ring-[#ffb800] ring-offset-1 ${isDarkMode ? 'ring-offset-zinc-900' : 'ring-offset-white'} border border-[#ffb800]`;
  }
  if (tier === 'silver') {
    return `ring-[2.5px] ring-slate-300 ring-offset-1 ${isDarkMode ? 'ring-offset-zinc-900' : 'ring-offset-white'} border border-slate-300`;
  }
  if (tier === 'bronze') {
    return `ring-[2.5px] ring-[#b45309] ring-offset-1 ${isDarkMode ? 'ring-offset-zinc-900' : 'ring-offset-white'} border border-[#b45309]`;
  }
  return '';
};

const reportReasons = [
  {
    id: 'spoiler',
    title: 'اسپویل(لو رفتن داستان)',
    desc: 'این دیدگاه بخش مهمی از داستان، پایان بندی یا اتفاقات کلیدی فیلم یا سریال را بدون هشدار فاش میکند.'
  },
  {
    id: 'vulgar',
    title: 'توهین و بی احترامی',
    desc: 'استفاده از الفاظ توهین آمیز،تمسخر،تحقیر یا هر رفتاری که باعث آزار سایر کاربران شده است.'
  },
  {
    id: 'fakenews',
    title: 'اطلاعات نادرست و شایعات معرفی فیلم',
    desc: 'دیدگاه شامل اخبار دروغ درباره زمان پخش فیلم، اسامی بازیگران یا مشخصات فیک برای گمراهی بقیه است.'
  },
  {
    id: 'privacy',
    title: 'نقض حریم شخصی کاربران',
    desc: 'محتوا حاوی اطلاعات شخصی خودش یا اشخاص دیگری است که در فضای مجازی نباید منتشر شود.'
  },
  {
    id: 'links',
    title: 'تبلیغات',
    desc: 'پیام حاوی تبلیغات، معرفی و لینک سایت های مخرب است.'
  },
  {
    id: 'unreadable',
    title: 'نوشتار ناخوانا یا ایموجی‌های بیهوده',
    desc: 'استفاده مکرر از علائم عجیب، فینگلیش یا زبان‌های نامفهوم غیرفارسی که برای کاربران گنگ و بی‌فایده است.'
  },
  {
    id: 'spam',
    title: 'اسپم (دیدگاه نامرتبط)',
    desc: 'دیدگاه اصلاً ربطی به این فیلم یا بحث‌های سینمایی ندارد و صرفاً برای شلوغ‌کاری و تخریب فضای نظرخواهی است.'
  }
];

const cinemaNewsData: Article[] = [
  {
    id: 101,
    title: 'شروع فیلمبرداری فیلم فوق‌العاده مورد انتظار مرد عنکبوتی ۴ با حضور تام هالند',
    comments: '۱۴',
    date: 'امروز',
    image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=800&auto=format&fit=crop&q=80',
    glowColor: 'rgba(239, 68, 68, 0.15)',
    likes: 180,
    dislikes: 4
  },
  {
    id: 102,
    title: 'کریستوفر نولان کارگردانی فیلم علمی تخیلی جدید کمپانی یونیورسال را بر عهده گرفت',
    comments: '۲۹',
    date: 'دیروز',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&auto=format&fit=crop&q=80',
    glowColor: 'rgba(59, 130, 246, 0.15)',
    likes: 254,
    dislikes: 8
  },
  {
    id: 103,
    title: 'گزارش کامل گیشه: دنیای دی‌سی همچنان در صدر فروش سینماهای جهان',
    comments: '۸',
    date: '۳ روز قبل',
    image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&auto=format&fit=crop&q=80',
    glowColor: 'rgba(16, 185, 129, 0.15)',
    likes: 98,
    dislikes: 5
  },
  {
    id: 104,
    title: 'نخستین تیزر رسمی از سریال پیش‌درآمد بازی تاج و تخت: شوالیه هفت پادشاهی منتشر شد',
    comments: '۴۲',
    date: '۵ روز قبل',
    image: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=800&auto=format&fit=crop&q=80',
    glowColor: 'rgba(245, 158, 11, 0.15)',
    likes: 310,
    dislikes: 11
  },
  {
    id: 105,
    title: 'کیلیان مورفی به تیم بازیگران انیمیشن جدید پیکسار پیوست',
    comments: '۱۲',
    date: '۱ هفته قبل',
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=80',
    glowColor: 'rgba(139, 92, 246, 0.15)',
    likes: 112,
    dislikes: 3
  }
];

export function ArticlesPage({ 
  articlesData = mockArticlesData, 
  isDarkMode, 
  likes, 
  toggleLike, 
  dislikes, 
  toggleDislike,
  onOpenAuth
}: { 
  articlesData?: Article[], 
  isDarkMode: boolean, 
  likes: Record<string, { count: number, liked: boolean }>, 
  toggleLike: (id: string | number, defaultCount?: number) => void, 
  dislikes: Record<string, { count: number, disliked: boolean }>, 
  toggleDislike: (id: string | number, defaultCount?: number) => void,
  onOpenAuth?: () => void
}) {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [visibleCount, setVisibleCount] = useState(10);
  const [activeSubTab, setActiveSubTab] = useState<'articles' | 'news'>('articles');

  // Swipe gesture persistence for Blog tabs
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
      const minDistance = 50; // standard swipe threshold
      if (Math.abs(diffX) > minDistance) {
        if (diffX > 0) {
          // Swipe Right (drag to right) -> Switch to News (left subtab) in RTL
          setActiveSubTab('news');
        } else {
          // Swipe Left (drag to left) -> Switch to Articles (right subtab) in RTL
          setActiveSubTab('articles');
        }
      }
    }

    setDragStartX(null);
    setDragStartY(null);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches && e.touches[1]) return; // Multitouch prevention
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

  const currentData = activeSubTab === 'articles' ? articlesData : cinemaNewsData;
  const visibleArticlesList = (articlesData || []).slice(0, visibleCount);
  const visibleNewsList = (cinemaNewsData || []).slice(0, visibleCount);

  useEffect(() => {
    setVisibleCount(10);
  }, [activeSubTab]);

  // Comments state
  const [commentsState, setCommentsState] = useState<Record<number, CommentItem[]>>(() => {
    const saved = localStorage.getItem('articles_comments_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return {};
  });

  // User Auth status state
  const [isRegistered, setIsRegistered] = useState(() => {
    return localStorage.getItem('userRegistered') === 'true';
  });
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem('user_profile_name') || localStorage.getItem('userName') || '';
  });

  const checkAuth = (): boolean => {
    const registered = localStorage.getItem('userRegistered') === 'true';
    if (registered) {
      setIsRegistered(true);
      const name = localStorage.getItem('user_profile_name') || localStorage.getItem('userName') || '';
      setUserName(name);
      return true;
    } else {
      setIsRegistered(false);
      setUserName('');
      return false;
    }
  };

  useEffect(() => {
    checkAuth();
    const interval = setInterval(() => {
      checkAuth();
    }, 1000);
    return () => clearInterval(interval);
  }, [selectedArticle]);

  // Comment Form States & Tooltips & History
  const [regNameInput, setRegNameInput] = useState('');
  const [newCommentText, setNewCommentText] = useState('');
  const [commentHistory, setCommentHistory] = useState<string[]>(['']);
  const [commentHistoryIndex, setCommentHistoryIndex] = useState<number>(0);
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);
  const [tooltipTimer, setTooltipTimer] = useState<any>(null);
  const [showAuthForm, setShowAuthForm] = useState<'login' | 'register' | null>(null);
  const [revealedSpoilers, setRevealedSpoilers] = useState<Record<string, boolean>>({});
  const [isSpoilerActive, setIsSpoilerActive] = useState(false);
  const [isReplySpoilerActive, setIsReplySpoilerActive] = useState(false);

  // Sticker selection under comment input state
  const [showStickersBox, setShowStickersBox] = useState(false);
  const [showReplyStickersBox, setShowReplyStickersBox] = useState(false);
  const [userPurchasedStickers, setUserPurchasedStickers] = useState<string[]>([]);
  
  useEffect(() => {
    const loadStickers = () => {
      try {
        const saved = localStorage.getItem('user_purchased_stickers');
        setUserPurchasedStickers(saved ? JSON.parse(saved) : []);
      } catch {
        setUserPurchasedStickers([]);
      }
    };
    loadStickers();
    window.addEventListener('storage', loadStickers);
    window.addEventListener('coinsUpdated', loadStickers);
    return () => {
      window.removeEventListener('storage', loadStickers);
      window.removeEventListener('coinsUpdated', loadStickers);
    };
  }, []);
  
  const [replyTarget, setReplyTarget] = useState<{ commentId: string; replyId?: string; replyToName: string } | null>(null);
  const [replyText, setReplyText] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'popular'>('newest');
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [reportingItem, setReportingItem] = useState<{ articleId: number; commentId: string; replyId?: string } | null>(null);
  const [selectedReportReason, setSelectedReportReason] = useState<string>('');

  // Persistent Image Insertion State
  const [insertedImages, setInsertedImages] = useState<Record<string, Record<number, string>>>(() => {
    try {
      const saved = localStorage.getItem('article_inserted_images');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const handleInsertImage = (articleId: number, gapIndex: number, url: string) => {
    const updated = {
      ...insertedImages,
      [articleId]: {
        ...(insertedImages[articleId] || {}),
        [gapIndex]: url
      }
    };
    setInsertedImages(updated);
    localStorage.setItem('article_inserted_images', JSON.stringify(updated));
  };

  const handleRemoveImage = (articleId: number, gapIndex: number) => {
    const updated = { ...insertedImages };
    if (updated[articleId]) {
      delete updated[articleId][gapIndex];
      if (Object.keys(updated[articleId]).length === 0) {
        delete updated[articleId];
      }
    }
    setInsertedImages(updated);
    localStorage.setItem('article_inserted_images', JSON.stringify(updated));
  };

  // Persistent Likes/Dislikes State for much cleaner architecture
  const DEFAULT_ARTICLE_VOTES: Record<number, { likes: number; dislikes: number }> = {
    1: { likes: 452, dislikes: 12 },
    2: { likes: 189, dislikes: 5 },
    3: { likes: 824, dislikes: 19 },
    4: { likes: 78, dislikes: 2 },
    5: { likes: 312, dislikes: 7 }
  };

  const [articleVotes, setArticleVotes] = useState<Record<number, { likes: number; dislikes: number }>>(() => {
    try {
      const saved = localStorage.getItem('article_votes_counts_v1');
      return saved ? JSON.parse(saved) : DEFAULT_ARTICLE_VOTES;
    } catch {
      return DEFAULT_ARTICLE_VOTES;
    }
  });

  const [userArticleVotes, setUserArticleVotes] = useState<Record<number, 'like' | 'dislike' | null>>(() => {
    try {
      const saved = localStorage.getItem('user_article_votes_v1');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const handleVoteArticle = (articleId: number, type: 'like' | 'dislike') => {
    const currentVote = userArticleVotes[articleId] || null;
    const currentCounts = articleVotes[articleId] || { likes: 100, dislikes: 5 };
    
    let newLikes = currentCounts.likes;
    let newDislikes = currentCounts.dislikes;
    let newVote: 'like' | 'dislike' | null = type;

    if (currentVote === type) {
      if (type === 'like') {
        newLikes = Math.max(0, newLikes - 1);
      } else {
        newDislikes = Math.max(0, newDislikes - 1);
      }
      newVote = null;
    } else {
      if (currentVote === 'like') {
        newLikes = Math.max(0, newLikes - 1);
      } else if (currentVote === 'dislike') {
        newDislikes = Math.max(0, newDislikes - 1);
      }

      if (type === 'like') {
        newLikes += 1;
      } else {
        newDislikes += 1;
      }
    }

    const updatedVotes = {
      ...articleVotes,
      [articleId]: { likes: newLikes, dislikes: newDislikes }
    };
    setArticleVotes(updatedVotes);
    localStorage.setItem('article_votes_counts_v1', JSON.stringify(updatedVotes));

    const updatedUserVotes = {
      ...userArticleVotes,
      [articleId]: newVote
    };
    setUserArticleVotes(updatedUserVotes);
    localStorage.setItem('user_article_votes_v1', JSON.stringify(updatedUserVotes));
  };
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [expandedReplies, setExpandedReplies] = useState<Record<string, boolean>>({});

  const getTimestampValue = (item: CommentItem | Reply): number => {
    if (item.timestamp) return item.timestamp;
    if (item.id === 'c1') {
      return Date.now() - 2 * 60 * 60 * 1000;
    }
    if (item.id === 'c2') {
      return Date.now() - 3 * 60 * 60 * 1000;
    }
    if (item.id === 'r1_1') {
      return Date.now() - 1 * 60 * 60 * 1000;
    }
    if (item.id === 'r1_2') {
      return Date.now() - 45 * 60 * 1000;
    }
    if (item.id.includes('_')) {
      const parts = item.id.split('_');
      if (parts[1] && !isNaN(Number(parts[1]))) {
        return Number(parts[1]);
      }
    }
    return Date.now();
  };

  const getSortedComments = (articleId: number): CommentItem[] => {
    const rawComments = [...getArticleComments(articleId)];
    return rawComments.sort((a, b) => {
      if (sortBy === 'newest') {
        return getTimestampValue(b) - getTimestampValue(a);
      } else if (sortBy === 'oldest') {
        return getTimestampValue(a) - getTimestampValue(b);
      } else if (sortBy === 'popular') {
        return b.likes - a.likes;
      }
      return 0;
    });
  };

  const saveComments = (newComments: Record<number, CommentItem[]>) => {
    setCommentsState(newComments);
    localStorage.setItem('articles_comments_v2', JSON.stringify(newComments));
  };

  const getArticleComments = (articleId: number): CommentItem[] => {
    if (commentsState[articleId]) {
      return commentsState[articleId];
    }
    // High-fidelity default comments in Persian (Farsi)
    return [
      {
        id: 'c1',
        author: 'علی احمدی',
        text: 'به نظرم این سریال یکی از بهترین‌های سال بود! فیلمنامه فوق‌العاده، بازی‌ها بی‌نقص و کارگردانی در سطح جهانی.',
        date: '۲ ساعت پیش',
        likes: 128,
        dislikes: 12,
        replies: [
          {
            id: 'r1_1',
            author: 'سارا محمدی',
            text: 'کاملاً موافقم! مخصوصاً قسمت آخر، واقعا منو شوکه کرد.',
            date: '۱ ساعت پیش',
            replyTo: 'علی احمدی',
            likes: 24,
            dislikes: 3
          },
          {
            id: 'r1_2',
            author: 'حسین علیزاده',
            text: 'من با قسمت آخر مشکل داشتم، به نظرم پایان‌بندی میتونست خیلی قوی‌تر باشه.',
            date: '۴۵ دقیقه پیش',
            replyTo: 'سارا محمدی',
            likes: 8,
            dislikes: 2
          }
        ]
      },
      {
        id: 'c2',
        author: 'مهدی کریمی',
        text: 'بازی بازیگر نقش اصلی خیلی ضعیف بود، اصلاً نتونستم باهاش ارتباط برقرار کنم.',
        date: '۳ ساعت پیش',
        likes: 4,
        dislikes: 15,
        replies: []
      },
      {
        id: 'c3',
        author: 'زهرا موسوی',
        text: 'من نقد و بررسی‌های زیادی از این کار دورادور خوانده بودم ولی هیچکدام به پای دیدن خود سریال نرسید. واقعا ارزش دیدن دارد و پیشنهاد می‌کنم وقت بگذارید.',
        date: '۵ ساعت پیش',
        likes: 45,
        dislikes: 1,
        replies: [
          {
            id: 'r3_1',
            author: 'نرگس محمدی',
            text: 'موافقم زهرا جان، موسیقی متن هم فوق‌العاده با فضا همخوانی داشت.',
            date: '۴ ساعت پیش',
            replyTo: 'زهرا موسوی',
            likes: 12,
            dislikes: 0
          }
        ]
      },
      {
        id: 'c4',
        author: 'امیر عباسی',
        text: 'تعلیق داستان عالی طراحی شده بود اما ریتم نیمه پایانی سریال کمی کند و خسته‌کننده جلو می‌رفت.',
        date: '۱۲ ساعت پیش',
        likes: 19,
        dislikes: 5,
        replies: []
      },
      {
        id: 'c5',
        author: 'مینا کریمی',
        text: 'من به شخصه از فضاسازی و نورپردازی سکانس‌ها لذت بردم. حس غوطه‌وری عالی داشت.',
        date: '۱ روز پیش',
        likes: 32,
        dislikes: 2,
        replies: []
      },
      {
        id: 'c6',
        author: 'پیمان رحیمی',
        text: 'بخش تدوین و جلوه‌های بصری به قدری حرفه‌ای کار شده بود که واقعا استاندارد جدیدی برای تولیدات داخلی تعریف کرد.',
        date: '۱ روز پیش',
        likes: 56,
        dislikes: 4,
        replies: []
      },
      {
        id: 'c7',
        author: 'نیلوفر حسینی',
        text: 'به نظرم بهترین نقد و بررسی بود که تا به الان خوندم. ممنون از تحلیل دقیق و موشکافانه‌ای که ارائه دادید.',
        date: '۲ روز پیش',
        likes: 72,
        dislikes: 1,
        replies: [
          {
            id: 'r7_1',
            author: 'جواد امیری',
            text: 'موافقم، نویسنده این مقاله خیلی دقیق روی جزئیات زوم کرده بود.',
            date: '۱ روز پیش',
            replyTo: 'نیلوفر حسینی',
            likes: 18,
            dislikes: 0
          }
        ]
      },
      {
        id: 'c8',
        author: 'سامان راد',
        text: 'آیا کسی میدونه فصل بعدی قراره ساخته بشه یا نه؟ واقعا کنجکاوم بدانم داستان چطور ادامه پیدا میکنه.',
        date: '۳ روز پیش',
        likes: 28,
        dislikes: 6,
        replies: []
      }
    ];
  };

  const getTotalCommentsCount = (articleId: number): number => {
    const list = getArticleComments(articleId);
    let count = list.length;
    list.forEach(c => {
      if (c.replies) {
        count += c.replies.length;
      }
    });
    return count;
  };

  const handleLikeComment = (articleId: number, commentId: string, replyId?: string) => {
    if (!checkAuth()) {
      setToastMessage('ابتدا وارد شوید یا ثبت نام کنید');
      setTimeout(() => setToastMessage(null), 3000);
      return;
    }
    const list = [...getArticleComments(articleId)];
    const commentIndex = list.findIndex(c => c.id === commentId);
    if (commentIndex === -1) return;

    if (replyId) {
      const replyIndex = list[commentIndex].replies.findIndex(r => r.id === replyId);
      if (replyIndex !== -1) {
        const r = list[commentIndex].replies[replyIndex];
        if (r.liked) {
          r.likes -= 1;
          r.liked = false;
        } else {
          r.likes += 1;
          r.liked = true;
          if (r.disliked) {
            r.dislikes -= 1;
            r.disliked = false;
          }
        }
      }
    } else {
      const c = list[commentIndex];
      if (c.liked) {
        c.likes -= 1;
        c.liked = false;
      } else {
        c.likes += 1;
        c.liked = true;
        if (c.disliked) {
          c.dislikes -= 1;
          c.disliked = false;
        }
      }
    }
    saveComments({ ...commentsState, [articleId]: list });
  };

  const handleDislikeComment = (articleId: number, commentId: string, replyId?: string) => {
    if (!checkAuth()) {
      setToastMessage('ابتدا وارد شوید یا ثبت نام کنید');
      setTimeout(() => setToastMessage(null), 3000);
      return;
    }
    const list = [...getArticleComments(articleId)];
    const commentIndex = list.findIndex(c => c.id === commentId);
    if (commentIndex === -1) return;

    if (replyId) {
      const replyIndex = list[commentIndex].replies.findIndex(r => r.id === replyId);
      if (replyIndex !== -1) {
        const r = list[commentIndex].replies[replyIndex];
        if (r.disliked) {
          r.dislikes -= 1;
          r.disliked = false;
        } else {
          r.dislikes += 1;
          r.disliked = true;
          if (r.liked) {
            r.likes -= 1;
            r.liked = false;
          }
        }
      }
    } else {
      const c = list[commentIndex];
      if (c.disliked) {
        c.dislikes -= 1;
        c.disliked = false;
      } else {
        c.dislikes += 1;
        c.disliked = true;
        if (c.liked) {
          c.likes -= 1;
          c.liked = false;
        }
      }
    }
    saveComments({ ...commentsState, [articleId]: list });
  };

  const handleReportComment = (articleId: number, commentId: string, replyId?: string) => {
    if (!checkAuth()) {
      setToastMessage('ابتدا وارد شوید یا ثبت نام کنید');
      setTimeout(() => setToastMessage(null), 3000);
      return;
    }
    setReportingItem({ articleId, commentId, replyId });
    setSelectedReportReason('');
  };

  const handleSubmitReport = () => {
    if (!reportingItem) return;
    const { articleId, commentId, replyId } = reportingItem;
    const list = [...getArticleComments(articleId)];
    const commentIndex = list.findIndex(c => c.id === commentId);
    if (commentIndex !== -1) {
      if (replyId) {
        const replyIndex = list[commentIndex].replies.findIndex(r => r.id === replyId);
        if (replyIndex !== -1) {
          list[commentIndex].replies[replyIndex].reported = true;
        }
      } else {
        list[commentIndex].reported = true;
      }
    }
    saveComments({ ...commentsState, [articleId]: list });
    setReportingItem(null);
    setSelectedReportReason('');
    
    setToastMessage('گزارش ثبت شد');
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handlePostComment = (articleId: number) => {
    if (!newCommentText.trim()) return;
    const authorName = userName || 'کاربر عضو شده';
    
    const hasSpoiler = newCommentText.includes('[اسپویلر]') || newCommentText.includes('[/اسپویلر]') || isSpoilerActive;
    const cleanedText = newCommentText.replace(/\[\/?اسپویلر\]/g, '').trim();

    const newComment: CommentItem = {
      id: `c_${Date.now()}`,
      author: authorName,
      text: cleanedText,
      date: 'لحظاتی پیش',
      likes: 0,
      dislikes: 0,
      timestamp: Date.now(),
      replies: [],
      isSpoiler: hasSpoiler
    };
    const list = [newComment, ...getArticleComments(articleId)];
    saveComments({ ...commentsState, [articleId]: list });

    const savedCount = localStorage.getItem('user_comments_count');
    const isReg = localStorage.getItem('userRegistered') === 'true';
    const currentCount = savedCount ? parseInt(savedCount, 10) : (isReg ? 12 : 0);
    localStorage.setItem('user_comments_count', (currentCount + 1).toString());
    window.dispatchEvent(new Event('commentsUpdated'));

    setNewCommentText('');
    setIsSpoilerActive(false);
  };

  const handlePostReply = (articleId: number, commentId: string, replyToName: string, forceSpoiler: boolean = false) => {
    if (!replyText.trim()) return;
    const authorName = userName || 'کاربر عضو شده';

    const hasSpoiler = forceSpoiler || replyText.includes('[اسپویلر]') || replyText.includes('[/اسپویلر]');
    const cleanedText = replyText.replace(/\[\/?اسپویلر\]/g, '').trim();

    const newReply: Reply = {
      id: `r_${Date.now()}`,
      author: authorName,
      text: cleanedText,
      date: 'لحظاتی پیش',
      replyTo: replyToName,
      likes: 0,
      dislikes: 0,
      timestamp: Date.now(),
      isSpoiler: hasSpoiler
    };

    const list = [...getArticleComments(articleId)];
    const commentIndex = list.findIndex(c => c.id === commentId);
    if (commentIndex !== -1) {
      const commentObj = list[commentIndex];
      const targetReplyId = replyTarget?.replyId;
      if (targetReplyId) {
        const replyIndex = commentObj.replies.findIndex(r => r.id === targetReplyId);
        if (replyIndex !== -1) {
          let insertIndex = replyIndex + 1;
          const subThreadAuthors = new Set<string>([commentObj.replies[replyIndex].author]);
          while (insertIndex < commentObj.replies.length) {
            const nextReply = commentObj.replies[insertIndex];
            if (subThreadAuthors.has(nextReply.replyTo)) {
              subThreadAuthors.add(nextReply.author);
              insertIndex++;
            } else {
              break;
            }
          }
          commentObj.replies.splice(insertIndex, 0, newReply);
        } else {
          commentObj.replies.push(newReply);
        }
      } else {
        commentObj.replies.push(newReply);
      }
    }
    saveComments({ ...commentsState, [articleId]: list });

    const savedCount = localStorage.getItem('user_comments_count');
    const isReg = localStorage.getItem('userRegistered') === 'true';
    const currentCount = savedCount ? parseInt(savedCount, 10) : (isReg ? 12 : 0);
    localStorage.setItem('user_comments_count', (currentCount + 1).toString());
    window.dispatchEvent(new Event('commentsUpdated'));

    setReplyText('');
    setReplyTarget(null);
    setShowReplyStickersBox(false);
    setIsReplySpoilerActive(false);
  };

  const handleTextChangeWithHistory = (newVal: string) => {
    setNewCommentText(newVal);
    if (commentHistory[commentHistoryIndex] !== newVal) {
      const updatedHistory = commentHistory.slice(0, commentHistoryIndex + 1);
      updatedHistory.push(newVal);
      setCommentHistory(updatedHistory);
      setCommentHistoryIndex(updatedHistory.length - 1);
    }
  };

  const triggerUndo = () => {
    if (commentHistoryIndex > 0) {
      const prevIdx = commentHistoryIndex - 1;
      setCommentHistoryIndex(prevIdx);
      setNewCommentText(commentHistory[prevIdx]);
    }
  };

  const triggerRedo = () => {
    if (commentHistoryIndex < commentHistory.length - 1) {
      const nextIdx = commentHistoryIndex + 1;
      setCommentHistoryIndex(nextIdx);
      setNewCommentText(commentHistory[nextIdx]);
    }
  };

  const handleOptionClick = (optionId: string) => {
    if (tooltipTimer) clearTimeout(tooltipTimer);
    setActiveTooltip(optionId);
    const timer = setTimeout(() => {
      setActiveTooltip(null);
    }, 2200);
    setTooltipTimer(timer);
  };

  const activeTooltipText = () => {
    switch (activeTooltip) {
      case 'sticker': return 'افزودن استیکر';
      case 'spoiler': return 'اسپویل';
      default: return '';
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regNameInput.trim()) return;
    const finalName = regNameInput.trim();
    localStorage.setItem('userRegistered', 'true');
    localStorage.setItem('user_profile_name', finalName);
    localStorage.setItem('userName', finalName);
    setIsRegistered(true);
    setUserName(finalName);
  };

  const handleShowMore = () => {
    setVisibleCount(prev => Math.min(prev + 3, currentData.length));
  };

  const renderReplyBox = (commentId: string, replyToName: string) => {
    return (
      <div className={`mt-4 p-4 rounded-xl border border-dashed text-right ${
        isDarkMode ? 'bg-[#121212] border-white/10' : 'bg-zinc-50 border-zinc-200'
      }`}>
        <div className={`relative rounded-xl border p-2 transition-all ${
          isDarkMode 
            ? 'bg-zinc-950 border-white/10 text-white focus-within:border-[#ffb800]' 
            : 'bg-white border-zinc-200 text-black focus-within:border-[#ffb800]'
        }`}>
          <textarea
            rows={2}
            value={replyText}
            maxLength={2000}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="متن را اینجا وارد کنید"
            className="w-full text-xs text-right dir-rtl outline-none bg-transparent resize-none leading-relaxed font-black placeholder-zinc-500"
          />
        </div>
        <div className="flex justify-between items-center mt-3 pt-2 select-none font-black text-right dir-rtl">
          {/* Options for Sticker and Spoiler on the tool bar */}
          <div className="flex items-center gap-4">
            {/* Spoiler Eye Button */}
            <button
              type="button"
              onClick={() => {
                setIsReplySpoilerActive(!isReplySpoilerActive);
              }}
              className={`flex items-center gap-1.5 text-[11px] font-black transition-colors hover:text-[#ffb800] cursor-pointer ${
                isReplySpoilerActive ? 'text-[#ffb800]' : 'text-zinc-400'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-eye"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
              <span>اسپویل</span>
            </button>

            {/* Sticker Button */}
            <button
              type="button"
              onClick={() => { setShowReplyStickersBox(!showReplyStickersBox); }}
              className={`flex items-center gap-1.5 text-[11px] font-black transition-colors hover:text-[#ffb800] cursor-pointer ${
                showReplyStickersBox ? 'text-[#ffb800]' : 'text-zinc-400'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-smile-plus"><path d="M22 11v1a10 10 0 1 1-9-10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/><path d="M16 5h6"/><path d="M19 2v6"/></svg>
              <span>استیکر</span>
            </button>
          </div>

          {/* Return button and Cancel comment buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handlePostReply(selectedArticle.id, commentId, replyToName, isReplySpoilerActive)}
              disabled={!replyText.trim()}
              className="bg-[#ffb800] text-black hover:bg-yellow-500 disabled:opacity-45 text-xs font-black px-3.5 py-1.5 rounded-lg transition-all active:scale-95 shadow-md text-center flex items-center justify-center cursor-pointer disabled:pointer-events-none whitespace-nowrap"
            >
              <span>ارسال نظر</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setReplyTarget(null);
                setReplyText('');
                setShowReplyStickersBox(false);
                setIsReplySpoilerActive(false);
              }}
              className="border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-transparent hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-800 dark:text-zinc-300 text-xs font-black px-3.5 py-1.5 rounded-lg transition-all active:scale-95 cursor-pointer whitespace-nowrap"
            >
              لغو
            </button>
          </div>
        </div>

        {showReplyStickersBox && (
          <div className={`p-3.5 mt-3 rounded-2xl border flex flex-wrap gap-2.5 items-center animate-in fade-in duration-150 text-right dir-rtl ${isDarkMode ? 'bg-zinc-900/65 border-white/10' : 'bg-zinc-100 border-zinc-200'}`}>
            <span className="text-[10px] font-black opacity-85 pl-2 select-none">استیکرهای شما:</span>
            {userPurchasedStickers.length === 0 ? (
              <span className="text-[10px] text-[#ffb800] font-black select-none">
                هنوز استیکری نخریده‌اید! از بخش ویرایش پروفایل استیکر بخرید.
              </span>
            ) : (
              userPurchasedStickers.map(stId => {
                const st = STICKERS.find(s => s.id === stId);
                if (!st) return null;
                return (
                  <button
                    key={stId}
                    type="button"
                    onClick={() => {
                      setReplyText(replyText + ` [sticker:${st.id}] `);
                      setShowReplyStickersBox(false);
                    }}
                    className={`p-1.5 rounded-xl border transition-all hover:scale-105 active:scale-95 flex items-center justify-center shrink-0 ${isDarkMode ? 'border-white/5 bg-zinc-950 hover:bg-zinc-900' : 'border-zinc-300 bg-white hover:bg-zinc-100'}`}
                    title={st.name}
                  >
                    <img src={st.url} alt={st.name} className="w-8 h-8 object-contain" referrerPolicy="no-referrer" />
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>
    );
  };

  const visibleArticles = currentData.slice(0, visibleCount);

  if (selectedArticle) {
    const itemLikes = likes[`article_${selectedArticle.id}`] || { count: selectedArticle.likes, liked: false };
    const itemDislikes = dislikes[`article_${selectedArticle.id}`] || { count: selectedArticle.dislikes, disliked: false };

    return (
      <div className={`min-h-screen pb-24 animate-in fade-in duration-300 ${isDarkMode ? 'bg-black/80 text-white' : 'bg-[#f0f2f5] text-gray-900'}`}>
        {/* Banner Container */}
        <div className="relative w-full h-[30vh] min-h-[220px]">
          <img 
            src={selectedArticle.image} 
            alt={selectedArticle.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Article Header & Content */}
        <div className="px-2.5 sm:px-6 py-6 dir-rtl text-right max-w-4xl mx-auto w-full">
          {/* Title and Metadata below the image */}
          <h1 className="text-xl sm:text-2xl font-black leading-snug mb-3 text-right">
            {selectedArticle.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-gray-500 dark:text-gray-400 mb-4 text-right">
            <span className="flex items-center gap-1.5 shrink-0">
              <Calendar className="w-4 h-4 text-emerald-500" />
              <span>{formatRelativeTime(undefined, selectedArticle.date)}</span>
            </span>
            <span className="text-gray-300 dark:text-gray-700">|</span>
            <span className="flex items-center gap-1.5 shrink-0">
              <Clock className="w-4 h-4 text-sky-500" />
              <span>مدت زمان مطالعه: ۵ دقیقه</span>
            </span>
          </div>

          {/* Thin White Accent Line starting from right and full width */}
          <div className="w-full h-[1.5px] bg-white rounded-full mb-6" />

          {/* Body Content */}
          <div className="space-y-4 text-justify leading-relaxed">
            <p className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.
            </p>

            <p className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
              کتابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی و فرهنگ پیشرو در زبان فارسی ایجاد کرد.
            </p>

            <p className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
              در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها و شرایط سخت تایپ به پایان رسد وزمان مورد نیاز شامل حروفچینی دستاوردهای اصلی و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.
            </p>
          </div>

          {/* Rating Section - Replaced with pristine Like / Dislike system */}
          <div className="mt-10 flex flex-col items-center justify-center p-0 text-center select-none w-full" dir="rtl">
            <div className={`w-full max-w-sm flex items-center justify-between backdrop-blur-2xl rounded-2xl p-2 border shadow-sm ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}>
              {/* Like Button */}
              <button 
                onClick={() => handleVoteArticle(selectedArticle.id, 'like')} 
                className={`flex-1 flex flex-col items-center gap-1 group py-1 transition-colors cursor-pointer ${
                  userArticleVotes[selectedArticle.id] === 'like' 
                    ? 'text-emerald-500' 
                    : (isDarkMode ? 'text-gray-400 hover:text-emerald-500' : 'text-gray-500 hover:text-emerald-500')
                }`}
              >
                <ThumbsUp className={`w-5 h-5 ${userArticleVotes[selectedArticle.id] === 'like' ? 'fill-current' : ''}`} />
                <span className="text-[10px] font-bold">{(articleVotes[selectedArticle.id] || { likes: 0 }).likes}</span>
              </button>
              
              <div className={`w-px h-8 mx-2 ${isDarkMode ? 'bg-white/10' : 'bg-black/10'}`}></div>
              
              {/* Dislike Button */}
              <button 
                onClick={() => handleVoteArticle(selectedArticle.id, 'dislike')} 
                className={`flex-1 flex flex-col items-center gap-1 group py-1 transition-colors cursor-pointer ${
                  userArticleVotes[selectedArticle.id] === 'dislike' 
                    ? 'text-rose-500' 
                    : (isDarkMode ? 'text-gray-400 hover:text-rose-500' : 'text-gray-500 hover:text-rose-500')
                }`}
              >
                <ThumbsDown className={`w-5 h-5 ${userArticleVotes[selectedArticle.id] === 'dislike' ? 'fill-current' : ''}`} />
                <span className="text-[10px] font-bold">{(articleVotes[selectedArticle.id] || { dislikes: 0 }).dislikes}</span>
              </button>
            </div>
          </div>

          {/* Comments Section */}
          <div className={`mt-12 border-t pt-10 text-right w-full ${isDarkMode ? 'border-white/20' : 'border-zinc-300'}`}>
            {/* Header with Title like image 1 */}
            <div className="flex flex-col gap-2 mb-8 select-none text-right dir-rtl">
              <div className="flex items-center gap-3 justify-start">
                <div className={`p-1.5 rounded-full ${isDarkMode ? 'bg-zinc-900/60' : 'bg-zinc-100'} text-[#ffb800]`}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                </div>
                <h3 className={`text-base sm:text-lg font-black ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>
                  نظرات کاربران
                </h3>
              </div>
            </div>

            {/* Comment Form or Registration Prompt */}
            {!isRegistered ? (
              <div className={`p-6 sm:p-8 rounded-3xl border text-right dir-rtl flex flex-col md:flex-row items-center gap-6 justify-between transition-all ${
                isDarkMode 
                  ? 'bg-zinc-900/40 border-white/10 shadow-2xl' 
                  : 'bg-zinc-50 border-zinc-200 shadow-md'
              }`}>
                {/* Info and action buttons on the right side */}
                <div className="flex-1 space-y-4 w-full">
                  <div>
                    <h4 className={`font-black text-sm sm:text-base mb-1.5 ${isDarkMode ? 'text-zinc-100' : 'text-zinc-900'}`}>برای ثبت نظر، وارد حساب کاربری خود شوید</h4>
                    <p className={`text-xs font-bold leading-relaxed ${isDarkMode ? 'text-zinc-400' : 'text-zinc-650'}`}>برای ارسال نظر و شرکت در بحث‌ها، لطفاً وارد حساب کاربری خود شوید یا ثبت‌نام کنید.</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 select-none">
                    <button
                      onClick={onOpenAuth}
                      className="bg-[#ffb800] text-black hover:bg-yellow-500 hover:shadow-lg active:scale-95 text-xs font-black px-5 py-3 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-sm shadow-yellow-500/15 cursor-pointer"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-log-in"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/></svg>
                      <span>ورود به حساب کاربری</span>
                    </button>
                    <button
                      onClick={onOpenAuth}
                      className="border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-transparent hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-800 dark:text-zinc-200 text-xs font-black px-5 py-3 rounded-2xl transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user-plus-2"><path d="M14 19a6 6 0 0 0-12 0"/><circle cx="8" cy="9" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/></svg>
                      <span>ثبت‌نام</span>
                    </button>
                  </div>
                </div>

                {/* Movie illustration on the left side */}
                <div id="movie-ill-container" className="relative w-40 h-32 shrink-0 hidden md:block select-none opacity-80 hover:opacity-100 transition-opacity">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-zinc-400 dark:text-zinc-600">
                    {/* Chair Backrest */}
                    <rect x="25" y="15" width="50" height="20" rx="3" fill="currentColor" opacity="0.15" stroke="currentColor" strokeWidth="2.2" />
                    <line x1="25" y1="15" x2="25" y2="75" stroke="currentColor" strokeWidth="3" />
                    <line x1="75" y1="15" x2="75" y2="75" stroke="currentColor" strokeWidth="3" />
                    {/* Chair Seat */}
                    <polygon points="20,48 80,48 75,54 25,54" fill="currentColor" opacity="0.25" stroke="currentColor" strokeWidth="2" />
                    {/* Cross legs */}
                    <line x1="28" y1="54" x2="72" y2="88" stroke="currentColor" strokeWidth="3" />
                    <line x1="72" y1="54" x2="28" y2="88" stroke="currentColor" strokeWidth="3" />
                    <line x1="20" y1="88" x2="80" y2="88" stroke="currentColor" strokeWidth="2.2" />

                    {/* Clapperboard on the right */}
                    <g transform="translate(62, 58) rotate(15) scale(0.65)" className="text-zinc-600 dark:text-zinc-300">
                      <rect x="5" y="25" width="45" height="30" rx="2.5" fill="currentColor" />
                      <g transform="translate(5,25) rotate(-28)">
                        <rect x="0" y="-8" width="45" height="8" fill="currentColor" stroke="currentColor" strokeWidth="1" />
                        <line x1="5" y1="-8" x2="10" y2="0" stroke="white" strokeWidth="2" />
                        <line x1="15" y1="-8" x2="20" y2="0" stroke="white" strokeWidth="2" />
                        <line x1="25" y1="-8" x2="30" y2="0" stroke="white" strokeWidth="2" />
                        <line x1="35" y1="-8" x2="40" y2="0" stroke="white" strokeWidth="2" />
                      </g>
                      <line x1="10" y1="25" x2="15" y2="33" stroke="white" strokeWidth="2.2" opacity="0.8" />
                      <line x1="25" y1="25" x2="30" y2="33" stroke="white" strokeWidth="2.2" opacity="0.8" />
                      <line x1="40" y1="25" x2="45" y2="33" stroke="white" strokeWidth="2.2" opacity="0.8" />
                    </g>

                    {/* Popcorn bucket on the left */}
                    <g transform="translate(10, 52) scale(0.6)" className="text-[#ffb800]">
                      <circle cx="15" cy="5" r="7" fill="gold" />
                      <circle cx="28" cy="5" r="7" fill="gold" />
                      <circle cx="20" cy="-1" r="8" fill="#ffdd55" />
                      <circle cx="10" cy="11" r="6" fill="gold" />
                      <circle cx="32" cy="11" r="6" fill="gold" />
                      <polygon points="8,15 35,15 30,55 13,55" fill="currentColor" stroke="currentColor" strokeWidth="1.5" />
                      <line x1="15" y1="15" x2="18" y2="55" stroke="white" strokeWidth="3" />
                      <line x1="22" y1="15" x2="22" y2="55" stroke="white" strokeWidth="3" />
                      <line x1="29" y1="15" x2="26" y2="55" stroke="white" strokeWidth="3" />
                    </g>
                  </svg>
                </div>
              </div>
            ) : (
              <div className={`p-5 rounded-3xl border mb-8 text-right dir-rtl ${
                isDarkMode ? 'bg-white/10 border-white/5 text-white' : 'bg-white border-zinc-200 text-gray-900'
              }`}>
                <div className="flex gap-4 items-start">
                  {/* Left-side / main comment area */}
                  <div className="flex-1">
                    <textarea
                      rows={3}
                      value={newCommentText}
                      maxLength={1000}
                      onChange={(e) => handleTextChangeWithHistory(e.target.value)}
                      placeholder="نظر خود را بنویسید..."
                      className={`w-full p-3 text-xs sm:text-sm text-right dir-rtl rounded-2xl border outline-none transition-all resize-none leading-relaxed font-black placeholder-zinc-500 ${
                        isDarkMode 
                          ? 'bg-zinc-950 border-white/10 text-white focus:border-[#ffb800]' 
                          : 'bg-zinc-50 border-zinc-200 text-zinc-900 focus:border-[#ffb800]'
                      }`}
                    />
                  </div>
                </div>

                {/* Submit button on bottom-left and Sticker/Spoiler below it without frames and background */}
                <div className="flex justify-between items-center mt-4 pt-3 border-t border-zinc-200/10 dark:border-white/5 select-none font-black text-right dir-rtl">
                  {/* Toolbar options for Sticker and Spoiler without frame/background on the Right */}
                  <div className="flex items-center gap-4">
                    {/* Spoiler Eye Button */}
                    <button
                      type="button"
                      onClick={() => {
                        setIsSpoilerActive(!isSpoilerActive);
                        handleOptionClick('spoiler');
                      }}
                      className={`flex items-center gap-1.5 text-xs font-black transition-colors hover:text-[#ffb800] cursor-pointer ${
                        isSpoilerActive ? 'text-[#ffb800]' : 'text-zinc-400'
                      }`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-eye"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                      <span>اسپویل</span>
                    </button>

                    {/* Sticker Button */}
                    <button
                      type="button"
                      onClick={() => { setShowStickersBox(!showStickersBox); handleOptionClick('sticker'); }}
                      className={`flex items-center gap-1.5 text-xs font-black transition-colors hover:text-[#ffb800] cursor-pointer ${
                        showStickersBox ? 'text-[#ffb800]' : 'text-zinc-400'
                      }`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-smile-plus"><path d="M22 11v1a10 10 0 1 1-9-10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/><path d="M16 5h6"/><path d="M19 2v6"/></svg>
                      <span>استیکر</span>
                    </button>
                  </div>

                  {/* Submit Comment Button on the Left */}
                  <div>
                    <button
                      onClick={() => handlePostComment(selectedArticle.id)}
                      disabled={!newCommentText.trim()}
                      className="bg-[#ffb800] text-black hover:bg-yellow-500 disabled:opacity-40 disabled:hover:bg-[#ffb800] text-xs font-black min-w-[100px] py-2 px-5 rounded-full transition-all active:scale-95 shadow-lg shadow-yellow-500/15 text-center flex items-center justify-center"
                    >
                      <span>ثبت نظر</span>
                    </button>
                  </div>
                </div>

                {showStickersBox && (
                  <div className={`p-3.5 mt-3 rounded-2xl border flex flex-wrap gap-2.5 items-center animate-in fade-in duration-150 ${isDarkMode ? 'bg-zinc-900/65 border-white/10' : 'bg-zinc-100 border-zinc-200'}`}>
                    <span className="text-[10px] font-black opacity-85 pl-2 select-none">استیکرهای شما:</span>
                    {userPurchasedStickers.length === 0 ? (
                      <span className="text-[10px] text-[#ffb800] font-black select-none">
                        هنوز استیکری نخریده‌اید! از بخش ویرایش پروفایل استیکر بخرید.
                      </span>
                    ) : (
                      userPurchasedStickers.map(stId => {
                        const st = STICKERS.find(s => s.id === stId);
                        if (!st) return null;
                        return (
                          <button
                            key={stId}
                            type="button"
                            onClick={() => {
                              handleTextChangeWithHistory(newCommentText + ` [sticker:${st.id}] `);
                              setShowStickersBox(false);
                            }}
                            className={`p-1.5 rounded-xl border transition-all hover:scale-105 active:scale-95 flex items-center justify-center shrink-0 ${isDarkMode ? 'border-white/5 bg-zinc-950 hover:bg-zinc-900' : 'border-zinc-300 bg-white hover:bg-zinc-100'}`}
                            title={st.name}
                          >
                            <img src={st.url} alt={st.name} className="w-8 h-8 object-contain" referrerPolicy="no-referrer" />
                          </button>
                        );
                      })
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Sorting Dropdown Above Comments List */}
            <div className="flex items-center justify-between pb-4 mb-6 select-none mt-6">
              <span className={`text-sm sm:text-base font-black ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>
                {getTotalCommentsCount(selectedArticle.id)} دیدگاه
              </span>
              <div className="relative">
                <button 
                  onClick={() => setShowSortDropdown(!showSortDropdown)}
                  className={`flex items-center gap-1.5 text-xs font-black transition-all cursor-pointer select-none border-2 rounded-xl px-3.5 py-1.5 active:scale-95 ${
                    isDarkMode 
                      ? 'text-yellow-400 border-yellow-400/40 bg-yellow-400/10' 
                      : 'text-amber-600 border-amber-600/40 bg-amber-600/5 hover:bg-amber-600/10'
                  }`}
                >
                  <span>
                    {sortBy === 'newest' && 'جدیدترین'}
                    {sortBy === 'oldest' && 'قدیمی‌ترین'}
                    {sortBy === 'popular' && 'محبوب‌ترین'}
                  </span>
                  <ChevronDown className={`w-4 h-4 shrink-0 select-none pointer-events-none ${isDarkMode ? 'text-yellow-400' : 'text-amber-600'}`} />
                </button>
                {showSortDropdown && (
                  <>
                    <div 
                      className="fixed inset-0 z-40 bg-transparent" 
                      onClick={() => setShowSortDropdown(false)} 
                    />
                    <div className={`absolute left-0 mt-2 w-36 border rounded-xl shadow-xl z-50 overflow-hidden text-right ${
                      isDarkMode ? 'bg-zinc-950 border-zinc-800' : 'bg-white border-zinc-300'
                    }`}>
                      <button 
                        onClick={() => { setSortBy('newest'); setShowSortDropdown(false); }}
                        className={`w-full text-right px-4 py-2.5 text-xs font-black transition-colors block ${
                          sortBy === 'newest' 
                            ? (isDarkMode ? 'text-yellow-400 bg-yellow-400/10' : 'text-amber-600 bg-amber-500/10') 
                            : (isDarkMode ? 'text-white hover:bg-zinc-900' : 'text-zinc-950 hover:bg-gray-200')
                        }`}
                      >
                        جدیدترین
                      </button>
                      <button 
                        onClick={() => { setSortBy('oldest'); setShowSortDropdown(false); }}
                        className={`w-full text-right px-4 py-2.5 text-xs font-black transition-colors block ${
                          sortBy === 'oldest' 
                            ? (isDarkMode ? 'text-yellow-400 bg-yellow-400/10' : 'text-amber-600 bg-amber-500/10') 
                            : (isDarkMode ? 'text-white hover:bg-zinc-900' : 'text-zinc-950 hover:bg-gray-200')
                        }`}
                      >
                        قدیمی‌ترین
                      </button>
                      <button 
                        onClick={() => { setSortBy('popular'); setShowSortDropdown(false); }}
                        className={`w-full text-right px-4 py-2.5 text-xs font-black transition-colors block ${
                          sortBy === 'popular' 
                            ? (isDarkMode ? 'text-yellow-400 bg-yellow-400/10' : 'text-amber-600 bg-amber-500/10') 
                            : (isDarkMode ? 'text-white hover:bg-zinc-900' : 'text-zinc-950 hover:bg-gray-200')
                        }`}
                      >
                        محبوب‌ترین
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* List of Comments with visual threads */}
            <div className={`space-y-5 mt-6 w-full font-black ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>
              {getSortedComments(selectedArticle.id).map((comment) => {
                return (
                  <div 
                    key={comment.id} 
                    className={`transition-all text-right dir-rtl p-5 sm:p-6 rounded-2xl border shadow-sm ${
                      isDarkMode 
                        ? 'bg-white/10 border-white/5 text-white' 
                        : 'bg-white border-zinc-200 text-zinc-950'
                    }`}
                  >
                    {/* Main Comment Row */}
                    <div className="flex items-center gap-4 mb-3.5">
                      {/* Avatar on the right */}
                      {isRegistered && userName && comment.author === userName ? (
                        <div className={`w-11 h-11 rounded-full bg-gradient-to-tr ${getLoggedUserAvatar().color} flex items-center justify-center text-xl shadow-lg ring-2 ring-white/10 shrink-0 ${
                          isDarkMode ? 'border-zinc-700' : 'border-zinc-300'
                        }`}>
                          {getLoggedUserAvatar().emoji}
                        </div>
                      ) : (
                        <img 
                          src={getAvatarUrl(comment.author)} 
                          alt={comment.author}
                          className={`w-11 h-11 rounded-full object-cover border-2 shadow-sm shrink-0 ${
                            isDarkMode ? 'border-zinc-700' : 'border-zinc-300'
                          }`}
                          referrerPolicy="no-referrer"
                        />
                      )}
                      {/* Author & Info Row */}
                      <div className="flex-1 flex items-center justify-between select-none min-w-0">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <h4 className={`font-black text-sm leading-none ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>{comment.author}</h4>
                          <UserMedal username={comment.author} />
                        </div>
                        <span className={`text-[10.5px] font-black shrink-0 ${isDarkMode ? 'text-zinc-400' : 'text-zinc-650'}`}>{formatRelativeTime(comment.timestamp || comment.id, comment.date)}</span>
                      </div>
                    </div>

                    {/* Comment Body - indented beautifully */}
                    {comment.isSpoiler && !revealedSpoilers[comment.id] ? (
                      <div className="mt-4 max-w-3xl select-none">
                        <div 
                          onClick={() => setRevealedSpoilers(prev => ({ ...prev, [comment.id]: true }))}
                          className="relative cursor-pointer select-none rounded-xl p-3.5 border border-white/10 dark:border-white/10 overflow-hidden group"
                          style={{
                            backgroundColor: isDarkMode ? 'rgba(25, 25, 25, 0.7)' : 'rgba(235, 235, 235, 0.6)',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)'
                          }}
                          title="برای مشاهده متن کلیک کنید (اسپویل)"
                        >
                          {/* Blurred dummy text */}
                          <div className="blur-[14px] select-none opacity-5 leading-relaxed font-black text-right dir-rtl pointer-events-none text-xs sm:text-sm">
                            {comment.text}
                          </div>
                          {/* Overlay Warning */}
                          <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center bg-transparent rounded-xl">
                            <div 
                              className="flex items-center gap-1.5 px-3 py-1 bg-yellow-400 hover:bg-yellow-500 text-zinc-950 text-[10px] sm:text-xs font-black rounded-lg shadow-md animate-pulse"
                              style={{ animationDuration: '4s' }}
                            >
                              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                              </svg>
                              <span>هشدار اسپویل! - برای نمایش کلیک کنید.</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p className={`text-xs sm:text-sm text-justify leading-relaxed mt-4 max-w-3xl font-black ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>
                        {renderCommentText(comment.text)}
                      </p>
                    )}

                    {/* Bottom Action bar */}
                    <div className="flex flex-row justify-between items-center mt-3.5 select-none text-[11px] sm:text-xs w-full">
                      {/* Right side actions (Likes and Dislikes) - first child in RTL = visible on the right */}
                      <div className="flex flex-row items-center gap-4">
                        <button 
                          onClick={() => handleLikeComment(selectedArticle.id, comment.id)}
                          className={`flex items-center gap-1.5 font-sans font-black pointer-events-auto transition-none ${
                            isDarkMode ? 'text-white hover:text-white' : 'text-zinc-950 hover:text-zinc-950'
                          }`}
                        >
                          <span className={`font-sans font-black pointer-events-none ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>{comment.likes}</span>
                          <ThumbsUp className={`w-3.5 h-3.5 transition-colors shrink-0 ${comment.liked ? 'text-emerald-500 fill-emerald-500' : (isDarkMode ? 'text-white' : 'text-zinc-950')}`} />
                        </button>

                        <button 
                          onClick={() => handleDislikeComment(selectedArticle.id, comment.id)}
                          className={`flex items-center gap-1.5 font-sans font-black pointer-events-auto transition-none ${
                            isDarkMode ? 'text-white hover:text-white' : 'text-zinc-950 hover:text-zinc-950'
                          }`}
                        >
                          <span className={`font-sans font-black pointer-events-none ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>{comment.dislikes}</span>
                          <ThumbsDown className={`w-3.5 h-3.5 transition-colors shrink-0 ${comment.disliked ? 'text-rose-500 fill-rose-500' : (isDarkMode ? 'text-white' : 'text-zinc-950')}`} />
                        </button>
                      </div>

                      {/* Middle Toggler for Replies - sits between left & right */}
                      {comment.replies && comment.replies.length > 0 ? (
                        <button 
                          onClick={() => setExpandedReplies(prev => ({ ...prev, [comment.id]: !prev[comment.id] }))}
                          className={`text-xs sm:text-[13px] font-black transition-colors hover:text-[#ffb800] flex items-center gap-1.5 cursor-pointer text-white dark:text-white bg-transparent border-0 px-2.5 py-1`}
                        >
                          <span>{comment.replies.length} پاسخ</span>
                          {expandedReplies[comment.id] ? (
                            <ChevronUp className="w-4 h-4 shrink-0 text-white" />
                          ) : (
                            <ChevronDown className="w-4 h-4 shrink-0 text-white" />
                          )}
                        </button>
                      ) : (
                        <div />
                      )}

                      {/* Left side actions (Reply and Report) - second child in RTL = visible on the left */}
                      <div className={`flex flex-row items-center gap-4 font-black ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>
                        <button 
                          onClick={() => {
                            if (!isRegistered) {
                              setToastMessage('ابتدا وارد شوید یا ثبت نام کنید');
                              setTimeout(() => setToastMessage(null), 3000);
                              return;
                            }
                            setReplyTarget({ commentId: comment.id, replyToName: comment.author });
                            setReplyText('');
                          }}
                          className={`flex items-center gap-1 font-black transition-none cursor-pointer ${
                            isDarkMode ? 'text-white hover:text-white' : 'text-zinc-950 hover:text-zinc-950'
                          }`}
                        >
                          <CornerDownLeft className="w-3.5 h-3.5 shrink-0" />
                          <span>پاسخ</span>
                        </button>

                        <button 
                          onClick={() => {
                            if (comment.reported) return;
                            handleReportComment(selectedArticle.id, comment.id);
                          }}
                          disabled={comment.reported}
                          className={`flex items-center gap-1 font-black transition-none cursor-pointer ${
                            comment.reported ? 'opacity-40 cursor-not-allowed pointer-events-none' : ''
                          } ${
                            isDarkMode ? 'text-white hover:text-white' : 'text-zinc-950 hover:text-zinc-950'
                          }`}
                        >
                          <Flag className="w-3.5 h-3.5 shrink-0" />
                          <span>{comment.reported ? 'گزارش شده' : 'گزارش'}</span>
                        </button>
                      </div>
                    </div>

                    {/* Inline Reply Editor for primary comment */}
                    {replyTarget?.commentId === comment.id && !replyTarget?.replyId && (
                      <div className="mt-3">
                        {renderReplyBox(comment.id, replyTarget.replyToName)}
                      </div>
                    )}

                    {/* Thread of Replies Box */}
                    {comment.replies && comment.replies.length > 0 && expandedReplies[comment.id] && (
                      <div className="mt-4 mr-1.5 sm:mr-2 pr-1.5 border-r border-zinc-200/10 dark:border-white/5 space-y-4">
                        {comment.replies.map((reply) => {
                          return (
                            <div 
                              key={reply.id} 
                              className={`transition-all text-right pt-4 pb-3 border-t-2 mt-3 ${
                                isDarkMode ? 'border-white/[0.07]' : 'border-zinc-200/40'
                              }`}
                            >
                              {/* Header inside thread */}
                              <div className="flex items-center gap-3">
                                {/* Reply Author Avatar */}
                                {isRegistered && userName && reply.author === userName ? (
                                  <div className={`w-8 h-8 rounded-full bg-gradient-to-tr ${getLoggedUserAvatar().color} flex items-center justify-center text-sm shadow-md ring-1 ring-white/10 shrink-0 ${
                                    isDarkMode ? 'border-zinc-700' : 'border-zinc-300'
                                  }`}>
                                    {getLoggedUserAvatar().emoji}
                                  </div>
                                ) : (
                                  <img 
                                    src={getAvatarUrl(reply.author)} 
                                    alt={reply.author}
                                    className={`w-8 h-8 rounded-full object-cover border shadow-sm shrink-0 ${
                                      isDarkMode ? 'border-zinc-800' : 'border-zinc-300'
                                    }`}
                                    referrerPolicy="no-referrer"
                                  />
                                )}
                                <div className="flex-1 flex flex-col justify-start select-none min-w-0">
                                  {/* "در پاسخ به علی احمدی..." in bright Yellow color without arrow */}
                                  <span className={`text-[7.5px] sm:text-[9px] font-black block text-right leading-none pb-0.5 ${
                                    isDarkMode ? 'text-[#ffb800]' : 'text-[#d97706]'
                                  }`}>
                                    در پاسخ به {reply.replyTo}
                                  </span>
                                  <div className="flex items-center justify-between w-full">
                                    <div className="flex items-center gap-1.5 min-w-0">
                                      <h5 className={`font-black text-xs leading-none ${
                                        isDarkMode ? 'text-white' : 'text-zinc-900'
                                      }`}>
                                        {reply.author}
                                      </h5>
                                      <UserMedal username={reply.author} />
                                    </div>
                                    <span className={`text-[9.5px] font-black shrink-0 ${
                                      isDarkMode ? 'text-zinc-400' : 'text-zinc-650'
                                    }`}>
                                      {formatRelativeTime(reply.timestamp || reply.id, reply.date)}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Reply Text Body */}
                              {reply.isSpoiler && !revealedSpoilers[reply.id] ? (
                                <div className="mt-3.5 max-w-2xl select-none">
                                  <div 
                                    onClick={() => setRevealedSpoilers(prev => ({ ...prev, [reply.id]: true }))}
                                    className="relative cursor-pointer select-none rounded-xl p-3.5 border border-white/10 dark:border-white/10 overflow-hidden group"
                                    style={{
                                      backgroundColor: isDarkMode ? 'rgba(25, 25, 25, 0.7)' : 'rgba(235, 235, 235, 0.6)',
                                      backdropFilter: 'blur(20px)',
                                      WebkitBackdropFilter: 'blur(20px)'
                                    }}
                                    title="برای مشاهده متن کلیک کنید (اسپویل)"
                                  >
                                    <div className="blur-[14px] select-none opacity-5 leading-relaxed font-black text-right dir-rtl pointer-events-none text-xs sm:text-sm">
                                      {renderCommentText(reply.text)}
                                    </div>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center bg-transparent rounded-xl">
                                      <div 
                                        className="flex items-center gap-1.5 px-3 py-1 bg-yellow-400 hover:bg-yellow-500 text-zinc-950 text-[10px] sm:text-xs font-black rounded-lg shadow-md animate-pulse"
                                        style={{ animationDuration: '4s' }}
                                      >
                                        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                                        </svg>
                                        <span>هشدار اسپویل! - برای نمایش کلیک کنید.</span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ) : (
                                <p className={`text-xs sm:text-sm text-justify leading-relaxed mt-3.5 max-w-2xl font-black ${
                                  isDarkMode ? 'text-white' : 'text-zinc-950'
                                }`}>
                                  {renderCommentText(reply.text)}
                                </p>
                              )}

                              {/* Bottom of Reply inside thread */}
                              <div className="flex flex-row justify-between items-center mt-3 select-none text-[11px] sm:text-xs w-full">
                                {/* Right side actions on reply inside thread (Likes and Dislikes) - first child in RTL = visible on the right */}
                                <div className="flex flex-row items-center gap-4">
                                  <button 
                                    onClick={() => handleLikeComment(selectedArticle.id, comment.id, reply.id)}
                                    className={`flex items-center gap-1.5 font-sans font-black pointer-events-auto transition-none ${
                                      isDarkMode ? 'text-white hover:text-white' : 'text-zinc-950 hover:text-zinc-950'
                                    }`}
                                  >
                                    <span className={`font-sans font-black pointer-events-none ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>{reply.likes}</span>
                                    <ThumbsUp className={`w-3.5 h-3.5 transition-colors shrink-0 ${reply.liked ? 'text-emerald-500 fill-emerald-500' : (isDarkMode ? 'text-white' : 'text-zinc-950')}`} />
                                  </button>

                                  <button 
                                    onClick={() => handleDislikeComment(selectedArticle.id, comment.id, reply.id)}
                                    className={`flex items-center gap-1.5 font-sans font-black pointer-events-auto transition-none ${
                                      isDarkMode ? 'text-white hover:text-white' : 'text-zinc-950 hover:text-zinc-950'
                                    }`}
                                  >
                                    <span className={`font-sans font-black pointer-events-none ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>{reply.dislikes}</span>
                                    <ThumbsDown className={`w-3.5 h-3.5 transition-colors shrink-0 ${reply.disliked ? 'text-rose-500 fill-rose-500' : (isDarkMode ? 'text-white' : 'text-zinc-950')}`} />
                                  </button>
                                </div>

                                {/* Left side actions on reply inside thread (Reply and Report) - second child in RTL = visible on the left */}
                                <div className={`flex flex-row items-center gap-4 font-black ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>
                                  <button 
                                    onClick={() => {
                                      if (!isRegistered) {
                                        setToastMessage('ابتدا وارد شوید یا ثبت نام کنید');
                                        setTimeout(() => setToastMessage(null), 3000);
                                        return;
                                      }
                                      setReplyTarget({ commentId: comment.id, replyId: reply.id, replyToName: reply.author });
                                      setReplyText('');
                                    }}
                                    className={`flex items-center gap-1 font-black transition-none cursor-pointer ${
                                      isDarkMode ? 'text-white hover:text-white' : 'text-zinc-950 hover:text-zinc-950'
                                    }`}
                                  >
                                    <CornerDownLeft className="w-3.5 h-3.5 shrink-0" />
                                    <span>پاسخ</span>
                                  </button>

                                  <button 
                                    onClick={() => {
                                      if (reply.reported) return;
                                      handleReportComment(selectedArticle.id, comment.id, reply.id);
                                    }}
                                    disabled={reply.reported}
                                    className={`flex items-center gap-1 font-black transition-none cursor-pointer ${
                                      reply.reported ? 'opacity-40 cursor-not-allowed pointer-events-none' : ''
                                    } ${
                                      isDarkMode ? 'text-white hover:text-white' : 'text-zinc-950 hover:text-zinc-950'
                                    }`}
                                  >
                                    <Flag className="w-3.5 h-3.5 shrink-0" />
                                    <span>{reply.reported ? 'گزارش شده' : 'گزارش'}</span>
                                  </button>
                                </div>
                              </div>

                              {/* Inline Reply Editor directly under nested reply */}
                              {replyTarget?.commentId === comment.id && replyTarget?.replyId === reply.id && (
                                <div className="mt-2 text-right">
                                  {renderReplyBox(comment.id, replyTarget.replyToName)}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        
        {/* Customized Report Dialog Overlay */}
        {reportingItem && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className={`w-full max-w-md rounded-3xl p-5 shadow-2xl text-right dir-rtl flex flex-col gap-3.5 animate-in slide-in-from-bottom duration-300 ${
              isDarkMode ? 'bg-[#18181b] text-white border border-zinc-800' : 'bg-white text-zinc-900 border border-zinc-200'
            }`}>
              <div className="w-12 h-1 bg-zinc-300 dark:bg-zinc-700 rounded-full mx-auto mb-1 shrink-0" />
              
              <div className="text-center mb-1 select-none bg-zinc-900 dark:bg-zinc-950 p-3 rounded-2xl">
                <p className="text-xs sm:text-sm font-extrabold text-white text-center">لطفا نوع مشکل رو انتخاب کن تا در کمترین زمان برسی و حلش کنیم</p>
              </div>

              <div className="space-y-2.5 max-h-[42vh] overflow-y-auto pr-1">
                {reportReasons.map((reason) => {
                  const isSelected = selectedReportReason === reason.id;
                  return (
                    <label
                      key={reason.id}
                      onClick={() => setSelectedReportReason(reason.id)}
                      className={`flex items-start gap-3 p-3 rounded-2xl border cursor-pointer select-none transition-all ${
                        isSelected 
                          ? (isDarkMode ? 'border-[#ffb800] bg-[#ffb800]/5 text-[#ffb800]' : 'border-[#e0a200] bg-amber-500/5 text-[#e0a200]')
                          : (isDarkMode ? 'border-zinc-800 bg-zinc-900/50 hover:bg-[#202024]' : 'border-zinc-200 bg-zinc-50 hover:bg-zinc-100/50')
                      }`}
                    >
                      <div className="pt-0.5 shrink-0">
                        <div className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center ${
                          isSelected ? (isDarkMode ? 'border-[#ffb800]' : 'border-[#e0a200]') : 'border-zinc-400'
                        }`}>
                          {isSelected && <div className={`w-1.5 h-1.5 rounded-full ${isDarkMode ? 'bg-[#ffb800]' : 'bg-[#e0a200]'}`} />}
                        </div>
                      </div>
                      <div className="flex-1">
                        <span className="text-xs font-black block mb-0.5">{reason.title}</span>
                        <span className={`text-[10.5px] leading-normal block ${isSelected ? 'text-opacity-90' : 'text-zinc-400 dark:text-zinc-500'}`}>
                          {reason.desc}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>

              <div className="flex items-center gap-3 mt-2 pr-1 select-none">
                <button
                  onClick={handleSubmitReport}
                  disabled={!selectedReportReason}
                  className="flex-1 bg-[#ffb800] hover:bg-[#e0a200] text-black text-xs font-black py-3 rounded-full transition-all active:scale-95 disabled:opacity-40 disabled:pointer-events-none"
                >
                  ثبت گزارش
                </button>
                <button
                  onClick={() => { setReportingItem(null); setSelectedReportReason(''); }}
                  className="flex-1 border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-transparent hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 text-xs font-black py-3 rounded-full transition-all active:scale-95"
                >
                  لغو
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Global Floating Toast Notifications */}
        {toastMessage && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[110] bg-zinc-900 text-white border border-white/15 dark:bg-white dark:text-zinc-900 px-5 py-3 rounded-2xl shadow-2xl text-xs font-black flex items-center gap-2 animate-in fade-in slide-in-from-bottom duration-200 select-none">
            <div className="w-2 h-2 rounded-full bg-amber-500 animate-ping shrink-0" />
            <span className="shrink-0">{toastMessage}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div 
      className={`min-h-screen pb-24 px-4 pt-6 animate-in fade-in duration-300 touch-pan-y ${isDarkMode ? 'bg-black/80 text-white' : 'bg-[#f0f2f5] text-gray-900'}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      {/* Selector Tabs matching Favorites Page style & beautifully animated */}
      <div className="relative flex gap-1 mb-5 p-1 rounded-2xl bg-zinc-950/20 dark:bg-white/5 border border-zinc-200/50 dark:border-white/10" dir="rtl">
        <button 
          onClick={() => setActiveSubTab('articles')}
          className="relative flex-grow flex-1 py-1.5 text-xs font-black transition-colors duration-200 cursor-pointer rounded-xl focus:outline-hidden"
        >
          {activeSubTab === 'articles' && (
            <motion.div 
              layoutId="activeArticlesTabBg"
              className="absolute inset-0 bg-[#ffb800] rounded-xl z-0 shadow-md shadow-[#ffb800]/25"
              transition={{ type: 'spring', stiffness: 220, damping: 23 }}
            />
          )}
          <span className={`relative z-10 transition-colors duration-200 ${activeSubTab === 'articles' ? 'text-black' : (isDarkMode ? 'text-zinc-400' : 'text-zinc-550')}`}>
            مقالات
          </span>
        </button>
        <button 
          onClick={() => setActiveSubTab('news')}
          className="relative flex-grow flex-1 py-1.5 text-xs font-black transition-colors duration-200 cursor-pointer rounded-xl focus:outline-hidden"
        >
          {activeSubTab === 'news' && (
            <motion.div 
              layoutId="activeArticlesTabBg"
              className="absolute inset-0 bg-[#ffb800] rounded-xl z-0 shadow-md shadow-[#ffb800]/25"
              transition={{ type: 'spring', stiffness: 220, damping: 23 }}
            />
          )}
          <span className={`relative z-10 transition-colors duration-200 ${activeSubTab === 'news' ? 'text-black' : (isDarkMode ? 'text-zinc-400' : 'text-zinc-550')}`}>
            اخبار سینما
          </span>
        </button>
      </div>

      <div className="w-full overflow-hidden">
        <motion.div
          animate={{ x: activeSubTab === 'articles' ? '0%' : '50%' }}
          transition={{ type: 'tween', ease: 'easeInOut', duration: 0.22 }}
          className="flex w-[200%] dir-rtl will-change-transform"
        >
          {/* Column 1: Articles */}
          <div className="w-1/2 px-1 shrink-0">
            <div className={`overflow-hidden rounded-2xl border shadow-sm ${
              isDarkMode 
                ? 'bg-white/10 border-white/[0.05] divide-y-[1.8px] divide-white/[0.18]' 
                : 'bg-white border-zinc-200/50 divide-y divide-zinc-200/80'
            }`}>
              {visibleArticlesList.map((article) => (
                <div 
                  key={article.id} 
                  onClick={() => setSelectedArticle(article)}
                  className="relative overflow-hidden p-4 flex flex-col gap-3.5 cursor-pointer transition-all hover:bg-black/[0.02] dark:hover:bg-white/[0.02] active:opacity-90 text-right dir-rtl"
                >
                  {/* Decorative Background Feature */}
                  <div 
                    className="absolute inset-0 pointer-events-none opacity-[0.08] dark:opacity-[0.15] transition-opacity"
                    style={{
                      background: `linear-gradient(135deg, ${article.glowColor}, transparent)`
                    }}
                  />
                  
                  {/* Big Image on Top */}
                  <div className="w-full h-[165px] sm:h-[210px] rounded-xl overflow-hidden shrink-0 z-10">
                    <img 
                      src={article.image} 
                      alt={article.title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Text Column Below */}
                  <div className="flex-1 flex flex-col justify-between text-right z-10 min-w-0">
                    <h3 className="font-bold text-xs sm:text-sm leading-relaxed mb-2 line-clamp-2">
                      {article.title}
                    </h3>
                    
                    <div className={`flex items-center gap-3 text-[9px] sm:text-[10px] font-bold w-max shrink-0 ${
                      isDarkMode ? 'text-zinc-400' : 'text-zinc-550'
                    }`}>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-3 h-3 text-amber-500 shrink-0" />
                        <span className="font-sans">{article.comments} دیدگاه</span>
                      </span>
                      <span className="text-zinc-300 dark:text-zinc-700 select-none">|</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-emerald-500 shrink-0" />
                        <span>{formatRelativeTime(undefined, article.date)}</span>
                      </span>
                      <span className="text-zinc-300 dark:text-zinc-700 select-none">|</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-sky-500 shrink-0" />
                        <span>۵ دقیقه</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: News */}
          <div className="w-1/2 px-1 shrink-0">
            <div className={`overflow-hidden rounded-2xl border shadow-sm ${
              isDarkMode 
                ? 'bg-white/10 border-white/[0.05] divide-y-[1.8px] divide-white/[0.18]' 
                : 'bg-white border-zinc-200/50 divide-y divide-zinc-200/80'
            }`}>
              {visibleNewsList.map((article) => (
                <div 
                  key={article.id} 
                  onClick={() => setSelectedArticle(article)}
                  className="relative overflow-hidden p-4 flex flex-col gap-3.5 cursor-pointer transition-all hover:bg-black/[0.02] dark:hover:bg-white/[0.02] active:opacity-90 text-right dir-rtl"
                >
                  {/* Decorative Background Feature */}
                  <div 
                    className="absolute inset-0 pointer-events-none opacity-[0.08] dark:opacity-[0.15] transition-opacity"
                    style={{
                      background: `linear-gradient(135deg, ${article.glowColor}, transparent)`
                    }}
                  />
                  
                  {/* Big Image on Top */}
                  <div className="w-full h-[165px] sm:h-[210px] rounded-xl overflow-hidden shrink-0 z-10">
                    <img 
                      src={article.image} 
                      alt={article.title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Text Column Below */}
                  <div className="flex-1 flex flex-col justify-between text-right z-10 min-w-0">
                    <h3 className="font-bold text-xs sm:text-sm leading-relaxed mb-2 line-clamp-2">
                      {article.title}
                    </h3>
                    
                    <div className={`flex items-center gap-3 text-[9px] sm:text-[10px] font-bold w-max shrink-0 ${
                      isDarkMode ? 'text-zinc-400' : 'text-zinc-550'
                    }`}>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-3 h-3 text-amber-500 shrink-0" />
                        <span className="font-sans">{article.comments} دیدگاه</span>
                      </span>
                      <span className="text-zinc-300 dark:text-zinc-700 select-none">|</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-emerald-500 shrink-0" />
                        <span>{formatRelativeTime(undefined, article.date)}</span>
                      </span>
                      <span className="text-zinc-300 dark:text-zinc-700 select-none">|</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-sky-500 shrink-0" />
                        <span>۵ دقیقه</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {visibleCount < currentData.length && (
        <div className="mt-6 flex justify-center">
          <button 
            onClick={handleShowMore}
            className="px-6 py-2.5 rounded-full text-sm font-medium transition-colors bg-[#ffb800]/10 text-[#ffb800] border border-[#ffb800]/30 hover:bg-[#ffb800] hover:text-black shadow-none"
          >
            مشاهده بیشتر
          </button>
        </div>
      )}
    </div>
  );
}

export default ArticlesPage;
