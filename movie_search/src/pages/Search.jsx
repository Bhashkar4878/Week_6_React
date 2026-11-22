import { useState } from "react";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";


function Search(){
    const [search,setSerach]=useState("");
    const [movies,setMovies]=useState([]);
    const [loading,setLoading]=useState(false);
    const [error,setError]=useState("");
    const searchMovies= async (event) =>{
        event.preventDefault();
        if(!search.trim()){
            setError("Pleas Enter Movie Name");
            setMovies([]);
            return;
        }
        setLoading(true);
        setError("");
        setMovies([]);
        try{
            const apiKey=import.meta.env.VITE_OMDB_API_KEY;
            console.log("API Key:", apiKey ? "Available" : "Missing");
            const response =await fetch(
                `https://www.omdbapi.com/?s=${encodeURIComponent(search)}&apikey=${apiKey}`
            );
            if(!response.ok){
                throw new Error("Something Went Wrong");
            }
            const data = await response.json();
            if(data.Response==="True"){
                setMovies(data.Search);
            }
            else{
                setError(data.Error||"No Movies found.");
            }
        }catch(err){
            console.error("API Error:", err);
            setError(err.message || "Failed to fetch movies.");
        }
        finally{
            setLoading(false);
        }
    };
    return(
        <div className="container">
            <h1>Search Movies</h1>
            <p>Find your Movies</p>
            <form onSubmit={searchMovies}>
                <input type="text" placeholder="Enter Movie Title" value={search} 
                onChange={(event)=> setSerach(event.target.value)}
                />
                <button type="submit" disabled={loading}>
                    Search
                </button>
            </form>

            {loading && <Loader/>}
            {error && (
                <div className="error-box">
                    <p>{error}</p>
                    <button onClick={searchMovies}>Try Again</button>
                 </div>
            )}
            {!loading && !error && movies.length > 0 && (
            <div className="movies-grid">
                {movies.map((movie)=>(
                    <MovieCard key={movie.imdbID} movie={movie}/>
                ))}
            </div>
            )}
            </div>
    );
}

export default Search;