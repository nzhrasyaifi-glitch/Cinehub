
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import Feedback from "../components/Feedback";
import { useMovies } from "../hooks/useMovies";

const PAGE_SIZE = 12;

export default function Catalog() {
  const { movies, loading, error, reload } = useMovies();
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("q") || "";
  const country = searchParams.get("country") || "";
  const genre = searchParams.get("genre") || "";
  const sort = searchParams.get("sort") || "rating";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  const countries = useMemo(
    () =>
      Array.from(
        new Set(
          movies
            .map((movie) => movie.country?.trim())
            .filter((item): item is string => Boolean(item))
        )
      ).sort(),
    [movies]
  );

  const genres = useMemo(
    () =>
      Array.from(
        new Set(movies.flatMap((movie) => movie.genres))
      ).sort(),
    [movies]
  );

  const filteredMovies = useMemo(() => {
    const result = movies.filter((movie) => {
      const matchesSearch = movie.title
        .toLowerCase()
        .includes(query.toLowerCase());

      const matchesCountry =
        !country ||
        movie.country?.toLowerCase() === country.toLowerCase();

      const matchesGenre =
        !genre ||
        movie.genres.some(
          (item) => item.toLowerCase() === genre.toLowerCase()
        );

      return matchesSearch && matchesCountry && matchesGenre;
    });

    if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sort === "newest") {
      result.sort((a, b) => Number(b.year) - Number(a.year));
    } else if (sort === "oldest") {
      result.sort((a, b) => Number(a.year) - Number(b.year));
    } else if (sort === "name") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [movies, query, country, genre, sort]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredMovies.length / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);

  const visibleMovies = filteredMovies.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    params.delete("page");
    setSearchParams(params);
  }

  return (
    <section className="section catalog-page">
      <div className="page-heading">
        <span className="eyebrow">EXPLORE COLLECTION</span>
        <h1>Katalog Film</h1>
        <p>
          Temukan film berdasarkan judul, negara, genre, dan rating.
        </p>
      </div>

      <div className="catalog-toolbar">
        <SearchBar
          value={query}
          onChange={(value) => updateParam("q", value)}
        />

        <select
          value={country}
          onChange={(event) =>
            updateParam("country", event.target.value)
          }
          aria-label="Filter negara"
        >
          <option value="">Semua Negara</option>
          {countries.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={genre}
          onChange={(event) =>
            updateParam("genre", event.target.value)
          }
          aria-label="Filter genre"
        >
          <option value="">Semua Genre</option>
          {genres.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(event) =>
            updateParam("sort", event.target.value)
          }
          aria-label="Urutkan film"
        >
          <option value="rating">Rating Tertinggi</option>
          <option value="newest">Tahun Terbaru</option>
          <option value="oldest">Tahun Terlama</option>
          <option value="name">Nama A-Z</option>
        </select>
      </div>

      <div className="result-info">
        Menampilkan {filteredMovies.length} film
      </div>

      <Feedback
        loading={loading}
        error={error}
        onRetry={reload}
        empty={!loading && !error && filteredMovies.length === 0}
      />

      {!loading && !error && visibleMovies.length > 0 && (
        <>
          <div className="movie-grid">
            {visibleMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(nextPage) => {
              const params = new URLSearchParams(searchParams);
              params.set("page", String(nextPage));
              setSearchParams(params);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        </>
      )}
    </section>
  );
}
