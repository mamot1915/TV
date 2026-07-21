import React, { useState, useEffect } from 'react';
import { Play, Download, ThumbsUp, ThumbsDown, Heart, Plus, Flag, User, X, ChevronLeft, MessageSquare, Mic, Clock, Globe, Calendar, Star, CornerDownLeft, ChevronDown, ChevronUp, CheckCircle2, Send, MessageCircle, Activity, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MediaItem } from '../types';
import { proxyImage, getBeautifulPoster, allSearchData } from '../mockData';
import { UserMedal } from './UserMedal';
import { getUserMedalTier } from '../utils/medal';

const persianToEnglishMap: Record<string, string> = {
  'شوالیه هفت پادشاهی': 'A Knight of the Seven Kingdoms',
  'تلماسه: بخش دوم': 'Dune',
  'گلادیاتور ۲': 'Gladiator',
  'خاندان اژدها': 'House of the Dragon',
  'پسران': 'The Boys',
  'ماتریکس': 'The Matrix',
  'تلقین': 'Inception',
  'میان‌ستاره‌ای': 'Interstellar',
  'شوالیه تاریکی': 'The Dark Knight',
  'بریکینگ بد': 'Breaking Bad',
  'بازی تاج و تخت': 'Game of Thrones',
  'چرنوبیل': 'Chernobyl',
  'کارآگاه حقیقی': 'True Detective',
  'پاندای کونگ‌فوکار ۴': 'Kung Fu Panda',
  'درون و بیرون ۲': 'Inside Out',
  'مرد عنکبوتی: در میان دنیای عنکبوتی': 'Spider-Man',
  'المنتال': 'Elemental',
  'حمله به تایتان': 'Attack on Titan',
  'جوجوتسو کایسن': 'Jujutsu Kaisen',
  'شیطان کش': 'Demon Slayer',
  'وان پیچ': 'One Piece',
  'برادران لیلا': 'Leilas Brothers',
  'متری شیش و نیم': 'Just 6.5',
  'جدایی نادر از سیمین': 'A Separation',
  'فروشنده': 'The Salesman',
  'سیاره زمین ۲': 'Planet Earth',
  'کیهان: ادیسه‌ای فضازمانی': 'Cosmos',
  'آخرین رقص': 'The Last Dance',
  'معلم هشت‌پای من': 'My Octopus Teacher',
  'پدرخوانده': 'The Godfather',
  'رستگاری در شاوشنک': 'The Shawshank Redemption',
  'فارست گامپ': 'Forrest Gump',
  'داستان عامه‌پسند': 'Pulp Fiction',
  'خانه داوود': 'House of David',
  'مرد عنکبوتی ۴': 'Spider-Man',
  'آواتار ۳': 'Avatar',
  'بازی مرکب': 'Squid Game',
  'انگل': 'Parasite',
  'قطار بوسان': 'Train to Busan',
  'چوکور': 'The Pit',
  'عشق ممنوع': 'Forbidden Love',
  'حریم سلطان': 'Magnificent Century',
  'مکس دیوانه: جاده خشم': 'Mad Max',
  'انتقام‌جویان: پایان بازی': 'Avengers',
  'ماشین ها': 'Cars',
  'ماشین ها ۱': 'Cars',
  'ماشین ها ۲': 'Cars',
  'ماشین ها ۳': 'Cars',
  'جوکر': 'Joker',
  'جوکر ۱': 'Joker',
  'جوکر ۲: جنون مشترک': 'Joker',
  'ونوم': 'Venom',
  'ونوم ۱': 'Venom',
  'ونوم ۲: بگذارید کارنیج بیاید': 'Venom',
  'ونوم ۳: رقص آخر': 'Venom',
  'پسر جهنمی': 'Hellboy',
  'پسر جهنمی ۱': 'Hellboy',
  'پسر جهنمی ۲: ارتش طلایی': 'Hellboy',
  'پسر جهنمی ۳ (۲۰۱۹)': 'Hellboy',
  'ددپول': 'Deadpool',
  'ددپول ۱': 'Deadpool',
  'ددپول ۲': 'Deadpool',
  'ددپول و ولورین': 'Deadpool & Wolverine',
  'مگامیند': 'Megamind',
  'ابرانیمیشن مگامیند': 'Megamind',
  'مگامیند در برابر سندیکای نابودی': 'Megamind',
  'گارفیلد': 'Garfield',
  'فیلم گارفیلد': 'Garfield',
  'فیلم گارفیلد (۲۰۲۴)': 'Garfield',
  'گارفیلد ۱': 'Garfield',
  'گارفیلد ۲': 'Garfield',
  'جان ویک ۴': 'John Wick',
  'جان ویک': 'John Wick',
  'یو‌اف‌سی: یان خلاف فیگوردو': 'UFC Yan vs Figueiredo',
  'یو‌اف‌سی: کاوینگتون خلاف باکلی': 'UFC Covington vs Buckley',
  'حتی موش ها هم متعلق به بهشت هستند': 'Even Mice Belong in Heaven',
  'شیادان (SAHTEKARLAR)': 'Sahtekarlar',
  'شهر غریب (UZAK SEHIR)': 'Uzak Sehir',
  'مارکوپولو (سریال جدید)': 'Marco Polo',
};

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
  stickers?: string[];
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
  stickers?: string[];
}

const toPersianNumber = (num: number | string): string => {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return num.toString().replace(/\d/g, (x) => persianDigits[parseInt(x)]);
};

const formatRelativeTime = (timeVal: string | number | undefined, fallbackDate?: string): string => {
  if (!timeVal) return fallbackDate || 'لحظاتی پیش';
  let timestamp = 0;
  if (typeof timeVal === 'number') {
    timestamp = timeVal;
  } else {
    if (!isNaN(Number(timeVal))) {
      timestamp = Number(timeVal);
    } else if (timeVal.startsWith('c_') || timeVal.startsWith('r_')) {
      const parts = timeVal.split('_');
      if (parts[2] && !isNaN(Number(parts[2]))) {
        timestamp = Number(parts[2]);
      } else if (parts[1] && !isNaN(Number(parts[1]))) {
        timestamp = Number(parts[1]);
      }
    }
  }

  if (!timestamp) return fallbackDate || 'لحظاتی پیش';

  const diffMs = Date.now() - timestamp;
  const diffSec = Math.floor(diffMs / 1000);

  if (diffSec < 60) {
    return 'لحظاتی پیش';
  }

  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) {
    return `${toPersianNumber(diffMin)} دقیقه پیش`;
  }

  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) {
    return `${toPersianNumber(diffHour)} ساعت پیش`;
  }

  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 30) {
    return `${toPersianNumber(diffDay)} روز پیش`;
  }

  const diffMonth = Math.floor(diffDay / 30);
  if (diffMonth < 12) {
    return `${toPersianNumber(diffMonth)} ماه پیش`;
  }

  const diffYear = Math.floor(diffMonth / 12);
  return `${toPersianNumber(diffYear)} سال پیش`;
};

function getCleanEnglishTitle(item: any): string {
  let text = item.englishTitle || '';
  if (!text) {
    const mapped = persianToEnglishMap[item.title];
    if (mapped) {
      text = mapped;
    } else {
      const match = item.title.match(/\(([^)]+)\)/);
      if (match && /^[a-zA-Z\s\d]+$/.test(match[1])) {
        text = match[1];
      } else {
        text = `Movie ${item.id}`;
      }
    }
  }
  
  text = text.replace(/\b(19|20)\d{2}\b/g, '');
  text = text.replace(/\b(i{1,3}|iv|v|vi{1,3}|ix|x)\b/gi, '');
  text = text.replace(/\b\d+\b/g, '');
  text = text.replace(/[().\-:]/g, ' ');
  text = text.replace(/\s+/g, ' ').trim();

  return text;
}

export function MediaDetailPage({ 
  item, 
  onClose, 
  isDarkMode, 
  favorites,
  toggleFavorite,
  likes,
  toggleLike,
  dislikes,
  toggleDislike,
  onPersonClick,
  onItemClick,
  onGenreClick,
  onCountryClick,
  addToWatched
}: { 
  item: any, 
  onClose: () => void, 
  isDarkMode: boolean, 
  favorites: MediaItem[],
  toggleFavorite: (item: any) => void,
  likes: Record<string, { count: number, liked: boolean }>,
  toggleLike: (id: string | number, defaultCount?: number) => void,
  dislikes: Record<string, { count: number, disliked: boolean }>,
  toggleDislike: (id: string | number, defaultCount?: number) => void,
  onPersonClick: (person: any) => void,
  onItemClick: (item: any) => void,
  onGenreClick?: (genre: string) => void,
  onCountryClick?: (country: string) => void,
  addToWatched: (item: any) => void
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [expandedReplies, setExpandedReplies] = useState<Record<string, boolean>>({});
  
  // Comments state matching ArticlesPage exactly but using media keys
  const [commentsState, setCommentsState] = useState<Record<number, CommentItem[]>>(() => {
    const saved = localStorage.getItem('media_comments_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return {};
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [replyTarget, setReplyTarget] = useState<{ commentId: string; replyId?: string; replyToName: string } | null>(null);
  const [replyText, setReplyText] = useState('');
  const [showReplyStickersBox, setShowReplyStickersBox] = useState(false);
  const [isReplySpoilerActive, setIsReplySpoilerActive] = useState(false);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'popular'>('newest');
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [reportingItem, setReportingItem] = useState<{ mediaId: number; commentId: string; replyId?: string } | null>(null);
  const [selectedReportReason, setSelectedReportReason] = useState<string>('');

  const getMediaComments = (mediaId: number): CommentItem[] => {
    if (commentsState[mediaId]) {
      return commentsState[mediaId];
    }
    // Return high-fidelity default comments for this item
    return [
      {
        id: `c_${mediaId}_1`,
        author: 'علی محمدی',
        text: 'واقعا سریال فوق العاده ای بود. بازی برایان کرانستون شاهکار بود.',
        date: '۲ روز پیش',
        likes: 145,
        dislikes: 2,
        timestamp: Date.now() - 2 * 24 * 60 * 60 * 1000,
        replies: []
      },
      {
        id: `c_${mediaId}_2`,
        author: 'سارا احمدی',
        text: 'فصل اولش یکم کند بود ولی از فصل دوم به بعد عالی شد.',
        date: '۱ هفته پیش',
        likes: 89,
        dislikes: 12,
        timestamp: Date.now() - 7 * 24 * 60 * 60 * 1000,
        replies: []
      },
      {
        id: `c_${mediaId}_3`,
        author: 'رضا کریمی',
        text: 'بهترین سریالی که تا حالا دیدم. حتما پیشنهاد میکنم.',
        date: '۱ ماه پیش',
        likes: 320,
        dislikes: 5,
        timestamp: Date.now() - 30 * 24 * 60 * 60 * 1000,
        replies: []
      }
    ];
  };

  const toEnglishNumber = (str: string): string => {
    const p2e: Record<string, string> = {
      '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4',
      '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9'
    };
    return str.replace(/[۰-۹]/g, d => p2e[d] || d);
  };

  const getTimestampValue = (cItem: CommentItem | Reply): number => {
    if (cItem.timestamp) return cItem.timestamp;
    
    if (cItem.date) {
      const engDate = toEnglishNumber(cItem.date);
      const matchNum = engDate.match(/\d+/);
      const val = matchNum ? parseInt(matchNum[0], 10) : 1;
      
      if (cItem.date.includes('لحظاتی')) {
        return Date.now();
      } else if (cItem.date.includes('دقیقه')) {
        return Date.now() - val * 60 * 1000;
      } else if (cItem.date.includes('ساعت')) {
        return Date.now() - val * 60 * 60 * 1000;
      } else if (cItem.date.includes('روز')) {
        return Date.now() - val * 24 * 60 * 60 * 1000;
      } else if (cItem.date.includes('هفته')) {
        return Date.now() - val * 7 * 24 * 60 * 60 * 1000;
      } else if (cItem.date.includes('ماه')) {
        return Date.now() - val * 30 * 24 * 60 * 60 * 1000;
      } else if (cItem.date.includes('سال')) {
        return Date.now() - val * 365 * 24 * 60 * 60 * 1000;
      }
    }

    if (cItem.id.startsWith('c_') || cItem.id.startsWith('r_')) {
      const parts = cItem.id.split('_');
      if (parts[2] && !isNaN(Number(parts[2])) && Number(parts[2]) > 1000000) {
        return Number(parts[2]);
      } else if (parts[1] && !isNaN(Number(parts[1])) && Number(parts[1]) > 1000000) {
        return Number(parts[1]);
      }
    }
    return Date.now();
  };

  const getSortedComments = (mediaId: number): CommentItem[] => {
    const rawComments = [...getMediaComments(mediaId)];
    return rawComments.sort((a, b) => {
      if (sortBy === 'newest') {
        return getTimestampValue(b) - getTimestampValue(a);
      } else if (sortBy === 'oldest') {
        return getTimestampValue(a) - getTimestampValue(b);
      } else if (sortBy === 'popular') {
        return (b.likes || 0) - (a.likes || 0);
      }
      return 0;
    });
  };

  const saveMediaComments = (newComments: Record<number, CommentItem[]>) => {
    setCommentsState(newComments);
    localStorage.setItem('media_comments_v2', JSON.stringify(newComments));
  };

  const getTotalCommentsCount = (mediaId: number): number => {
    const list = getMediaComments(mediaId);
    let count = list.length;
    list.forEach(c => {
      if (c.replies) {
        count += c.replies.length;
      }
    });
    return count;
  };

  const handleLikeComment = (mediaId: number, commentId: string, replyId?: string) => {
    if (!isRegistered) {
      setToastMessage('ابتدا وارد شوید یا ثبت نام کنید');
      setTimeout(() => setToastMessage(null), 3000);
      return;
    }
    const list = [...getMediaComments(mediaId)];
    const commentIndex = list.findIndex(c => c.id === commentId);
    if (commentIndex === -1) return;

    if (replyId) {
      if (!list[commentIndex].replies) list[commentIndex].replies = [];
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
    saveMediaComments({ ...commentsState, [mediaId]: list });
  };

  const handleDislikeComment = (mediaId: number, commentId: string, replyId?: string) => {
    if (!isRegistered) {
      setToastMessage('ابتدا وارد شوید یا ثبت نام کنید');
      setTimeout(() => setToastMessage(null), 3000);
      return;
    }
    const list = [...getMediaComments(mediaId)];
    const commentIndex = list.findIndex(c => c.id === commentId);
    if (commentIndex === -1) return;

    if (replyId) {
      if (!list[commentIndex].replies) list[commentIndex].replies = [];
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
    saveMediaComments({ ...commentsState, [mediaId]: list });
  };

  const handleReportComment = (mediaId: number, commentId: string, replyId?: string) => {
    if (!isRegistered) {
      setToastMessage('ابتدا وارد شوید یا ثبت نام کنید');
      setTimeout(() => setToastMessage(null), 3000);
      return;
    }
    setReportingItem({ mediaId, commentId, replyId });
    setSelectedReportReason('');
  };

  const handleSubmitReport = () => {
    if (!reportingItem) return;
    const { mediaId, commentId, replyId } = reportingItem;
    const list = [...getMediaComments(mediaId)];
    const commentIndex = list.findIndex(c => c.id === commentId);
    if (commentIndex !== -1) {
      if (replyId) {
        if (!list[commentIndex].replies) list[commentIndex].replies = [];
        const replyIndex = list[commentIndex].replies.findIndex(r => r.id === replyId);
        if (replyIndex !== -1) {
          list[commentIndex].replies[replyIndex].reported = true;
        }
      } else {
        list[commentIndex].reported = true;
      }
    }
    saveMediaComments({ ...commentsState, [mediaId]: list });
    setReportingItem(null);
    setSelectedReportReason('');
    
    setToastMessage('گزارش ثبت شد');
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handlePostComment = (mediaId: number) => {
    if (!commentText.trim() && commentStickers.length === 0) return;
    const authorName = userName || 'کاربر عضو شده';
    
    const hasSpoiler = commentText.includes('[اسپویلر]') || commentText.includes('[/اسپویلر]') || isSpoilerActive;

    const newComment: CommentItem = {
      id: `c_${mediaId}_${Date.now()}`,
      author: authorName,
      text: commentText,
      date: 'لحظاتی پیش',
      likes: 0,
      dislikes: 0,
      timestamp: Date.now(),
      replies: [],
      isSpoiler: hasSpoiler,
      stickers: commentStickers.length > 0 ? [...commentStickers] : undefined
    };
    const list = [newComment, ...getMediaComments(mediaId)];
    saveMediaComments({ ...commentsState, [mediaId]: list });

    const savedCount = localStorage.getItem('user_comments_count');
    const isReg = localStorage.getItem('userRegistered') === 'true';
    const currentCount = savedCount ? parseInt(savedCount, 10) : (isReg ? 12 : 0);
    localStorage.setItem('user_comments_count', (currentCount + 1).toString());
    window.dispatchEvent(new Event('commentsUpdated'));

    setCommentText('');
    setIsSpoilerActive(false);
    setCommentStickers([]);
  };

  const handlePostReply = (mediaId: number, commentId: string, replyToName: string, forceSpoiler: boolean = false) => {
    if (!replyText.trim() && replyStickers.length === 0) return;
    const authorName = userName || 'کاربر عضو شده';

    const hasSpoiler = forceSpoiler || replyText.includes('[اسپویلر]') || replyText.includes('[/اسپویلر]');

    const newReply: Reply = {
      id: `r_${mediaId}_${Date.now()}`,
      author: authorName,
      text: replyText,
      date: 'لحظاتی پیش',
      replyTo: replyToName,
      likes: 0,
      dislikes: 0,
      timestamp: Date.now(),
      isSpoiler: hasSpoiler,
      stickers: replyStickers.length > 0 ? [...replyStickers] : undefined
    };

    const list = [...getMediaComments(mediaId)];
    const commentIndex = list.findIndex(c => c.id === commentId);
    if (commentIndex !== -1) {
      const commentObj = list[commentIndex];
      if (!commentObj.replies) commentObj.replies = [];
      
      const targetReplyId = replyTarget?.replyId;
      if (targetReplyId) {
        const replyIndex = commentObj.replies.findIndex(r => r.id === targetReplyId);
        if (replyIndex !== -1) {
          let insertIndex = replyIndex + 1;
          const targetReply = commentObj.replies[replyIndex];
          const subThreadAuthors = new Set<string>([targetReply.author]);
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
    saveMediaComments({ ...commentsState, [mediaId]: list });

    const savedCount = localStorage.getItem('user_comments_count');
    const isReg = localStorage.getItem('userRegistered') === 'true';
    const currentCount = savedCount ? parseInt(savedCount, 10) : (isReg ? 12 : 0);
    localStorage.setItem('user_comments_count', (currentCount + 1).toString());
    window.dispatchEvent(new Event('commentsUpdated'));

    setReplyText('');
    setReplyTarget(null);
    setShowReplyStickersBox(false);
    setIsReplySpoilerActive(false);
    setReplyStickers([]);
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

        {/* Selected reply stickers preview */}
        {replyStickers.length > 0 && (
          <div className="flex flex-wrap gap-3 mt-2 px-1 text-right dir-rtl select-none">
            {replyStickers.map((sid, idx) => {
              const st = STICKERS.find(s => s.id === sid);
              if (!st) return null;
              return (
                <div key={idx} className="relative group flex items-center p-1 rounded-xl transition-all hover:scale-105">
                  <img src={st.url} alt={st.name} className="w-9 h-9 object-contain bg-transparent border-0" referrerPolicy="no-referrer" />
                  <button
                    type="button"
                    className="absolute -top-1.5 -left-1.5 w-4.5 h-4.5 bg-rose-600/90 text-white rounded-full flex items-center justify-center font-extrabold text-[10px] cursor-pointer hover:bg-rose-700 transition"
                    onClick={() => setReplyStickers(prev => prev.filter((_, i) => i !== idx))}
                    title="حذف"
                  >
                    ×
                  </button>
                </div>
              );
            })}
          </div>
        )}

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
              onClick={() => handlePostReply(item.id, commentId, replyToName, isReplySpoilerActive)}
              disabled={!replyText.trim() && replyStickers.length === 0}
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
                setReplyStickers([]);
              }}
              className="bg-white text-black hover:bg-zinc-100 border border-zinc-250/20 text-xs font-black px-3.5 py-1.5 rounded-lg transition-all active:scale-95 cursor-pointer whitespace-nowrap"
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
                      setReplyStickers(prev => [...prev, st.id]);
                      setShowReplyStickersBox(false);
                    }}
                    className={`p-1.5 rounded-xl border transition-all hover:scale-105 active:scale-95 flex items-center justify-center shrink-0 ${isDarkMode ? 'border-white/5 bg-transparent hover:bg-white/5' : 'border-zinc-300 bg-transparent hover:bg-black/5'}`}
                    title={st.name}
                  >
                    <img src={st.url} alt={st.name} className="w-8 h-8 object-contain bg-transparent" referrerPolicy="no-referrer" />
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>
    );
  };

  const [revealedSpoilers, setRevealedSpoilers] = useState<Record<string, boolean>>({});
  const [isSpoilerActive, setIsSpoilerActive] = useState(false);
  const [showStickersBox, setShowStickersBox] = useState(false);
  const [commentStickers, setCommentStickers] = useState<string[]>([]);
  const [replyStickers, setReplyStickers] = useState<string[]>([]);
  const [userScore, setUserScore] = useState<number | null>(null);
  const [isRatingSubmitted, setIsRatingSubmitted] = useState<boolean>(false);
  const [totalCount, setTotalCount] = useState<number>(1420);
  const [avgRating, setAvgRating] = useState<number>(8.4);
  const [userRating, setUserRating] = useState<number>(0);
  const [hasCommented, setHasCommented] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);

  // User Auth status state
  const [isRegistered, setIsRegistered] = useState(() => {
    return localStorage.getItem('userRegistered') === 'true';
  });
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem('user_profile_name') || localStorage.getItem('userName') || '';
  });
  const [userPurchasedStickers, setUserPurchasedStickers] = useState<string[]>([]);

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
  }, []);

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
  const [selectedReportOption, setSelectedReportOption] = useState<string | null>(null);
  const [reportSuccess, setReportSuccess] = useState(false);
  const [reportText, setReportText] = useState('');
  const [downloadPopupState, setDownloadPopupState] = useState<{
    isOpen: boolean;
    mode: 'download' | 'watch';
    step: 'season' | 'language' | 'quality' | 'episode';
    season: number | null;
    language: 'dubbed' | 'subtitled' | null;
    quality: string | null;
  }>({
    isOpen: false,
    mode: 'download',
    step: 'season',
    season: null,
    language: null,
    quality: null
  });

  useEffect(() => {
    const event = new CustomEvent('downloadPopupToggle', { detail: { isOpen: downloadPopupState.isOpen } });
    window.dispatchEvent(event);
    
    if (downloadPopupState.isOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }

    return () => {
      window.dispatchEvent(new CustomEvent('downloadPopupToggle', { detail: { isOpen: false } }));
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [downloadPopupState.isOpen]);

  // Popstate history is managed centrally in App.tsx

  // Use mock data for now, merging with item
  const detail = {
    title: item.title,
    englishTitle: getCleanEnglishTitle(item),
    coverImage: getBeautifulPoster(item.title, true),
    posterImage: getBeautifulPoster(item.title),
    genres: ['اکشن', 'علمی-تخیلی', 'کمدی', 'درام', 'هیجان‌انگیز'],
    synopsis: 'داستان سریال درباره یک معلم شیمی میانسال است که متوجه می شود که دارای سرطان ریه است و باید برای تامین آینده خانواده اش دست به تولید و پخش شیشه بزند. این تصمیم او را وارد دنیای خطرناک کارتل های مواد مخدر می کند',
    ageRating: item.id % 2 === 0 ? 'R' : 'PG-13',
    duration: `${100 + (item.id % 50)}m`,
    qualities: ['1080p', '720p', '480p'],
    countries: item.id % 3 === 0 ? 'آمریکا، انگلیس' : 'آمریکا، آلمان',
    year: item.year || '2026',
    imdb: { score: (9.5 - (item.id % 2)).toFixed(1), votes: '2.5m' },
    metacritic: { score: (8.7 - (item.id % 2)).toFixed(1), userScore: '9.4' },
    rottenTomatoes: { critics: `${97 - (item.id % 10)}%`, audience: '96%' },
    isSeries: item.isSeries ?? (item.id % 2 === 0),
    seriesStatus: 'به پایان رسیده',
    top250: 'رتبه ۱ در ۲۵۰ سریال برتر',
    cast: [
      { name: 'برایان کرانستون', role: 'بازیگر', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300' },
      { name: 'آرون پال', role: 'بازیگر', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300' },
      { name: 'وینس گیلیگان', role: 'کارگردان', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300' },
      { name: 'آنا گان', role: 'بازیگر', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300' },
      { name: 'دین نوریس', role: 'بازیگر', image: 'https://images.unsplash.com/photo-1504257404768-a4290f9689b0?q=80&w=300' },
    ],
    similar: (allSearchData && allSearchData.length > 0)
      ? allSearchData
          .filter(x => x.id !== item.id)
          .slice(0, 10)
          .map((x, idx) => ({
            ...x,
            image: x.image || getBeautifulPoster(x.title),
            rating: x.rating || (8.5 - (idx % 3) * 0.4).toFixed(1)
          }))
      : [
          { id: 201, title: 'فیلم مشابه ۱', image: getBeautifulPoster(item.title + ' ۱'), rating: '8.5' },
          { id: 202, title: 'فیلم مشابه ۲', image: getBeautifulPoster(item.title + ' ۲'), rating: '7.9' },
          { id: 203, title: 'فیلم مشابه ۳', image: getBeautifulPoster(item.title + ' ۳'), rating: '9.1' },
          { id: 204, title: 'فیلم مشابه ۴', image: getBeautifulPoster(item.title + ' ۴'), rating: '6.8' },
        ],
    comments: getMediaComments(item.id)
  };

  const isFav = favorites.some(f => f.id === item.id);

  useEffect(() => {
    // Automatically add to watched/visited list when entering the page
    addToWatched({
      ...item,
      image: item.image || getBeautifulPoster(item.title)
    });
  }, [item.id]);
  const itemLikes = likes[String(item.id)] || { count: 2500, liked: false };
  const itemDislikes = dislikes[String(item.id)] || { count: 120, disliked: false };

  useEffect(() => {
    const itemId = item.id;
    const baseImdb = parseFloat(detail.imdb.score) || 8.4;
    const saved = localStorage.getItem(`user_score_media_${itemId}`);
    const userVal = saved ? parseInt(saved, 10) : null;
    const submitted = localStorage.getItem(`user_score_submitted_media_${itemId}`) === 'true';
    
    const baseCount = 1420 + ((itemId % 73) * 45);
    const hasRated = submitted && userVal !== null;
    const currentCount = baseCount + (hasRated ? 1 : 0);
    const currentAvg = hasRated 
      ? ((baseImdb * baseCount) + userVal) / (baseCount + 1)
      : baseImdb;

    setUserScore(userVal);
    setIsRatingSubmitted(submitted);
    setTotalCount(currentCount);
    setAvgRating(currentAvg);
  }, [item.id, detail.imdb.score]);

  const handleRate = (num: number) => {
    if (isRatingSubmitted) return;
    setUserScore(num);
  };

  const handleSubmitRate = () => {
    if (userScore === null || isRatingSubmitted) return;
    const itemId = item.id;
    const baseImdb = parseFloat(detail.imdb.score) || 8.4;
    const baseCount = 1420 + ((itemId % 73) * 45);
    
    localStorage.setItem(`user_score_media_${itemId}`, String(userScore));
    localStorage.setItem(`user_score_submitted_media_${itemId}`, 'true');
    setIsRatingSubmitted(true);

    const currentRatings = parseInt(localStorage.getItem('user_ratings_count') || '15', 10);
    localStorage.setItem('user_ratings_count', String(currentRatings + 1));
    window.dispatchEvent(new Event('medalUpdated'));
    
    const newCount = baseCount + 1;
    const newAvg = ((baseImdb * baseCount) + userScore) / newCount;
    setTotalCount(newCount);
    setAvgRating(newAvg);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`fixed inset-0 z-[60] w-full max-w-md mx-auto overflow-y-auto ${isDarkMode ? 'bg-[#141414] text-white' : 'bg-[#f0f2f5] text-gray-900'}`}
      dir="rtl"
    >
      {/* Back Sticky Tab Controls */}
      <div className="sticky top-0 z-40 flex items-center justify-between p-4 bg-transparent pointer-events-none h-14">
      </div>

      {/* Hero Section */}
      <div className="relative w-full h-[40vh] min-h-[250px] -mt-16">
        <img 
          src={detail.coverImage} 
          alt={detail.title} 
          className="w-full h-full object-cover" 
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.src = detail.posterImage;
          }}
        />
        
        {/* Soft fading Bottom Shadow that runs seamlessly up with an ultra-soft, smooth gradient transition to prevent any visible lines or sharp cutoffs */}
        <div className={`absolute bottom-0 left-0 right-0 h-[72px] bg-gradient-to-t ${isDarkMode ? 'from-[#141414] via-[#141414]/35 via-[#141414]/10 to-transparent' : 'from-[#f0f2f5] via-[#f0f2f5]/35 via-[#f0f2f5]/10 to-transparent'} pointer-events-none`} />
      </div>

      {/* Content Section */}
      <div className="relative z-10 px-4 -mt-24 pb-24 flex flex-col items-center">
        {/* Poster (Centered) */}
        <div className="relative w-[120px] aspect-[2/3] rounded-lg overflow-hidden shadow-2xl border-2 border-white/10 mb-4 mx-auto shrink-0">
          <img src={detail.posterImage} alt={detail.title} className="w-full h-full object-cover movie-poster" referrerPolicy="no-referrer" />
          {/* Play Trailer Button */}
          <div className="absolute inset-0 bg-black/25 flex items-center justify-center pointer-events-auto cursor-pointer group" onClick={() => setIsTrailerOpen(true)}>
            <div className="w-11 h-11 rounded-full bg-[#ffb800]/85 backdrop-blur-md flex items-center justify-center group-hover:bg-[#ffb800] group-hover:scale-105 transition-all shadow-lg shadow-[#ffb800]/30">
              <Play className="w-5 h-5 text-black ml-0.5 fill-current" />
            </div>
          </div>
        </div>

        {/* Title */}
        <h1 className={`text-xl md:text-2xl font-extrabold mb-1 text-center drop-shadow-lg leading-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          {detail.title}
        </h1>
        
        {/* English Title */}
        <h2 className={`text-xs md:text-sm mb-6 text-center font-medium tracking-wide ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} dir="ltr">
          {detail.englishTitle}
        </h2>

        {/* Action Buttons Row */}
        <div className="flex items-center justify-center gap-3 w-full mb-6 max-w-md">
          <button onClick={() => toggleFavorite(item)} className={`p-2.5 rounded-xl transition-colors shadow-sm ${isFav ? 'bg-red-500 text-white' : (isDarkMode ? 'bg-red-500/20 hover:bg-red-500/30 text-red-500' : 'bg-red-500/10 hover:bg-red-500/20 text-red-600')}`}>
            <Heart className={`w-5 h-5 ${isFav ? 'fill-current' : ''}`} />
          </button>
          <button 
            onClick={() => {
              setIsReportOpen(true);
              setReportSuccess(false);
              setSelectedReportOption(null);
              setReportText('');
            }}
            className={`p-2.5 rounded-xl transition-colors shadow-sm ${isDarkMode ? 'bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-500' : 'bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-600'}`}
          >
            <Flag className="w-5 h-5" />
          </button>
          <button 
            onClick={() => {
              addToWatched(detail);
              setDownloadPopupState(prev => ({ ...prev, isOpen: true, mode: 'download', step: detail.isSeries ? 'season' : 'language' }));
            }}
            className="flex-1 flex items-center justify-center gap-2 bg-[#ffb800] hover:bg-[#e0a200] text-black py-2.5 rounded-xl font-black text-sm transition-all shadow-lg shadow-[#ffb800]/20 hover:scale-[1.02] active:scale-95"
          >
            <Download className="w-5 h-5 text-black" />
            دانلود و تماشا
          </button>
        </div>

        {/* Metadata Row */}
        <div className={`grid grid-cols-5 gap-1 w-full max-w-md mb-4 p-2 rounded-xl border ${isDarkMode ? 'bg-white/10 border-white/[0.08] text-white' : 'bg-white border-gray-200 text-gray-900'}`} dir="rtl">
          {detail.isSeries ? (
            <>
              {/* 1. Status (Far Right) */}
              <div className="flex flex-col items-center justify-center p-1 text-center">
                <Activity className="w-3.5 h-3.5 text-[#ffb800] mb-1 stroke-[2.5]" />
                <span className={`text-[8.5px] font-bold ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} whitespace-nowrap`}>وضعیت</span>
                <span 
                  className={`text-[8.5px] font-extrabold mt-0.5 ${isDarkMode ? 'text-white' : 'text-gray-900'} whitespace-nowrap truncate max-w-[65px]`}
                  title={(() => {
                    const statuses = ['درحال پخش', 'پایان یافته', 'لغو شده', 'تمدید شده'];
                    return statuses[item.id % statuses.length];
                  })()}
                >
                  {(() => {
                    const statuses = ['درحال پخش', 'پایان یافته', 'لغو شده', 'تمدید شده'];
                    return statuses[item.id % statuses.length];
                  })()}
                </span>
              </div>

              {/* 2. IMDb Score */}
              <div className={`flex flex-col items-center justify-center p-1 text-center font-vazirmatn border-r border-dashed ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
                <div className="h-4 flex items-center justify-center mb-1">
                  <span className="text-[#ffb800] font-black text-[9px] leading-none">IMDb</span>
                </div>
                <span className={`text-[8.5px] font-bold ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} whitespace-nowrap`}>امتیاز</span>
                <span className={`text-[9px] font-extrabold mt-0.5 ${isDarkMode ? 'text-white' : 'text-gray-900'} whitespace-nowrap`}>{detail.imdb.score}</span>
              </div>

              {/* 3. Dubbed */}
              <div className={`flex flex-col items-center justify-center p-1 text-center border-r border-dashed ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
                <Mic className="w-3.5 h-3.5 text-[#ffb800] mb-1 stroke-[2.5]" />
                <span className={`text-[8.5px] font-bold ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} whitespace-nowrap`}>دوبله</span>
                <span className={`text-[9px] font-extrabold mt-0.5 ${isDarkMode ? 'text-white' : 'text-gray-900'} whitespace-nowrap`}>
                  {item.isDubbed || item.id % 2 === 0 ? 'دارد' : 'ندارد'}
                </span>
              </div>

              {/* 4. Product */}
              <div className={`flex flex-col items-center justify-center p-1 text-center border-r border-dashed ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
                <Globe className="w-3.5 h-3.5 text-[#ffb800] mb-1 stroke-[2.5]" />
                <span className={`text-[8.5px] font-bold ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} whitespace-nowrap`}>محصول</span>
                <span 
                  title={detail.countries}
                  className={`text-[8.5px] font-extrabold mt-0.5 max-w-[50px] truncate whitespace-nowrap block text-center leading-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}
                >
                  {detail.countries}
                </span>
              </div>

              {/* 5. Production Year */}
              <div className={`flex flex-col items-center justify-center p-1 text-center border-r border-dashed ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
                <Calendar className="w-3.5 h-3.5 text-[#ffb800] mb-1 stroke-[2.5]" />
                <span className={`text-[8.5px] font-bold ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} whitespace-nowrap`}>سال تولید</span>
                <span className={`text-[9px] font-extrabold mt-0.5 ${isDarkMode ? 'text-white' : 'text-gray-900'} whitespace-nowrap`} dir="ltr">
                  {parseInt(detail.year) || 2020} - {(parseInt(detail.year) || 2020) + 4}
                </span>
              </div>
            </>
          ) : (
            <>
              {/* 1. IMDb Score */}
              <div className="flex flex-col items-center justify-center p-1 text-center font-vazirmatn">
                <div className="h-4 flex items-center justify-center mb-1">
                  <span className="text-[#ffb800] font-black text-[9px] leading-none">IMDb</span>
                </div>
                <span className={`text-[8.5px] font-bold ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} whitespace-nowrap`}>امتیاز</span>
                <span className={`text-[9px] font-extrabold mt-0.5 ${isDarkMode ? 'text-white' : 'text-gray-900'} whitespace-nowrap`}>{detail.imdb.score}</span>
              </div>

              {/* 2. Dubbed */}
              <div className={`flex flex-col items-center justify-center p-1 text-center border-r border-dashed ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
                <Mic className="w-3.5 h-3.5 text-[#ffb800] mb-1 stroke-[2.5]" />
                <span className={`text-[8.5px] font-bold ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} whitespace-nowrap`}>دوبله</span>
                <span className={`text-[9px] font-extrabold mt-0.5 ${isDarkMode ? 'text-white' : 'text-gray-900'} whitespace-nowrap`}>
                  {item.isDubbed || item.id % 2 === 0 ? 'دارد' : 'ندارد'}
                </span>
              </div>

              {/* 3. Duration */}
              <div className={`flex flex-col items-center justify-center p-1 text-center border-r border-dashed ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
                <Clock className="w-3.5 h-3.5 text-[#ffb800] mb-1 stroke-[2.5]" />
                <span className={`text-[8.5px] font-bold ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} whitespace-nowrap`}>زمان</span>
                <span className={`text-[9px] font-extrabold mt-0.5 ${isDarkMode ? 'text-white' : 'text-gray-900'} whitespace-nowrap`}>
                  {(parseInt(detail.duration) || 120)} دقیقه
                </span>
              </div>

              {/* 4. Product */}
              <div className={`flex flex-col items-center justify-center p-1 text-center border-r border-dashed ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
                <Globe className="w-3.5 h-3.5 text-[#ffb800] mb-1 stroke-[2.5]" />
                <span className={`text-[8.5px] font-bold ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} whitespace-nowrap`}>محصول</span>
                <span 
                  title={detail.countries}
                  className={`text-[8.5px] font-extrabold mt-0.5 max-w-[50px] truncate whitespace-nowrap block text-center leading-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}
                >
                  {detail.countries}
                </span>
              </div>

              {/* 5. Production Year */}
              <div className={`flex flex-col items-center justify-center p-1 text-center border-r border-dashed ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
                <Calendar className="w-3.5 h-3.5 text-[#ffb800] mb-1 stroke-[2.5]" />
                <span className={`text-[8.5px] font-bold ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} whitespace-nowrap`}>سال تولید</span>
                <span className={`text-[9px] font-extrabold mt-0.5 ${isDarkMode ? 'text-white' : 'text-gray-900'} whitespace-nowrap`}>
                  {detail.year}
                </span>
              </div>
            </>
          )}
        </div>

        {/* Genres */}
        <div className="w-full max-w-md overflow-x-auto whitespace-nowrap mb-6 flex gap-1.5 py-1 [&::-webkit-scrollbar]:hidden snap-x justify-start md:justify-center" style={{ scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch' }}>
          {detail.genres.map((genre, index) => (
            <span 
              key={index} 
              onClick={(e) => {
                e.stopPropagation();
                onGenreClick?.(genre);
              }}
              className={`inline-block px-3 py-1.5 rounded-full border text-xs font-bold cursor-pointer transition-colors shrink-0 snap-start ${isDarkMode ? 'bg-white/10 border-white/[0.08] text-gray-300 hover:border-[#ffb800] hover:text-[#ffb800]' : 'bg-white border-gray-200 text-gray-700 hover:border-[#ffb800] hover:text-[#ffb800]'}`}
            >
              {genre}
            </span>
          ))}
        </div>

        {/* Synopsis Box */}
        <div 
          onClick={() => setIsExpanded(!isExpanded)}
          className={`w-full max-w-md p-4 rounded-xl border mb-6 cursor-pointer select-none transition-colors duration-200 ${
            isDarkMode 
              ? 'bg-white/10 border-white/[0.08] hover:bg-white/15' 
              : 'bg-white border-gray-200 hover:bg-gray-50'
          }`}
        >
          <h3 className={`text-sm font-bold mb-2 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            خلاصه داستان
          </h3>
          <p className={`text-xs md:text-sm text-right leading-loose ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            {isExpanded ? `${detail.synopsis}. ` : `${detail.synopsis.substring(0, 110)}... `}
            <span className="text-[#eab308] hover:text-[#ca8a04] font-bold transition-colors inline-block mr-1">
              {isExpanded ? 'کمتر' : 'بیشتر'}
            </span>
          </p>
        </div>

        {/* Rating Box Container (Replaced Like/Dislike) */}
        <div className={`w-full max-w-md flex flex-col p-4 border shadow-sm mb-6 rounded-xl ${isDarkMode ? 'bg-white/10 border-white/[0.08]' : 'bg-white border-gray-200'}`}>
          <div className="flex justify-between items-center mb-3 text-xs font-bold leading-none">
            <div className="flex items-center gap-1">
              <span className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>امتیاز کاربران:</span>
              <span className={`text-[#eab308] font-black ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{avgRating.toFixed(1)} از 10</span>
              <span className="text-[10px] text-gray-400 font-normal">({totalCount.toLocaleString('en-US')} رای)</span>
            </div>
            <div className="flex items-center gap-1">
              <span className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>امتیاز شما:</span>
              {userScore ? (
                <span className="text-white bg-zinc-800 dark:bg-white/10 px-1.5 py-0.5 rounded font-black">{userScore} از 10</span>
              ) : (
                <span className="text-gray-400 font-normal">ثبت نشده</span>
              )}
            </div>
          </div>

          {/* Thick Rating Gauge */}
          <div className={`relative h-3 w-full rounded-full overflow-hidden ${isDarkMode ? 'bg-zinc-850 bg-black/40' : 'bg-gray-100'}`} dir="ltr">
            {/* Filled bar with the five colors gradient inside */}
            <div 
              className="absolute left-0 top-0 h-full rounded-full transition-all duration-500 ease-out"
              style={{ 
                width: `${(avgRating / 10) * 100}%`,
                background: 'linear-gradient(to right, #ef4444 0%, #f97316 25%, #facc15 50%, #a3e635 75%, #22c55e 100%)'
              }}
            />
          </div>

          {/* Numbers 1 to 10 below for casting rating */}
          <div className="flex justify-between items-center w-full mt-2.5 px-0.5" dir="ltr">
            {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => {
              const isActive = userScore === num;
              const showActiveBg = isActive && !isRatingSubmitted;
              return (
                <button
                  key={num}
                  onClick={() => handleRate(num)}
                  disabled={isRatingSubmitted}
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                    isRatingSubmitted ? 'cursor-not-allowed opacity-75' : 'cursor-pointer'
                  } ${
                    showActiveBg
                      ? 'bg-yellow-400 text-black scale-110 shadow-md shadow-yellow-400/20'
                      : (isDarkMode ? 'text-gray-400 hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-black hover:bg-black/5')
                  }`}
                >
                  {num}
                </button>
              );
            })}
          </div>

          {/* Submit Button */}
          {!isRatingSubmitted && userScore !== null && (
            <button
              onClick={handleSubmitRate}
              className="mt-3.5 w-full py-2 px-4 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-black font-extrabold text-xs transition-all shadow-md active:scale-95 cursor-pointer"
            >
              ثبت امتیاز
            </button>
          )}

          {isRatingSubmitted && (
            <div className="mt-2.5 text-center text-[10px] text-gray-400 font-bold" dir="rtl">
              امتیاز شما با موفقیت ثبت شد
            </div>
          )}
        </div>

        {/* Cast Section */}
        <div className="w-full max-w-md mb-6">
          <h3 className={`text-sm font-bold mb-3 px-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            هنرمندان
          </h3>
          <div className="flex overflow-x-auto gap-3 pb-4 snap-x [&::-webkit-scrollbar]:hidden">
            {[...detail.cast]
              .sort((a, b) => {
                const aIsDir = a.role === 'کارگردان' ? 1 : 0;
                const bIsDir = b.role === 'کارگردان' ? 1 : 0;
                return bIsDir - aIsDir;
              })
              .map((person, index) => (
                <div key={index} onClick={() => onPersonClick(person)} className={`flex-none w-24 flex flex-col items-center gap-2 p-2.5 rounded-xl border backdrop-blur-md snap-start shadow-sm cursor-pointer transition-transform hover:scale-105 ${isDarkMode ? 'bg-white/10 border-white/[0.08]' : 'bg-white border-gray-200 hover:bg-gray-50'}`}>
                  <img src={person.image} alt={person.name} className="w-18 h-18 rounded-full object-cover shadow-md" referrerPolicy="no-referrer" />
                  <div className="text-center w-full">
                    <p className={`text-[11px] font-bold truncate ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>{person.name}</p>
                    <p className={`text-[10px] mt-0.5 font-medium ${isDarkMode ? 'text-[#ffb800]' : 'text-[#b28200]'}`}>{person.role}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Similar Movies Section */}
        <div className="w-full max-w-md mb-6">
          <h3 className={`text-sm font-bold mb-3 px-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            عناوین مشابه
          </h3>
          <div className="flex overflow-x-auto gap-3 pb-4 snap-x [&::-webkit-scrollbar]:hidden">
            {detail.similar.map((movie: any, index) => (
              <div key={index} className="flex-none w-28 cursor-pointer snap-start group" onClick={() => { onClose(); setTimeout(() => onItemClick(movie), 10); }}>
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
                  
                  {/* Dubbed Badge */}
                  {movie.dubbed && (
                    <div className="absolute bottom-1 right-1 z-10 bg-red-600 text-white font-vazirmatn text-[10px] font-extrabold px-1.5 py-0.5 rounded-[3px] shadow-md">دوبله</div>
                  )}
                </div>
                <div className="h-8 flex items-start justify-center text-center mt-1 w-full">
                  <h4 className={`text-[11px] font-medium text-center break-words leading-tight line-clamp-2 px-1 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>{movie.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Comments Section */}
        <div className="w-full max-w-md mb-6 font-vazirmatn text-right" dir="rtl">
          {/* Header with Title like ArticlesPage */}
          <div className="flex flex-col gap-2 mb-6 select-none text-right dir-rtl">
            <div className="flex items-center gap-3 justify-start">
              <div className={`p-1.5 rounded-full ${isDarkMode ? 'bg-zinc-900/60' : 'bg-zinc-100'} text-[#ffb800]`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
              </div>
              <h3 className={`text-base sm:text-lg font-black ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>
                نظرات کاربران
              </h3>
            </div>
          </div>
          
          {/* Add Comment Input */}
          <div className={`p-4 rounded-3xl border mb-6 text-right ${
            isDarkMode ? 'bg-white/10 border-white/[0.08] text-white' : 'bg-white border-zinc-200 text-gray-950'
          }`}>
            <div className="flex gap-4 items-start">
              {/* Textarea */}
              <div className="flex-1">
                <textarea 
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="نظر خود را بنویسید..." 
                  className={`w-full bg-transparent text-xs sm:text-sm p-1.5 resize-none outline-none h-16 leading-relaxed font-black placeholder-zinc-500 ${
                    isDarkMode ? 'text-white focus:border-[#ffb800]' : 'text-zinc-900 focus:border-[#ffb800]'
                  }`}
                />
              </div>
            </div>

            {/* Selected comment stickers preview */}
            {commentStickers.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-2 px-1 text-right dir-rtl select-none">
                {commentStickers.map((sid, idx) => {
                  const st = STICKERS.find(s => s.id === sid);
                  if (!st) return null;
                  return (
                    <div key={idx} className="relative group flex items-center p-1 rounded-xl transition-all hover:scale-105">
                      <img src={st.url} alt={st.name} className="w-9 h-9 object-contain bg-transparent border-0" referrerPolicy="no-referrer" />
                      <button
                        type="button"
                        className="absolute -top-1.5 -left-1.5 w-4.5 h-4.5 bg-rose-600/90 text-white rounded-full flex items-center justify-center font-extrabold text-[10px] cursor-pointer hover:bg-rose-700 transition"
                        onClick={() => setCommentStickers(prev => prev.filter((_, i) => i !== idx))}
                        title="حذف"
                      >
                        ×
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Submit and controls toolbar below textarea */}
            <div className="flex justify-between items-center mt-3 pt-3 border-t border-zinc-200/10 dark:border-white/5 select-none font-black text-right dir-rtl">
              {/* Options without frames or background */}
              <div className="flex items-center gap-4">
                {/* Spoiler option */}
                <button
                  type="button"
                  onClick={() => setIsSpoilerActive(!isSpoilerActive)}
                  className={`flex items-center gap-1.5 text-xs font-black transition-colors hover:text-[#ffb800] cursor-pointer ${
                    isSpoilerActive ? 'text-[#ffb800]' : 'text-zinc-400'
                  }`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-eye"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                  <span>اسپویل</span>
                </button>

                {/* Sticker option */}
                <button
                  type="button"
                  onClick={() => setShowStickersBox(!showStickersBox)}
                  className={`flex items-center gap-1.5 text-xs font-black transition-colors hover:text-[#ffb800] cursor-pointer ${
                    showStickersBox ? 'text-[#ffb800]' : 'text-zinc-400'
                  }`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-smile-plus"><path d="M22 11v1a10 10 0 1 1-9-10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/><path d="M16 5h6"/><path d="M19 2v6"/></svg>
                  <span>استیکر</span>
                </button>
              </div>

              {/* Submit Button */}
              <div>
                <button 
                  onClick={() => handlePostComment(item.id)}
                  disabled={!commentText.trim() && commentStickers.length === 0}
                  className="bg-[#ffb800] text-black hover:bg-yellow-500 disabled:opacity-40 text-xs font-black px-5 py-2 rounded-full transition-all active:scale-95 shadow-lg shadow-yellow-500/15 cursor-pointer animate-in fade-in"
                >
                  ارسال نظر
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
                          setCommentStickers(prev => [...prev, st.id]);
                          setShowStickersBox(false);
                        }}
                        className={`p-1.5 rounded-xl border transition-all hover:scale-105 active:scale-95 flex items-center justify-center shrink-0 ${isDarkMode ? 'border-white/5 bg-transparent hover:bg-white/5' : 'border-zinc-300 bg-transparent hover:bg-black/5'}`}
                        title={st.name}
                      >
                        <img src={st.url} alt={st.name} className="w-8 h-8 object-contain bg-transparent" referrerPolicy="no-referrer" />
                      </button>
                    );
                  })
                )}
              </div>
            )}
          </div>

          {/* Sorting Dropdown Above Comments List */}
          <div className="flex items-center justify-between pb-4 mb-6 select-none mt-6">
            <span className={`text-sm sm:text-base font-black ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>
              {getTotalCommentsCount(item.id)} دیدگاه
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
            {getSortedComments(item.id).map((comment) => {
              return (
                <div 
                  key={comment.id} 
                  className={`transition-all text-right dir-rtl p-5 sm:p-6 rounded-2xl border shadow-sm w-full overflow-hidden ${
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

                  {/* Comment Body - identical to blog style */}
                  {comment.isSpoiler && !revealedSpoilers[comment.id] ? (
                    <div className="mt-4 max-w-3xl select-none">
                      <div 
                        onClick={() => setRevealedSpoilers(prev => ({ ...prev, [comment.id]: true }))}
                        className="relative cursor-pointer select-none rounded-lg p-3.5 border border-white/10 dark:border-white/10 overflow-hidden group"
                        style={{
                          backgroundColor: isDarkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.04)',
                          backdropFilter: 'blur(4px)',
                          WebkitBackdropFilter: 'blur(4px)'
                        }}
                        title="برای مشاهده متن کلیک کنید (اسپویل)"
                      >
                        {/* Blurred dummy text */}
                        <div className="blur-[3px] select-none opacity-45 leading-relaxed font-black text-right dir-rtl pointer-events-none text-xs sm:text-sm whitespace-pre-wrap break-words">
                          {comment.text}
                        </div>
                        {/* Overlay Warning */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center bg-transparent rounded-lg">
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
                    <div className="mt-4 max-w-3xl">
                      <p className={`text-xs sm:text-sm text-justify leading-relaxed font-black whitespace-pre-wrap break-words ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>
                        {renderCommentText(comment.text)}
                      </p>
                      {comment.stickers && comment.stickers.length > 0 && (
                        <div className="mt-6 flex flex-wrap gap-3 items-center text-right dir-rtl select-none">
                          {comment.stickers.map((sid, idx) => {
                            const st = STICKERS.find(s => s.id === sid);
                            if (!st) return null;
                            return (
                              <img 
                                key={idx} 
                                src={st.url} 
                                alt={st.name} 
                                className="w-11 h-11 object-contain bg-transparent border-0 select-none pointer-events-none" 
                                referrerPolicy="no-referrer" 
                              />
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Bottom Action bar */}
                  <div className="flex flex-row justify-between items-center mt-3.5 select-none text-[11px] sm:text-xs w-full">
                    {/* Right side actions (Likes and Dislikes) - first child in RTL = visible on the right */}
                    <div className="flex flex-row items-center gap-4">
                      <button 
                        onClick={() => handleLikeComment(item.id, comment.id)}
                        className={`flex items-center gap-1.5 font-sans font-black pointer-events-auto transition-none ${
                          isDarkMode ? 'text-white hover:text-white' : 'text-zinc-950 hover:text-zinc-950'
                        }`}
                      >
                        <span className={`font-sans font-black pointer-events-none ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>{comment.likes}</span>
                        <ThumbsUp className={`w-3.5 h-3.5 transition-colors shrink-0 ${comment.liked ? 'text-emerald-500 fill-emerald-500' : (isDarkMode ? 'text-white' : 'text-zinc-950')}`} />
                      </button>

                      <button 
                        onClick={() => handleDislikeComment(item.id, comment.id)}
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
                        className={`text-xs sm:text-[13px] font-black transition-colors hover:text-white flex items-center gap-1.5 cursor-pointer text-white bg-transparent border-0 px-2.5 py-1`}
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
                          handleReportComment(item.id, comment.id);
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
                                  className="relative cursor-pointer select-none rounded-lg p-3.5 border border-white/10 dark:border-white/10 overflow-hidden group"
                                  style={{
                                    backgroundColor: isDarkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.04)',
                                    backdropFilter: 'blur(4px)',
                                    WebkitBackdropFilter: 'blur(4px)'
                                  }}
                                  title="برای مشاهده متن کلیک کنید (اسپویل)"
                                >
                                  <div className="blur-[3px] select-none opacity-45 leading-relaxed font-black text-right dir-rtl pointer-events-none text-xs sm:text-sm whitespace-pre-wrap break-words">
                                    {renderCommentText(reply.text)}
                                  </div>
                                  <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center bg-transparent rounded-lg">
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
                              <div className="mt-3.5 max-w-2xl">
                                <p className={`text-xs sm:text-sm text-justify leading-relaxed font-black whitespace-pre-wrap break-words ${
                                  isDarkMode ? 'text-white' : 'text-zinc-950'
                                }`}>
                                  {renderCommentText(reply.text)}
                                </p>
                                {reply.stickers && reply.stickers.length > 0 && (
                                  <div className="mt-6 flex flex-wrap gap-2.5 items-center text-right dir-rtl select-none">
                                    {reply.stickers.map((sid, idx) => {
                                      const st = STICKERS.find(s => s.id === sid);
                                      if (!st) return null;
                                      return (
                                        <img 
                                          key={idx} 
                                          src={st.url} 
                                          alt={st.name} 
                                          className="w-10 h-10 object-contain bg-transparent border-0 select-none pointer-events-none" 
                                          referrerPolicy="no-referrer" 
                                        />
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            )}

                            {/* Bottom of Reply inside thread */}
                            <div className="flex flex-row justify-between items-center mt-3 select-none text-[11px] sm:text-xs w-full">
                              {/* Right side actions on reply inside thread (Likes and Dislikes) - first child in RTL = visible on the right */}
                              <div className="flex flex-row items-center gap-4">
                                <button 
                                  onClick={() => handleLikeComment(item.id, comment.id, reply.id)}
                                  className={`flex items-center gap-1.5 font-sans font-black pointer-events-auto transition-none ${
                                    isDarkMode ? 'text-white hover:text-white' : 'text-zinc-950 hover:text-zinc-950'
                                  }`}
                                >
                                  <span className={`font-sans font-black pointer-events-none ${isDarkMode ? 'text-white' : 'text-zinc-950'}`}>{reply.likes}</span>
                                  <ThumbsUp className={`w-3.5 h-3.5 transition-colors shrink-0 ${reply.liked ? 'text-emerald-500 fill-emerald-500' : (isDarkMode ? 'text-white' : 'text-zinc-950')}`} />
                                </button>

                                <button 
                                  onClick={() => handleDislikeComment(item.id, comment.id, reply.id)}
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
                                    handleReportComment(item.id, comment.id, reply.id);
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
                              <div className="mt-3">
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

      {/* Trailer Modal */}
      <AnimatePresence>
        {isTrailerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={() => setIsTrailerOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-3xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={() => setIsTrailerOpen(false)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full backdrop-blur-md transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                className="w-full h-full"
                allow="autoplay; encrypted-media"
                allowFullScreen
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Series Download/Watch Popup */}
      <AnimatePresence>
        {downloadPopupState.isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 backdrop-blur-sm"
          >
            <div className="absolute inset-0 touch-none" onClick={() => setDownloadPopupState(prev => ({ ...prev, isOpen: false }))}></div>
            
            <motion.div 
              initial={{ y: "100%", opacity: 0.8 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0.8 }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
              className={`relative w-full max-w-md rounded-t-3xl p-5 pb-8 max-h-[80vh] flex flex-col shadow-2xl ${isDarkMode ? 'bg-[#1c1c1e]' : 'bg-white'}`}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6 shrink-0 gap-2" dir="rtl">
                <button 
                  onClick={() => setDownloadPopupState(prev => ({ ...prev, isOpen: false }))}
                  className={`p-2 rounded-full transition-colors flex items-center justify-center ${isDarkMode ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/5 hover:bg-black/10 text-gray-900'}`}
                >
                  <X className="w-5 h-5" />
                </button>

                <h3 className={`text-xl font-bold flex-1 text-center ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {!detail.isSeries 
                    ? 'دانلود و تماشا'
                    : (downloadPopupState.step === 'season' ? 'دانلود و تماشا' : `فصل ${downloadPopupState.season}`)}
                </h3>

                {downloadPopupState.step === 'episode' && detail.isSeries ? (
                  <button 
                    onClick={() => setDownloadPopupState(prev => ({ ...prev, step: 'season' }))}
                    className={`p-2 rounded-full transition-colors flex items-center justify-center ${isDarkMode ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/5 hover:bg-black/10 text-gray-900'}`}
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                ) : (
                  <div className="w-9 h-9" />
                )}
              </div>

              {/* Content */}
              <div className="flex flex-col gap-3 overflow-y-auto hide-scrollbar pb-4 text-right overscroll-contain" dir="rtl">
                {downloadPopupState.step !== 'season' && !detail.isSeries && (
                  <button 
                    onClick={() => {
                      if (downloadPopupState.step === 'language') setDownloadPopupState(prev => ({ ...prev, step: 'season' }));
                      else if (downloadPopupState.step === 'quality') setDownloadPopupState(prev => ({ ...prev, step: 'language' }));
                      else if (downloadPopupState.step === 'episode') setDownloadPopupState(prev => ({ ...prev, step: 'quality' }));
                    }}
                    className={`w-full py-4 px-6 rounded-xl font-bold text-right transition-colors flex justify-between items-center ${isDarkMode ? 'bg-gray-700/50 text-white hover:bg-gray-700' : 'bg-gray-200 text-gray-900 hover:bg-gray-300'}`}
                  >
                    <span></span>
                    <span>بازگشت</span>
                  </button>
                )}

                {downloadPopupState.step === 'season' && (
                  <>
                    {[1, 2, 3, 4, 5].map(season => (
                      <button 
                        key={season}
                        onClick={() => {
                          const defaultLang = item.dubbed !== false ? 'dubbed' : 'subtitled';
                          setDownloadPopupState(prev => ({ 
                            ...prev, 
                            step: 'episode', 
                            season, 
                            language: defaultLang 
                          }));
                        }}
                        className={`w-full py-4 px-6 rounded-xl font-bold transition-colors flex justify-between items-center ${isDarkMode ? 'bg-[#111111] text-white hover:bg-[#3f3f46]' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'}`}
                      >
                        <div className="flex gap-1.5">
                          {item.subtitled !== false && <div className="w-6 h-1 rounded-full bg-blue-500"></div>}
                          {item.dubbed !== false && <div className="w-6 h-1 rounded-full bg-red-500"></div>}
                        </div>
                        <span>فصل {season}</span>
                      </button>
                    ))}
                  </>
                )}

                {downloadPopupState.step === 'language' && !detail.isSeries && (
                  <>
                    {item.dubbed !== false && (
                      <button 
                        onClick={() => setDownloadPopupState(prev => ({ ...prev, step: 'quality', language: 'dubbed' }))}
                        className="w-full py-4 px-6 rounded-xl font-bold transition-colors bg-red-500 hover:bg-red-600 text-white flex justify-between items-center shadow-lg shadow-red-500/20"
                      >
                        <span className="text-sm font-medium opacity-90">1.4G e50</span>
                        <span className="text-lg">دوبله</span>
                      </button>
                    )}
                    {item.subtitled !== false && (
                      <button 
                        onClick={() => setDownloadPopupState(prev => ({ ...prev, step: 'quality', language: 'subtitled' }))}
                        className="w-full py-4 px-6 rounded-xl font-bold transition-colors bg-blue-500 hover:bg-blue-600 text-white flex justify-between items-center shadow-lg shadow-blue-500/20"
                      >
                        <span className="text-sm font-medium opacity-90">1.0G e47</span>
                        <span className="text-lg">زیرنویس</span>
                      </button>
                    )}
                  </>
                )}

                {downloadPopupState.step === 'quality' && !detail.isSeries && (
                  <>
                    {[
                      { quality: '1080', size: '2.7G', eps: downloadPopupState.language === 'dubbed' ? 16 : 16 },
                      { quality: '720', size: '1.4G', eps: downloadPopupState.language === 'dubbed' ? 50 : 47 },
                      { quality: '480', size: '875M', eps: downloadPopupState.language === 'dubbed' ? 50 : 47 },
                      { quality: '360', size: '690M', eps: downloadPopupState.language === 'dubbed' ? 16 : 16 },
                    ].map((q, i) => (
                      <button 
                        key={i}
                        onClick={() => setDownloadPopupState(prev => ({ ...prev, step: 'episode', quality: q.quality }))}
                        className={`w-full py-4 px-6 rounded-xl font-bold transition-colors flex justify-between items-center shadow-lg ${downloadPopupState.language === 'dubbed' ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-500/20' : 'bg-blue-500 hover:bg-blue-600 text-white shadow-blue-500/20'}`}
                      >
                        <span className="text-sm font-medium opacity-90">{q.size} e{q.eps} {q.quality} Unknown</span>
                        <span className="text-lg">{downloadPopupState.language === 'dubbed' ? 'دوبله' : 'زیرنویس'}</span>
                      </button>
                    ))}
                  </>
                )}

                {downloadPopupState.step === 'episode' && !detail.isSeries && (
                  <>
                    {downloadPopupState.mode === 'download' && (
                      <button 
                        onClick={() => setDownloadPopupState(prev => ({ ...prev, isOpen: false }))}
                        className={`w-full py-4 px-6 rounded-xl font-bold text-right transition-colors flex justify-between items-center ${isDarkMode ? 'bg-gray-700/50 text-white hover:bg-gray-700' : 'bg-gray-200 text-gray-900 hover:bg-gray-300'}`}
                      >
                        <span></span>
                        <span>دانلود همه</span>
                      </button>
                    )}
                    {Array.from({ length: 10 }).map((_, i) => (
                      <button 
                        key={i}
                        onClick={() => setDownloadPopupState(prev => ({ ...prev, isOpen: false }))}
                        className={`w-full py-4 px-6 rounded-xl font-bold transition-colors flex justify-between items-center shadow-lg ${downloadPopupState.language === 'dubbed' ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-500/20' : 'bg-blue-500 hover:bg-blue-600 text-white shadow-blue-500/20'}`}
                      >
                        <span className="text-sm font-medium opacity-90">1.4G {downloadPopupState.quality}</span>
                        <span className="text-lg">قسمت {i + 1}</span>
                      </button>
                    ))}
                  </>
                )}

                {/* Series custom Episodes render */}
                {downloadPopupState.step === 'episode' && detail.isSeries && (
                  <>
                    {/* Dubbed / Subtitle tabs side-by-side at the top */}
                    <div className="flex gap-2.5 mb-2 shrink-0 w-full" dir="rtl">
                      {item.dubbed !== false && (
                        <button
                          onClick={() => setDownloadPopupState(prev => ({ ...prev, language: 'dubbed' }))}
                          className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all text-center flex items-center justify-center gap-2 text-white ${
                            downloadPopupState.language === 'dubbed'
                              ? 'bg-red-500 shadow-lg shadow-red-500/30 font-black text-white'
                              : `${isDarkMode ? 'bg-white/10 text-white' : 'bg-zinc-850 text-white'} hover:brightness-110 font-medium`
                          }`}
                        >
                          <span>دوبله فارسی</span>
                        </button>
                      )}
                      {item.subtitled !== false && (
                        <button
                          onClick={() => setDownloadPopupState(prev => ({ ...prev, language: 'subtitled' }))}
                          className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all text-center flex items-center justify-center gap-2 text-white ${
                            downloadPopupState.language === 'subtitled'
                              ? 'bg-blue-500 shadow-lg shadow-blue-500/30 font-black text-white'
                              : `${isDarkMode ? 'bg-white/10 text-white' : 'bg-zinc-850 text-white'} hover:brightness-110 font-medium`
                          }`}
                        >
                          <span>زیرنویس فارسی</span>
                        </button>
                      )}
                    </div>

                    {/* Ordered Episodes with qualities and Play Online button */}
                    <div className="flex flex-col gap-3 overflow-y-auto max-h-[50vh] pr-1 overscroll-contain" dir="rtl">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div
                          key={i}
                          className={`p-4 rounded-2xl flex flex-col gap-3 transition-all ${
                            isDarkMode
                              ? 'bg-zinc-900/60 border border-zinc-800'
                              : 'bg-zinc-50 border border-zinc-200'
                          }`}
                        >
                          {/* Episode Header */}
                          <div className="flex justify-between items-center" dir="rtl">
                            <span className={`font-black text-sm ${isDarkMode ? 'text-zinc-100' : 'text-zinc-800'}`}>
                              قسمت {i + 1}
                            </span>
                          </div>

                          {/* Qualities Grid for direct Download */}
                          <div className="grid grid-cols-3 gap-2" dir="rtl">
                            {[
                              { quality: '1080p', size: '1.4G' },
                              { quality: '720p', size: '850M' },
                              { quality: '480p', size: '480M' }
                            ].map(itemQ => (
                              <button
                                key={itemQ.quality}
                                onClick={() => {
                                  // Silent trigger (no toast)
                                }}
                                className={`py-2.5 px-1 rounded-xl flex flex-col items-center justify-center gap-1 transition-all hover:scale-[1.02] active:scale-95 border ${
                                  downloadPopupState.language === 'dubbed'
                                    ? 'bg-red-500/10 hover:bg-red-500/20 text-red-500 border-red-500/25'
                                    : 'bg-blue-500/10 hover:bg-blue-500/20 text-blue-500 border-blue-500/25'
                                }`}
                              >
                                <Download className="w-3.5 h-3.5" />
                                <span className="text-[11px] font-black">{itemQ.quality}</span>
                                <span className="text-[9px] font-bold font-mono opacity-80">{itemQ.size}</span>
                              </button>
                            ))}
                          </div>

                          {/* Play Online button */}
                          <button
                            onClick={() => {
                              // Silent trigger (no toast)
                            }}
                            className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 hover:scale-[1.01] active:scale-[0.98] ${
                              downloadPopupState.language === 'dubbed'
                                ? 'bg-red-500 hover:bg-red-600 text-white shadow-md shadow-red-500/15'
                                : 'bg-blue-500 hover:bg-blue-600 text-white shadow-md shadow-blue-500/15'
                            }`}
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            <span>تماشای آنلاین</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Report Issue Modal */}
      <AnimatePresence>
        {isReportOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
          >
            <div className="absolute inset-0" onClick={() => setIsReportOpen(false)}></div>
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className={`relative w-full max-w-sm rounded-3xl p-6 shadow-2xl ${isDarkMode ? 'bg-[#1c1c1e] text-white' : 'bg-white text-gray-900'}`}
              dir="rtl"
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-5 shrink-0">
                <h3 className="text-lg font-black">گزارش مشکل</h3>
                <button 
                  onClick={() => setIsReportOpen(false)}
                  className={`p-1.5 rounded-full transition-colors ${isDarkMode ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/5 hover:bg-black/10 text-gray-950'}`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {!reportSuccess ? (
                <div className="flex flex-col gap-4">
                  <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} mb-1`}>
                    لطفاً نوع مشکل پیش آمده برای «{detail.title}» را انتخاب کنید:
                  </p>
                  
                  <div className="flex flex-col gap-2">
                    {[
                      'خرابی لینک‌های دانلود یا پخش',
                      'عدم هماهنگی زیرنویس یا دوبله',
                      'کیفیت پایین ویدیو یا صدا',
                      'اطلاعات و کاور اشتباه',
                      'سایر موارد'
                    ].map((option, index) => {
                      const isSelected = selectedReportOption === option;
                      return (
                        <button
                          key={index}
                          onClick={() => setSelectedReportOption(option)}
                          className={`w-full text-right px-4 py-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-between ${
                            isSelected
                              ? (isDarkMode ? 'border-[#ffb800] bg-[#ffb800]/10 text-white' : 'border-[#e0a200] bg-amber-500/5 text-amber-800')
                              : (isDarkMode ? 'border-white/10 bg-white/5 text-gray-300 hover:bg-white/10' : 'border-gray-250/20 bg-gray-50 hover:bg-gray-100/50 text-gray-700')
                          }`}
                        >
                          <span>{option}</span>
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected ? (isDarkMode ? 'border-[#ffb800]' : 'border-[#e0a200]') : 'border-gray-400'
                          }`}>
                            {isSelected && (
                              <div className={`w-2 h-2 rounded-full ${isDarkMode ? 'bg-[#ffb800]' : 'bg-[#e0a200]'}`} />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {selectedReportOption === 'سایر موارد' && (
                    <textarea
                      value={reportText}
                      onChange={(e) => setReportText(e.target.value)}
                      placeholder="توضیحات بیشتر (اجباری)..."
                      className={`w-full p-3 rounded-xl border text-xs outline-none resize-none h-20 transition-all ${
                        isDarkMode 
                          ? 'bg-white/5 border-white/10 text-white focus:border-[#ffb800] placeholder-gray-500' 
                          : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-[#e0a200] placeholder-gray-400'
                      }`}
                    />
                  )}

                  <button
                    onClick={() => {
                      if (selectedReportOption) {
                        if (selectedReportOption === 'سایر موارد' && !reportText.trim()) {
                          return;
                        }
                        setReportSuccess(true);
                      }
                    }}
                    disabled={!selectedReportOption || (selectedReportOption === 'سایر موارد' && !reportText.trim())}
                    className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all shadow-md ${
                      (selectedReportOption && (selectedReportOption !== 'سایر موارد' || reportText.trim()))
                        ? 'bg-[#ffb800] hover:bg-[#e0a200] text-black cursor-pointer active:scale-95 shadow-amber-500/20' 
                        : 'bg-gray-400/20 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    ارسال گزارش
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#ffb800]/15 flex items-center justify-center mb-4 text-[#ffb800]">
                    <ThumbsUp className="w-6 h-6 fill-[#ffb800]/10" />
                  </div>
                  <h4 className="text-sm font-bold text-[#ffb800] mb-2">با تشکر از گزارش شما</h4>
                  <p className={`text-xs leading-relaxed max-w-[240px] ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    موضوع انتخاب شده ثبت شد و در اسرع وقت توسط تیم ما بررسی و برطرف خواهد شد.
                  </p>
                  <button
                    onClick={() => setIsReportOpen(false)}
                    className="mt-6 px-6 py-2.5 bg-[#ffb800] hover:bg-[#e0a200] text-black font-bold text-xs rounded-full transition-all active:scale-95"
                  >
                    بستن
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Customized Comment Report Dialog Overlay */}
      <AnimatePresence>
        {reportingItem && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200" dir="rtl">
            <div className={`w-full max-w-sm rounded-[24px] p-5 shadow-2xl text-right dir-rtl flex flex-col gap-3 animate-in slide-in-from-bottom duration-300 ${
              isDarkMode ? 'bg-[#18181b] text-white border border-zinc-800' : 'bg-white text-zinc-900 border border-zinc-200'
            }`}>
              <div className="w-12 h-1 bg-zinc-300 dark:bg-zinc-700 rounded-full mx-auto mb-1 shrink-0" />
              
              <div className="text-center mb-1 select-none bg-zinc-900 dark:bg-zinc-950 p-3 rounded-2xl">
                <p className="text-xs font-extrabold text-white text-center">لطفا نوع مشکل رو انتخاب کن تا در کمترین زمان بررسی و حلش کنیم</p>
              </div>

              <div className="space-y-2 max-h-[35vh] overflow-y-auto pr-1">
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
                        <span className={`text-[10px] leading-normal block ${isSelected ? 'text-opacity-90' : 'text-zinc-400 dark:text-zinc-500'}`}>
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
                  انصراف
                </button>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Message Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 max-w-sm border text-right font-vazirmatn text-xs font-bold leading-none ${
              isDarkMode 
                ? "bg-zinc-950 text-white border-zinc-800" 
                : "bg-white text-zinc-900 border-zinc-200"
            }`}
            dir="rtl"
          >
            <div className="w-5 h-5 rounded-full bg-yellow-400 flex items-center justify-center text-zinc-950 shrink-0 font-extrabold select-none p-1">⚠️</div>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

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

const STICKERS = [
  { id: 'st_popcorn', emoji: '🍿', name: 'پاپ‌کورن', price: 20, url: 'https://cdn-icons-png.flaticon.com/512/3418/3418886.png' },
  { id: 'st_clapper', emoji: '🎬', name: 'کلاکت سینما', price: 30, url: 'https://cdn-icons-png.flaticon.com/512/4221/4221419.png' },
  { id: 'st_ticket', emoji: '🎟️', name: 'بلیط سه بعدی', price: 40, url: 'https://cdn-icons-png.flaticon.com/512/11551/11551322.png' },
  { id: 'st_oscar', emoji: '🏆', name: 'مجسمه اسکار', price: 60, url: 'https://cdn-icons-png.flaticon.com/512/3112/3112946.png' },
  { id: 'st_glasses', emoji: '🕶️', name: 'عینک سه بعدی', price: 25, url: 'https://cdn-icons-png.flaticon.com/512/3163/3163478.png' },
  { id: 'st_fire', emoji: '🔥', name: 'آتشین داغ', price: 15, url: 'https://cdn-icons-png.flaticon.com/512/7872/7872179.png' }
];

const renderCommentText = (text: string) => {
  return text;
};

export default MediaDetailPage;
