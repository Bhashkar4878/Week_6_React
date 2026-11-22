import {Link} from "react-router-dom";

function Navbar(){
    return(
        <nav className="navbar">
            <Link to="/" className="logo">
                Movie Search
            </Link>
        </nav>
    )
}

export default Navbar;