import {
  useEffect,
  useState,
  useContext,
  useCallback,
} from "react";

import {
  fetchPopularMovies,
  searchMovies,
} from "../services/tmdbApi";

import useDebounce from "../hooks/useDebounce";
import useInfiniteScroll from "../hooks/useInfiniteScroll";

import { FavoritesContext } from "../context/FavoritesContext";

function Home() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);

  const { addFavorite } = useContext(FavoritesContext);

  const debouncedSearch = useDebounce(searchTerm, 500);

  const loadPopularMovies = async () => {
    try {
      const data = await fetchPopularMovies(page);

     setMovies((prev) => {
  const combined = [...prev, ...data];

  const uniqueMovies = combined.filter(
    (movie, index, self) =>
      index === self.findIndex((m) => m.id === movie.id)
  );

  return uniqueMovies;
});
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  const handleSearch = async () => {
    try {
      const data = await searchMovies(debouncedSearch);
      setMovies(data);
    } catch (error) {
      console.error("Error searching movies:", error);
    }
  };

  useEffect(() => {
    if (!searchTerm.trim()) {
      loadPopularMovies();
    }
  }, [page]);

  useEffect(() => {
    if (debouncedSearch.trim()) {
      handleSearch();
    } else {
      setMovies([]);
      setPage(1);
    }
  }, [debouncedSearch]);

  const loadMoreMovies = useCallback(() => {
    if (!searchTerm.trim()) {
      setPage((prev) => prev + 1);
    }
  }, [searchTerm]);

  const loaderRef = useInfiniteScroll(loadMoreMovies);

  return (
    <div>
      <h1>Cine Stream</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search Movies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="movies-grid">
        {movies.map((movie) => (
          <div key={movie.id} className="movie-card">
            <img
              loading="lazy"
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
            />

            <h3>{movie.title}</h3>

            <p>
              {movie.release_date?.split("-")[0]}
            </p>

            <p>⭐ {movie.vote_average}</p>

            <button
              className="fav-btn"
              onClick={() => addFavorite(movie)}
            >
              ❤️ Add Favorite
            </button>
          </div>
        ))}
      </div>

      <div
        ref={loaderRef}
        style={{
          height: "50px",
          textAlign: "center",
          margin: "20px",
        }}
      >
        Loading More Movies...
      </div>
    </div>
  );
}

export default Home;