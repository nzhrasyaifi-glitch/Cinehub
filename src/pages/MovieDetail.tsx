
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useMovies } from "../hooks/useMovies";
import { useFavorites } from "../context/FavoritesContext";
import { getMovieMetadata } from "../services/metadataService";
import type { Movie } from "../types/movie";

export default function MovieDetail() {
  const { id } = useParams();
  const { movies, loading, error } = useMovies();
  const { toggleFavorite, isFavorite } = useFavorites();

  const [metadata, setMetadata] = useState<Partial<Movie> | null>(null);
  const [metadataLoading, setMetadataLoading] = useState(false);

  const movie = movies.find(
    (item) => item.id === decodeURIComponent(id || "")
  );

  useEffect(() => {
    let active = true;

    async function loadMetadata() {
      if (!movie?.imdbId) {
        setMetadata(null);
        return;
      }

      setMetadataLoading(true);

      const result = await getMovieMetadata(
        movie.imdbId,
        movie.mediaType || "movie"
      );

      if (active) {
        setMetadata(result);
        setMetadataLoading(false);
      }
    }

    void loadMetadata();

    return () => {
      active = false;
    };
  }, [movie?.imdbId, movie?.mediaType]);

  if (loading) {
    return (
      <div className="feedback">
        <h2>Memuat informasi...</h2>
        <p>Mohon tunggu sebentar.</p>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="feedback">
        <h2>Film atau serial tidak ditemukan</h2>
        <p>Konten yang kamu cari tidak tersedia.</p>
        <Link to="/katalog" className="button gold">
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  const detail = { ...movie, ...metadata };
  const favorite = isFavorite(movie.id);
  const isSeries = movie.mediaType === "series";

  return (
    <section className="section movie-detail-page">
      <Link to="/katalog" className="back-link">
        ← Kembali ke Katalog
      </Link>

      <div className="detail-layout">
        <div className="detail-poster">
          {movie.poster ? (
            <img src={movie.poster} alt={movie.title} />
          ) : (
            <div className="poster-placeholder">
              POSTER TIDAK TERSEDIA
            </div>
          )}
        </div>

        <div className="detail-content">
          <span className="eyebrow">
            {isSeries ? "DETAIL SERIAL" : "DETAIL FILM"}
          </span>

          <h1>{movie.title}</h1>

          {detail.originalTitle &&
            detail.originalTitle !== movie.title && (
              <p className="original-title">
                Judul asli: {detail.originalTitle}
              </p>
            )}

          <div className="detail-meta">
            <span>{detail.year}</span>

            {detail.releaseDate && (
              <span>
                {new Date(detail.releaseDate).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric"
                })}
              </span>
            )}

            <span>{detail.runtime}</span>
            <span>★ {detail.rating || "Belum ada rating"}</span>
          </div>

          <div className="genre-list">
            {detail.genres.map((genre) => (
              <span className="genre-tag" key={genre}>
                {genre}
              </span>
            ))}
          </div>

          <h3>Sinopsis</h3>

          <p className="detail-plot">
            {detail.plot || "Sinopsis belum tersedia."}
          </p>

          <div className="detail-extra-grid">
            <div className="detail-extra-item">
              <span>Negara Asal</span>
              <strong>{detail.country || "Belum tersedia"}</strong>
            </div>

            <div className="detail-extra-item">
              <span>Bahasa</span>
              <strong>{detail.language || "Belum tersedia"}</strong>
            </div>

            <div className="detail-extra-item">
              <span>Sutradara</span>
              <strong>
                {detail.director?.length
                  ? detail.director.join(", ")
                  : "Belum tersedia"}
              </strong>
            </div>

            <div className="detail-extra-item">
              <span>Pemeran</span>
              <strong>
                {detail.cast?.length
                  ? detail.cast.slice(0, 8).join(", ")
                  : "Belum tersedia"}
              </strong>
            </div>

            <div className="detail-extra-item">
              <span>Kategori</span>
              <strong>{isSeries ? "Serial" : "Film"}</strong>
            </div>

            <div className="detail-extra-item">
              <span>ID IMDb</span>
              <strong>{detail.imdbId || "Belum tersedia"}</strong>
            </div>
          </div>

          {detail.awards && (
            <div className="detail-awards">
              <h3>Penghargaan</h3>
              <p>{detail.awards}</p>
            </div>
          )}

          {detail.website && (
            <a
              href={detail.website}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              Kunjungi Situs Resmi →
            </a>
          )}

          {metadataLoading && (
            <p className="metadata-status">
              Memuat informasi tambahan...
            </p>
          )}

          {!metadataLoading && !metadata && (
            <p className="metadata-status">
              Beberapa informasi tambahan belum tersedia.
            </p>
          )}

          <button
            className="button gold favorite-detail-button"
            onClick={() => toggleFavorite(movie.id)}
          >
            {favorite ? "Hapus dari Favorit" : "Tambahkan ke Favorit"}
          </button>
        </div>
      </div>
    </section>
  );
}
