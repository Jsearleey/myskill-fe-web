import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NAV_ITEMS = [
  { label: "Beranda", path: "/" },
  { label: "Tersimpan", path: "/saved" },
  { label: "Progress", path: "/progress" },
  { label: "Profil", path: "/profile" },
];

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <header className="bg-primary text-white sticky top-0 z-10 shadow-md">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between flex-wrap gap-2">
        <div>
          <Link to="/" className="font-bold text-lg">
            My Skill
          </Link>
          <p className="text-xs text-emerald-100">Halo, {user?.name} 👋</p>
        </div>

        <nav className="flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-sm px-3 py-1.5 rounded-lg transition ${
                location.pathname === item.path
                  ? "bg-white/20 font-semibold"
                  : "hover:bg-white/10"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <button
            onClick={logout}
            className="text-sm bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition ml-1"
          >
            Keluar
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
