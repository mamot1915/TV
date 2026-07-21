export interface MedalStats {
  membershipDays: number;
  commentsCount: number;
  invitedCount: number;
  introducedCount: number;
  likesReceived: number;
  ratingsCount: number;
}

export type MedalTier = 'none' | 'bronze' | 'silver' | 'gold';

export const BRONZE_LIMITS: MedalStats = {
  membershipDays: 50,
  commentsCount: 100,
  invitedCount: 3,
  introducedCount: 10,
  likesReceived: 500,
  ratingsCount: 100,
};

export const SILVER_LIMITS: MedalStats = {
  membershipDays: 100,
  commentsCount: 200,
  invitedCount: 6,
  introducedCount: 20,
  likesReceived: 1000,
  ratingsCount: 200,
};

export const GOLD_LIMITS: MedalStats = {
  membershipDays: 150,
  commentsCount: 300,
  invitedCount: 9,
  introducedCount: 30,
  likesReceived: 1500,
  ratingsCount: 300,
};

export function getStoredMedalStats(): MedalStats {
  const isReg = localStorage.getItem('userRegistered') === 'true';
  const regTime = localStorage.getItem('user_registered_time');
  let membershipDays = 0;
  if (isReg) {
    if (regTime) {
      membershipDays = Math.floor((Date.now() - parseInt(regTime, 10)) / (24 * 60 * 60 * 1000));
    } else {
      membershipDays = 45; // Default mock for registered users
    }
  }

  const commentCountSaved = localStorage.getItem('user_comments_count');
  const commentsCount = commentCountSaved ? parseInt(commentCountSaved, 10) : (isReg ? 12 : 0);

  const invitedCountSaved = localStorage.getItem('user_invited_count');
  const invitedCount = invitedCountSaved ? parseInt(invitedCountSaved, 10) : 0;

  const introducedCountSaved = localStorage.getItem('user_introduced_count');
  const introducedCount = introducedCountSaved ? parseInt(introducedCountSaved, 10) : (isReg ? 4 : 0);

  const likesReceivedSaved = localStorage.getItem('user_likes_received');
  const likesReceived = likesReceivedSaved ? parseInt(likesReceivedSaved, 10) : (isReg ? 120 : 0);

  const ratingsCountSaved = localStorage.getItem('user_ratings_count');
  const ratingsCount = ratingsCountSaved ? parseInt(ratingsCountSaved, 10) : (isReg ? 15 : 0);

  return {
    membershipDays,
    commentsCount,
    invitedCount,
    introducedCount,
    likesReceived,
    ratingsCount,
  };
}

export function evaluateMedalTier(stats: MedalStats): MedalTier {
  if (
    stats.membershipDays >= GOLD_LIMITS.membershipDays &&
    stats.commentsCount >= GOLD_LIMITS.commentsCount &&
    stats.invitedCount >= GOLD_LIMITS.invitedCount &&
    stats.introducedCount >= GOLD_LIMITS.introducedCount &&
    stats.likesReceived >= GOLD_LIMITS.likesReceived &&
    stats.ratingsCount >= GOLD_LIMITS.ratingsCount
  ) {
    return 'gold';
  }

  if (
    stats.membershipDays >= SILVER_LIMITS.membershipDays &&
    stats.commentsCount >= SILVER_LIMITS.commentsCount &&
    stats.invitedCount >= SILVER_LIMITS.invitedCount &&
    stats.introducedCount >= SILVER_LIMITS.introducedCount &&
    stats.likesReceived >= SILVER_LIMITS.likesReceived &&
    stats.ratingsCount >= SILVER_LIMITS.ratingsCount
  ) {
    return 'silver';
  }

  if (
    stats.membershipDays >= BRONZE_LIMITS.membershipDays &&
    stats.commentsCount >= BRONZE_LIMITS.commentsCount &&
    stats.invitedCount >= BRONZE_LIMITS.invitedCount &&
    stats.introducedCount >= BRONZE_LIMITS.introducedCount &&
    stats.likesReceived >= BRONZE_LIMITS.likesReceived &&
    stats.ratingsCount >= BRONZE_LIMITS.ratingsCount
  ) {
    return 'bronze';
  }

  return 'none';
}

export function getUserMedalTier(username?: string): MedalTier {
  const currentUserName = localStorage.getItem('user_profile_name') || 'کاربر عضو شده';
  const isReg = localStorage.getItem('userRegistered') === 'true';
  
  const isTargetUser = !username || 
    username === currentUserName || 
    (username === 'کاربر عضو شده' && isReg) ||
    (username === 'mamoth2438@gmail.com');

  if (isTargetUser) {
    const stats = getStoredMedalStats();
    return evaluateMedalTier(stats);
  }
  return 'none';
}

