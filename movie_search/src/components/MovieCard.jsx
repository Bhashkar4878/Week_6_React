import {Link} from "react-router-dom";

function MovieCard({movie}){
    return (
        <div className="movie-card">
            <img src= {movie.Poster !== "N/A" ? movie.Poster: "https://placehold.co/200x300?text=No+Poster"} alt={movie.Title} />
            <h3>{movie.Title}</h3>
            <p>Year: {movie.Year}</p>

            <Link to={`/movie/${movie.imdbID}`}>
             View Details
            </Link>
        </div>
    )
}

export default MovieCard;