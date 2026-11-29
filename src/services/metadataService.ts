
import type { Movie } from "../types/movie";

type CinemetaMeta = {
  name?: string;
  description?: string;
  country?: string;
  language?: string;
  director?: string[];
  cast?: string[];
  awards?: string;
  website?: string;
  released?: string;
  runtime?: string;
  imdbRating?: string;
  links?: {
    name?: string;
    category?: string;
  }[];
};

async function translateToIndonesian(text: string): Promise<string> {
  if (!text) return "";

  try {
    const response = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=id&dt=t&q=${encodeURIComponent(text)}`
    );

    if (!response.ok) return text;

    const result = await response.json();

    return result[0].map((item: any) => item[0]).join("");
  } catch {
    return text;
  }
}

export async function getMovieMetadata(
  imdbId: string,
  mediaType: "movie" | "series" = "movie"
): Promise<Partial<Movie> | null> {
  if (!/^tt\d+$/.test(imdbId)) return null;

  try {
    const response = await fetch(
      `https://v3-cinemeta.strem.io/meta/${mediaType}/${imdbId}.json`
    );

    if (!response.ok) {
      throw new Error("Informasi tidak dapat diambil.");
    }

    const data = await response.json();
    const meta: CinemetaMeta | undefined = data.meta;

    if (!meta) return null;

    const directors =
      meta.director ||
      meta.links
        ?.filter((item) => item.category === "director")
        .map((item) => item.name || "")
        .filter(Boolean) ||
      [];

    const translatedPlot = await translateToIndonesian(
      meta.description || ""
    );

    return {
      originalTitle: meta.name,
      plot: translatedPlot || "Sinopsis belum tersedia.",
      country: meta.country || undefined,
      language: meta.language || undefined,
      director: directors,
      cast: meta.cast || [],
      awards: meta.awards || undefined,
      website: meta.website || undefined,
      releaseDate: meta.released || undefined,
      runtime: meta.runtime || undefined,
      rating: Number(meta.imdbRating) || undefined
    };
  } catch (error) {
    console.error("Gagal mengambil informasi:", error);
    return null;
  }
}
