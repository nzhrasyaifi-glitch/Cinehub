
import type { Movie } from "../types/movie";

const API_URL = "https://v3-cinemeta.strem.io";

type ExtraMovie = {
  id: string;
  country: string;
  title: string;
  type: "movie" | "series";
};

const extraMovies: ExtraMovie[] = [
  // INDONESIA
  { id: "tt31079741", country: "Indonesia", title: "Bila Esok Ibu Tiada", type: "movie" },
  { id: "tt39073337", country: "Indonesia", title: "Laut Bercerita", type: "movie" },
  { id: "tt33183823", country: "Indonesia", title: "Home Sweet Loan", type: "movie" },
  { id: "tt28856462", country: "Indonesia", title: "Agak Laen", type: "movie" },
  { id: "tt7843946", country: "Indonesia", title: "Dilan 1990", type: "movie" },
  { id: "tt6366854", country: "Indonesia", title: "Cek Toko Sebelah", type: "movie" },
  { id: "tt10495746", country: "Indonesia", title: "Dua Garis Biru", type: "movie" },
  { id: "tt1301264", country: "Indonesia", title: "Laskar Pelangi", type: "movie" },
  { id: "tt2589132", country: "Indonesia", title: "Habibie & Ainun", type: "movie" },
  { id: "tt7885874", country: "Indonesia", title: "Keluarga Cemara", type: "movie" },
  { id: "tt16266336", country: "Indonesia", title: "Ngeri-Ngeri Sedap", type: "movie" },

  // KOREA SELATAN
  { id: "tt31324295", country: "Korea Selatan", title: "Lovely Runner", type: "series" },
  { id: "tt6751668", country: "Korea Selatan", title: "Parasite", type: "movie" },
  { id: "tt5700672", country: "Korea Selatan", title: "Train to Busan", type: "movie" },
  { id: "tt0364569", country: "Korea Selatan", title: "Oldboy", type: "movie" },
  { id: "tt27668559", country: "Korea Selatan", title: "Queen of Tears", type: "series" },
  { id: "tt27446493", country: "Korea Selatan", title: "Twinkling Watermelon", type: "series" },
  { id: "tt14819828", country: "Korea Selatan", title: "Business Proposal", type: "series" },

  // JEPANG
  { id: "tt5311514", country: "Jepang", title: "Your Name", type: "movie" },
  { id: "tt16428256", country: "Jepang", title: "Suzume", type: "movie" },
  { id: "tt0245429", country: "Jepang", title: "Spirited Away", type: "movie" },
  { id: "tt9426210", country: "Jepang", title: "Weathering with You", type: "movie" },
  { id: "tt5323662", country: "Jepang", title: "A Silent Voice", type: "movie" },

  // INDIA
  { id: "tt1187043", country: "India", title: "3 Idiots", type: "movie" },
  { id: "tt5074352", country: "India", title: "Dangal", type: "movie" },
  { id: "tt8178634", country: "India", title: "Andhadhun", type: "movie" },

  // AMERIKA SERIKAT
  { id: "tt0816692", country: "Amerika Serikat", title: "Interstellar", type: "movie" },
  { id: "tt1375666", country: "Amerika Serikat", title: "Inception", type: "movie" },
  { id: "tt0468569", country: "Amerika Serikat", title: "The Dark Knight", type: "movie" },

  // PRANCIS
  { id: "tt0211915", country: "Prancis", title: "Amélie", type: "movie" },
  { id: "tt1675434", country: "Prancis", title: "The Intouchables", type: "movie" },

  // INGGRIS
  { id: "tt0241527", country: "Inggris", title: "Harry Potter and the Sorcerer's Stone", type: "movie" },
  { id: "tt1504320", country: "Inggris", title: "The King's Speech", type: "movie" },

  // THAILAND
  { id: "tt6788942", country: "Thailand", title: "Bad Genius", type: "movie" },
  { id: "tt31392609", country: "Thailand", title: "How to Make Millions Before Grandma Dies", type: "movie" }
];

function mapMovie(
  item: any,
  country?: string,
  title?: string,
  mediaType: "movie" | "series" = "movie"
): Movie {
  const genres = item.genres || item.genre || ["Lainnya"];

  return {
    id: item.id,
    title: title || item.name || "Judul tidak tersedia",
    year: String(item.year || "-"),
    poster: item.poster || "",
    genres: Array.isArray(genres) ? genres : [genres],
    plot: item.description || "Sinopsis belum tersedia.",
    rating: Number(item.imdbRating) || 0,
    runtime: item.runtime || "Tidak diketahui",
    category: mediaType === "series" ? "Serial" : "Film",
    imdbId: item.imdb_id || item.id,
    country: country || item.country || "",
    mediaType
  };
}

async function getExtraMovie(
  item: ExtraMovie
): Promise<Movie | null> {
  try {
    const response = await fetch(
      `${API_URL}/meta/${item.type}/${item.id}.json`
    );

    if (!response.ok) return null;

    const result = await response.json();

    if (!result.meta) return null;

    return mapMovie(
      result.meta,
      item.country,
      item.title,
      item.type
    );
  } catch (error) {
    console.error(`Gagal mengambil ${item.title}:`, error);
    return null;
  }
}

export async function getMovies(): Promise<Movie[]> {
  const response = await fetch(
    `${API_URL}/catalog/movie/top.json`
  );

  if (!response.ok) {
    throw new Error("Gagal mengambil data film dari server.");
  }

  const result = await response.json();
  const data = result.metas || [];

  const popularMovies: Movie[] = data.map((item: any) =>
    mapMovie(item)
  );

  const additionalResults = await Promise.all(
    extraMovies.map((item) => getExtraMovie(item))
  );

  const additionalMovies = additionalResults.filter(
    (movie): movie is Movie => movie !== null
  );

  const allMovies = [
    ...popularMovies,
    ...additionalMovies
  ];

  return Array.from(
    new Map(
      allMovies.map((movie) => [
        movie.imdbId || movie.id,
        movie
      ])
    ).values()
  );
}
