import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

const ProfilePage = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-md mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold mx-auto">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <h1 className="font-bold text-lg text-slate-800 mt-3">{user?.name}</h1>
          <p className="text-slate-500 text-sm">{user?.email}</p>

          <div className="mt-6 text-left space-y-3">
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-500 text-sm">Sekolah</span>
              <span className="text-slate-800 text-sm font-medium">{user?.school || "-"}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-500 text-sm">Jurusan</span>
              <span className="text-slate-800 text-sm font-medium">{user?.major || "-"}</span>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <Link
              to="/profile/edit"
              className="block w-full bg-primary hover:bg-primary-dark text-white font-semibold py-2.5 rounded-lg transition text-sm"
            >
              Edit Profil
            </Link>
            <Link
              to="/saved"
              className="block w-full bg-white border border-slate-200 text-slate-700 font-semibold py-2.5 rounded-lg transition text-sm hover:bg-slate-50"
            >
              Skill Tersimpan
            </Link>
            <Link
              to="/progress"
              className="block w-full bg-white border border-slate-200 text-slate-700 font-semibold py-2.5 rounded-lg transition text-sm hover:bg-slate-50"
            >
              Progress Belajar
            </Link>
            <button
              onClick={logout}
              className="w-full bg-danger/10 text-danger font-semibold py-2.5 rounded-lg transition text-sm hover:bg-danger/20"
            >
              Keluar
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;
