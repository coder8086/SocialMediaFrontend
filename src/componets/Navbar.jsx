import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:5000/users/loginUser", {
          withCredentials: true, // 👈 send cookies automatically
        });

        setUser(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch user");
        window.location.href = "/"; // redirect to login page
      }
    };

    fetchUser();
  }, []);

  const handleLogout = async () => {
    try {
      const res = await fetch("http://localhost:5000/auth/logout", {
        method: "POST",
        credentials: "include", // 👈 important for cookies
      });

      const data = await res.json();
      console.log(data.message);

      // Clear state
      setUser(null);
      window.location.href = "/"; // redirect to login page
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-600">
          Daregoan Takies
        </Link>

        {/* Links */}
        <div className="space-x-6 flex items-center">
          {error && <span className="text-red-500">{error}</span>}
          {user ? (
            <>
                         <img
    src="../assets/accountLogo.jpg"
    alt="img"
    className="w-5 h-5"
  />
              <span className="text-gray-700 font-medium">Hello, {user.name}</span>
 
              <button
                onClick={handleLogout}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
