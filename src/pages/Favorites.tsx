import MovieCard from "../components/MovieCard";
import Feedback from "../components/Feedback";
import { useMovies } from "../hooks/useMovies";
import { useFavorites } from "../context/FavoritesContext";

export default function Favorites() {
  const { movies, loading, error, reload } = useMovies();
  const { favorites } = useFavorites();

  const favoriteMovies = movies.filter((movie) =>
    favorites.includes(movie.id)
  );

  return (
    <section className="section">
      <div className="page-heading">
        <span className="eyebrow">YOUR COLLECTION</span>
        <h1>Film Favorit</h1>
        <p>Daftar film yang kamu simpan untuk ditonton nanti.</p>
      </div>

      <Feedback
        loading={loading}
        error={error}
        onRetry={reload}
        empty={
          !loading &&
          !error &&
          favoriteMovies.length === 0
        }
        emptyMessage="Belum ada film favorit. Tambahkan film dari katalog."
      />

      {!loading && !error && favoriteMovies.length > 0 && (
        <div className="movie-grid">
          {favoriteMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </section>
  );
}