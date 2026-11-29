
import { Link } from "react-router-dom";
import type { Movie } from "../types/movie";
import { useFavorites } from "../context/FavoritesContext";

export default function MovieCard({ movie }: { movie: Movie }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(movie.id);

  return (
    <article className="movie-card">
      <div className="poster-wrap">
        {movie.poster ? (
          <img
            src={movie.poster}
            alt={`Poster ${movie.title}`}
            loading="lazy"
          />
        ) : (
          <div className="poster-fallback">CINEHUB</div>
        )}

        <button
          className={favorite ? "favorite-btn active" : "favorite-btn"}
          onClick={() => toggleFavorite(movie.id)}
          aria-label="Ubah favorit"
        >
          {favorite ? "♥" : "♡"}
        </button>

        <span className="rating">
          ★ {movie.rating ? movie.rating.toFixed(1) : "N/A"}
        </span>
      </div>

      <div className="movie-info">
        <Link
          to={`/film/${encodeURIComponent(movie.id)}`}
          className="movie-title"
        >
          {movie.title}
        </Link>

        <p>
          {movie.year} <span>•</span>{" "}
          {movie.genres.slice(0, 2).join(", ") || movie.category}
        </p>
      </div>
    </article>
  );
}
