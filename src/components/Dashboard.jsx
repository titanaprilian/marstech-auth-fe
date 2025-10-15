import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/marstech-logo.png";

export default function Dashboard({ setToken, token }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const hasShownToast = useRef(false);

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
    const confirm = window.confirm("Are you sure you want to log out?");
    if (!confirm) return; // User canceled

    setToken(null);
    localStorage.removeItem("token");

    try {
      // 2️⃣ Call backend logout API
      await fetch("http://localhost:3000/api/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (err) {
      console.error("Logout API error:", err);
    }

    // 3️⃣ Redirect to login page
    navigate("/login", {
      state: { logoutSuccess: true },
      replace: true,
    });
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
            className="w-full text-left py-2 px-4 rounded hover:bg-blue-500 transition cursor-pointer"
          >
            Logout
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
