import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import BookmarkButton from "../components/BookmarkButton";

const DIFFICULTY_LABEL = { pemula: "Pemula", menengah: "Menengah", mahir: "Mahir" };

const HomePage = () => {
  const { user } = useAuth();
  const [contents, setContents] = useState([]);
  const [activeType, setActiveType] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());

  const fetchContents = async () => {
    setLoading(true);
    try {
      const params = {};
      if (activeType) params.type = activeType;
      if (difficulty) params.difficulty = difficulty;
      if (search) params.search = search;
      const { data } = await api.get("/contents", { params });
      setContents(data);
    } catch (err) {
      console.error("Gagal memuat konten:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchBookmarkIds = async () => {
    try {
      const { data } = await api.get("/bookmarks");
      setBookmarkedIds(new Set(data.map((c) => c._id)));
    } catch (err) {
      console.error("Gagal memuat bookmark:", err);
    }
  };

  useEffect(() => {
    fetchContents();
    fetchBookmarkIds();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeType, difficulty]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchContents();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 py-6">
        <h1 className="text-xl font-bold text-slate-800">
          Halo, {user?.name} 👋
        </h1>
        <p className="text-slate-500 text-sm mb-4">Siap belajar skill baru hari ini?</p>

        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="mb-4">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari tutorial, praktek, atau skill..."
            className="w-full border border-slate-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </form>

        {/* Filter kategori */}
        <div className="flex gap-2 mb-3 flex-wrap">
          {[
            { label: "Semua", value: "" },
            { label: "Kendaraan", value: "kendaraan" },
            { label: "Rumah", value: "rumah" },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveType(tab.value)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                activeType === tab.value
                  ? "bg-primary text-white"
                  : "bg-white text-slate-600 border border-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Filter difficulty */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {[
            { label: "Semua Level", value: "" },
            { label: "Pemula", value: "pemula" },
            { label: "Menengah", value: "menengah" },
            { label: "Mahir", value: "mahir" },
          ].map((d) => (
            <button
              key={d.value}
              onClick={() => setDifficulty(d.value)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition ${
                difficulty === d.value
                  ? "bg-accent text-white border-accent"
                  : "bg-white text-slate-500 border-slate-200"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>

        {/* List konten */}
        {loading ? (
          <p className="text-slate-500 text-center py-10">Memuat konten...</p>
        ) : contents.length === 0 ? (
          <p className="text-slate-500 text-center py-10">Belum ada konten untuk filter ini.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {contents.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition border border-slate-100 relative"
              >
                <Link to={`/content/${item._id}`}>
                  <div className="h-36 bg-slate-200">
                    {item.thumbnail ? (
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">
                        Tidak ada gambar
                      </div>
                    )}
                  </div>
                  <div className="p-4 pr-12">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-accent uppercase">
                        {item.category?.name}
                      </span>
                      <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">
                        {DIFFICULTY_LABEL[item.difficulty]}
                      </span>
                    </div>
                    <h3 className="font-semibold text-slate-800 mt-1 line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1 line-clamp-2">{item.summary}</p>
                  </div>
                </Link>
                <div className="absolute top-3 right-3">
                  <BookmarkButton
                    contentId={item._id}
                    initialBookmarked={bookmarkedIds.has(item._id)}
                    size="sm"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default HomePage;
