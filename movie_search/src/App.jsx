import { Route,Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Search from "./pages/Search";
import MovieDetails from "./pages/MovieDetails";
import "./App.css";

function App(){
  return (
    <>
    <Navbar/>

    <Routes>
      <Route path="/" element={<Search/>}/>
      <Route path="/movie/:id" element={<MovieDetails/>}/>

    </Routes>
    </>
  )
}

export default App;