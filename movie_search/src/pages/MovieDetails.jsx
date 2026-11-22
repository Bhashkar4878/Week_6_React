import { useEffect,useState } from "react";
import { useParams,Link } from "react-router-dom";

function MovieDetails(){
    const {id} =useParams();

    const [movie,setMovie]=useState(null);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");

    useEffect(()=>{
        const fetchMovieDetails=async()=>{
            setLoading(true);
            setError("");
            try{
                const apiKey= import.meta.env.VITE_OMDB_API_KEY;
                const response=await fetch(
                    `https://www.omdbapi.com/?i=${id}&plot=full&apikey=${apiKey}`
                );
                if (!response.ok){
                    throw new Error("something Went Wrong");
                }
                const data = await response.json();
                if (data.Response==="True"){
                    setMovie(data);
                }
                else{
                    setError(data.Error || "Movie not found.");
                }
            }
            catch(err){
                setError("Failed to fetch Movie");
            }
            finally{
                setLoading(false);
            }
        };
        fetchMovieDetails();
    },[id]);
    if(loading){
        return <h2 className="status">Loading movie details</h2>
    }
    if(error){
        return(
            <div className="status">
                <p className="error">{error}</p>
                <Link to="/">Back to Search</Link>
            </div>
        );
    }
    return (
        <div className="container">
            <h1>Movie Details</h1>
            <Link to="/">Back to Search</Link>
            <div className="movie-details">
                <img src= {movie.Poster !== "N/A" ? movie.Poster: "https://placehold.co/200x300?text=No+Poster"} alt={movie.Title} />
                <div className="movie-info">
                    <h1>{movie.Title}</h1>
                    <p><strong>Year:</strong> {movie.Year}</p>
                    <p><strong>Genre:</strong> {movie.Genre}</p>
                    <p><strong>IMDb Rating:</strong> {movie.imdbRating}</p>
                    <p><strong>Director:</strong> {movie.Director}</p>
                    <p><strong>Actors:</strong> {movie.Actors}</p>

                    <h3>Plot</h3>
                    <p>{movie.Plot}</p>
                </div>
            </div>
        </div>
    );
}

export default MovieDetails;