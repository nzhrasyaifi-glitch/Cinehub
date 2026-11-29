import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import Feedback from "../components/Feedback";
import { useMovies } from "../hooks/useMovies";

export default function Home() {
  const { movies, loading, error, reload } = useMovies();

  const popular = [...movies]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8);

  return (
    <div>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">DISCOVER • WATCH • REPEAT</span>
          <h1>
            Setiap film punya
            <br />
            <em>cerita.</em> Temukan milikmu.
          </h1>
          <p>
            Jelajahi koleksi film, temukan tontonan baru, dan simpan
            film yang ingin kamu nikmati.
          </p>
          <Link className="button gold" to="/katalog">
            Jelajahi Katalog <span>→</span>
          </Link>
        </div>

        <div className="hero-art">
          <div className="hero-orbit">C</div>
          <div className="hero-note">
            A WORLD OF
            <br />
            MOVIES
          </div>
        </div>

        <div className="hero-bottom">
          <span>01 / MOVIE DISCOVERY</span>
          <span>CURATED FOR YOU</span>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">PILIHAN PENONTON</span>
            <h2>Film Populer</h2>
          </div>
          <Link to="/katalog" className="text-link">
            Lihat semua →
          </Link>
        </div>

        <Feedback
          loading={loading}
          error={error}
          onRetry={reload}
        />

        {!loading && !error && (
          <div className="movie-grid">
            {popular.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>

      <section className="discover-strip">
        <div>
          <span className="eyebrow">YOUR NEXT FAVORITE</span>
          <h2>Belum tahu mau nonton apa?</h2>
          <p>Mulai dari katalog dan temukan film sesuai seleramu.</p>
        </div>
        <Link to="/katalog" className="button outline">
          Cari Film
        </Link>
      </section>
    </div>
  );
}