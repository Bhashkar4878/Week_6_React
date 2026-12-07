import { useContext } from "react";
import {Link} from "react-router-dom";
import { FavoritesContext } from "../context/FavoritesContext";
function MovieCard({movie}){
    const context = useContext(FavoritesContext);
    if (!context) {
    console.error("FavoritesProvider is missing!");
    return <p>Favorites context not available.</p>;
  }
    const {favorites, addFavorite,removeFavorite} = useContext(FavoritesContext);

    const isFavorite= favorites.some(
        (item)=> item.imdbID===movie.imdbID
    );
    
    const handleFavorite=()=>{
        console.log("Favourite button clicked:", movie.Title);
        if(isFavorite){
            removeFavorite(movie.imdbID);
        }
        else{
            addFavorite(movie);
        }
    };
    return (
        <div className="movie-card">
            <img src= {movie.Poster !== "N/A" ? movie.Poster: "https://placehold.co/200x300?text=No+Poster"} alt={movie.Title} />
            <h3>{movie.Title}</h3>
            <p>Year: {movie.Year}</p>

            <Link to={`/movie/${movie.imdbID}`}>
             View Details
            </Link>
            <button onClick={handleFavorite}>
                { isFavorite ? "Remove Favorite" : "Add Favorite"}
            </button>
        </div>
    );
}

export default MovieCard;