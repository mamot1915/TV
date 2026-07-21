import React, { useEffect, useState } from 'react';
import { getStoredMedalStats, evaluateMedalTier, MedalTier, getUserMedalTier } from '../utils/medal';
import { Clapperboard } from 'lucide-react';

interface UserMedalProps {
  username?: string;
  className?: string;
}

export function UserMedal({ username, className = '' }: UserMedalProps) {
  const [tier, setTier] = useState<MedalTier>('none');

  useEffect(() => {
    const checkUserMedal = () => {
      setTier(getUserMedalTier(username));
    };

    checkUserMedal();

    // Listen to updates
    window.addEventListener('medalUpdated', checkUserMedal);
    window.addEventListener('commentsUpdated', checkUserMedal);
    window.addEventListener('coinsUpdated', checkUserMedal);
    window.addEventListener('user_profile_updated', checkUserMedal);

    return () => {
      window.removeEventListener('medalUpdated', checkUserMedal);
      window.removeEventListener('commentsUpdated', checkUserMedal);
      window.removeEventListener('coinsUpdated', checkUserMedal);
      window.removeEventListener('user_profile_updated', checkUserMedal);
    };
  }, [username]);

  if (tier === 'none') return null;

  let badgeText = '';
  let colorStyles = '';

  if (tier === 'gold') {
    badgeText = 'مدال طلا';
    colorStyles = 'text-[#ffb800] border-[#ffb800]/80';
  } else if (tier === 'silver') {
    badgeText = 'مدال نقره';
    colorStyles = 'text-slate-300 border-slate-300/80';
  } else if (tier === 'bronze') {
    badgeText = 'مدال برنز';
    colorStyles = 'text-[#b45309] border-[#b45309]/85';
  }

  return (
    <span 
      className={`inline-flex items-center justify-center w-5 h-5 rounded-full border-[1.5px] bg-transparent select-none shrink-0 ${colorStyles} ${className}`}
      title={badgeText}
    >
      <Clapperboard className="w-[11px] h-[11px]" strokeWidth={2.5} />
    </span>
  );
}
export default UserMedal;

