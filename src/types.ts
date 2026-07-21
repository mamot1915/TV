export interface MediaItem {
  id: number;
  title: string;
  englishTitle?: string;
  year?: string;
  rating?: string;
  image: string;
  genres?: string; // string for list data, format: "درام / ..."
  duration?: string;
  description?: string;
  dubbed?: boolean;
  isSeries?: boolean;
}

export interface Collection {
  id: number;
  title: string;
  count: string;
  image: string;
  images: string[];
  items?: MediaItem[];
}

export interface Reel {
  id: number;
  title: string;
  description: string;
  videoUrl: string;
  likes: number;
  dislikes: number;
  comments: string;
  shares: string;
  movieId: number;
  year?: string;
  genre?: string;
}

export interface Article {
  id: number;
  title: string;
  comments: string;
  date: string;
  image: string;
  glowColor: string;
  likes: number;
  dislikes: number;
}

export interface Actor {
  id: number;
  name: string;
  image: string;
  role?: string;
}

export interface Network {
  id: number;
  name: string;
  image: string;
}

export interface Country {
  id: number;
  name: string;
  image: string;
}
