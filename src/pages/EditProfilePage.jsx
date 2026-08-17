import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

const EditProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: user?.name || "",
    school: user?.school || "",
    major: user?.major || "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await updateProfile(form);
      setSuccess(true);
      setTimeout(() => navigate("/profile"), 1200);
    } catch (err) {
      setError(err.response?.data?.message || "Gagal menyimpan perubahan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-md mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h1 className="text-xl font-bold text-slate-800 mb-1">Edit Profil</h1>
          <p className="text-slate-500 text-sm mb-6">Perbarui informasi akunmu.</p>

          {success && (
            <div className="bg-primary/10 text-primary text-sm px-4 py-2 rounded-lg mb-4">
              Perubahan berhasil disimpan ✓
            </div>
          )}
          {error && (
            <div className="bg-danger/10 text-danger text-sm px-4 py-2 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700">Nama Lengkap</label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Email</label>
              <input
                type="email"
                value={user?.email}
                disabled
                className="mt-1 w-full border border-slate-200 bg-slate-50 rounded-lg px-3 py-2 text-slate-400"
              />
              <p className="text-xs text-slate-400 mt-1">Email tidak dapat diubah</p>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Sekolah</label>
              <input
                type="text"
                name="school"
                value={form.school}
                onChange={handleChange}
                className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Jurusan</label>
              <input
                type="text"
                name="major"
                value={form.major}
                onChange={handleChange}
                className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-2.5 rounded-lg transition disabled:opacity-60"
            >
              {loading ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default EditProfilePage;
