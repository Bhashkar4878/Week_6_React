import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import MovieCard from "../components/MovieCard";

function Favorites(){
    const {favorites} = useContext(FavoritesContext);
    return(
        <div className="container">
            <h2>My Favorites</h2>

            {favorites.length ===0 ? (
                <p>You havent added any favorites</p>
            ):(
                <div className="movies-grid">
                    {favorites.map((movie)=>(
                        <MovieCard key={movie.imdbID} movie={movie}/>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Favorites;