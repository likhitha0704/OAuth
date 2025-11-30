import { jwtDecode } from "jwt-decode";
import { Link, useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  let user = null;

  if (token) {
    user = jwtDecode(token);
    console.log("Decoded:", user);
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/"); // Redirect to login page
  };

  return (
    <div className="home-container">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">MyApp</h2>

        <div className="nav-links">
          <Link to="/admin">Admin</Link>

          {/* Logout Button */}
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>

          {/* <span className="user-name">{user?.name || "User"}</span> */}
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <section className="home-content">
        <div className="welcome-box">
          <h1>Welcome, {user?.name || "User"} 🎉</h1>
          <p>You are now logged into your account.</p>
          <Link to="/admin" className="btn-primary">
            Go to Admin Page
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
