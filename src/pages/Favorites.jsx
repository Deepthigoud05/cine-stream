import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

function Favorites() {
  const { favorites, removeFavorite } =
    useContext(FavoritesContext);

  return (
    <div>
      <h1>My Favorites</h1>

      <div className="movies-grid">
        {favorites.length === 0 ? (
          <p>No favorite movies yet.</p>
        ) : (
          favorites.map((movie) => (
            <div
              key={movie.id}
              className="movie-card"
            >
              <img
                loading="lazy"
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
              />

              <h3>{movie.title}</h3>

              <p>
                {movie.release_date?.split("-")[0]}
              </p>

              <button
                className="remove-btn"
                onClick={() =>
                  removeFavorite(movie.id)
                }
              >
                ❌ Remove
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Favorites;