import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/marstech-logo.png";

export default function Dashboard({ setToken, token }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const hasShownToast = useRef(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!hasShownToast.current && location.state?.loginSuccess) {
      toast.success("Login successful!");
      hasShownToast.current = true;

      // Clear the state so it won’t trigger again
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  useEffect(() => {
    if (!token) return; // don't fetch if not logged in

    fetch("http://localhost:3000/api/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.user) {
          setUser(data.user);
        } else {
          toast.error("Failed to load user profile");
        }
      })
      .catch(() => toast.error("Failed to load user profile"));
  }, [token]);

  const handleLogout = async () => {
    const confirmLogout = window.confirm("Are you sure you want to log out?");
    if (!confirmLogout) return;

    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/api/logout", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        setToken(null);
        localStorage.removeItem("token");
        localStorage.setItem("logoutSuccess", "true");

        navigate("/login", {
          state: { logoutSuccess: true },
          replace: true,
        });
      } else {
        console.error("Logout failed");
      }
    } catch (err) {
      console.error("Logout API error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100 w-full">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-900 text-white flex flex-col">
        <div className="py-6 flex items-center justify-center space-x-2">
          <img src={logo} alt="Marstech Logo" className="h-12 w-auto" />
          <span className="text-2xl font-bold">Marstech</span>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <a
            href="#"
            className="block py-2 px-4 rounded hover:bg-blue-500 transition"
          >
            Home
          </a>
          <a
            href="#"
            className="block py-2 px-4 rounded hover:bg-blue-500 transition"
          >
            Profile
          </a>
          <a
            href="#"
            className="block py-2 px-4 rounded hover:bg-blue-500 transition"
          >
            Settings
          </a>
          <button
            onClick={handleLogout}
            disabled={loading}
            className="w-full text-left py-2 px-4 rounded hover:bg-blue-500 transition cursor-pointer flex gap-2 disabled:cursor-not-allowed"
          >
            {loading ? (
              <svg
                className="animate-spin h-5 w-5 mr-2 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8H4z"
                ></path>
              </svg>
            ) : null}
            {loading ? "Logging out..." : "Logout"}
          </button>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 bg-gray-900">
        {/* Header */}
        <header className="mb-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-100">Dashboard</h1>
          <p className="text-sm text-gray-100">
            Welcome back{user ? `, ${user.username}!` : "!"}
          </p>
        </header>

        {/* Profile Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Add more cards/components here */}
          <div className="p-6 bg-white rounded shadow">
            <h2 className="text-xl font-bold mb-2">Statistics</h2>
            <p>Some stats or chart here...</p>
          </div>
          <div className="p-6 bg-white rounded shadow">
            <h2 className="text-xl font-bold mb-2">Notifications</h2>
            <p>Recent notifications...</p>
          </div>
        </section>
      </main>
    </div>
  );
}
