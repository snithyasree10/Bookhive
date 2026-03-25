import { Link } from "react-router-dom";

function Navbar() {

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    window.location.reload();
  };

  return (

    <nav className="navbar">

      
      <h2 className="logo">Library</h2>

      
      <ul className="nav-links">

        <li><a href="#home">Home</a></li>
        <li><a href="#books">Books</a></li>
        <li><a href="#categories">Categories</a></li>
        <li><a href="#about">About</a></li>

        {currentUser?.role === "student" && (
          <li><Link to="/mybooks">My Books</Link></li>
        )}

        {currentUser?.role === "staff" && (
          <li><Link to="/borrowed">Borrowed List</Link></li>
        )}

      </ul>

      
      <div className="auth-links">

        {!currentUser && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {currentUser && (
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        )}

      </div>

    </nav>

  );

}

export default Navbar;