import { useState } from "react";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";
import useMovies from "../hooks/useMOvies";

function Search() {
  const [searchTerm, setSearchTerm] = useState("");

  const { movies, loading, error, searchMovies } = useMovies();

  const handleSearch = (e) => {
    e.preventDefault();
    searchMovies(searchTerm);
  };

  return (
    <div className="container">
      <h2>Search Movies</h2>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter movie name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <button type="submit">Search</button>
      </form>

      {loading && <Loader />}

      {!loading && error && <p>{error}</p>}

      {!loading && !error && (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Search;