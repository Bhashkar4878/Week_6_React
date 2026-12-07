import {Link} from "react-router-dom";
import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

function Navbar(){
     const { favorites } = useContext(FavoritesContext);
    return(
        <nav className="navbar">
            <Link to="/" className="logo">
                Movie Search
            </Link>
            <div className="nav-links">
                <Link to="/" end>Home</Link>
                <Link to="/favorites" className="favorite-link">
                Favourites <span className="favorite-count">({favorites.length})</span>
                </Link>
            </div>
        </nav>
    )
}

export default Navbar;