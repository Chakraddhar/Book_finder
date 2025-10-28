import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="nav-bar">
      <Link to="/" className="nav-icon">
        📚 Book Finder
      </Link>
    </nav>
  );
}

export default Navbar;
