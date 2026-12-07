import { Route,Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Search from "./pages/Search";
import MovieDetails from "./pages/MovieDetails";
import "./App.css";
import Favorites from "./pages/Favorites";

function App(){
  return (
    <>
    <Navbar/>

    <Routes>
      <Route path="/" element={<Search/>}/>
      <Route path="/movie/:id" element={<MovieDetails/>}/>
      <Route path="/favorites" element={<Favorites/>}/>
    </Routes>
    </>
  )
}

export default App;