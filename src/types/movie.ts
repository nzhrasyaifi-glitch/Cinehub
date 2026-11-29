
export type Movie = {
  id: string;
  title: string;
  year: string;
  poster: string;
  genres: string[];
  plot: string;
  rating: number;
  runtime: string;
  category: string;
  imdbId?: string;
  mediaType?: "movie" | "series";

  originalTitle?: string;
  country?: string;
  language?: string;
  director?: string[];
  cast?: string[];
  awards?: string;
  website?: string;
  releaseDate?: string;
};

export type MovieNote = {
  id: string;
  title: string;
  note: string;
  createdAt: string;
};
