import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login", { replace: true });
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-2xl sticky top-0 z-50">
      <div className="logo text-2xl font-extrabold tracking-widest animate-pulse">NextUI</div>
      <div className="flex space-x-6">
        {["/dashboard", "/about", "/contact"].map((path, idx) => (
          <NavLink
            key={idx}
            to={path}
            className={({ isActive }) =>
              `transition-all duration-300 font-semibold hover:text-yellow-300 ${
                isActive ? "text-yellow-400 underline underline-offset-4" : ""
              }`
            }
          >
            {path === "/dashboard" ? "Home" : path.replace("/", "").replace("-", " ").toUpperCase()}
          </NavLink>
        ))}
      </div>
      {isLoggedIn && (
        <button
          onClick={handleLogout}
          className="bg-red-500 px-4 py-2 rounded-xl shadow-lg hover:bg-red-600 transform hover:scale-105 transition-all duration-300"
        >
          Logout
        </button>
      )}
    </nav>
  );
}
