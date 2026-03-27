export type MediaType = "movie" | "tv" | "book" | "restaurant";

export interface NotionMovie {
  id: string;
  title: string;
  type: "movie" | "tv";
  tldr: string;
  rating: number;
  tags: string[];
  director: string;
  dateFinished: string | null;
  medium: string;
  platform: string;
  status: string;
}

export interface NotionBook {
  id: string;
  title: string;
  type: "book";
  status: string;
  rating: number;
  author: string;
  startDate: string | null;
  finishDate: string | null;
  link: string;
  tags: string[];
  format: string;
}

export interface NotionRestaurant {
  id: string;
  title: string;
  type: "restaurant";
  cuisine: string[];
  link: string;
  location: string;
  rating: number;
}

export type NotionItem = NotionMovie | NotionBook | NotionRestaurant;

export interface Recommendation {
  title: string;
  type: MediaType;
  reason: string;
  year?: number;
  genre?: string;
  posterUrl?: string;
  externalUrl?: string;
  cuisine?: string;
  location?: string;
}

export interface RecommendationRequest {
  recentFavorites: string[];
  category: MediaType;
}

export interface NotionData {
  movies: NotionMovie[];
  tv: NotionMovie[];
  books: NotionBook[];
  restaurants: NotionRestaurant[];
}
