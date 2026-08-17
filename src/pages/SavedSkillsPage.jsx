import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import BookmarkButton from "../components/BookmarkButton";

const SavedSkillsPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookmarks = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/bookmarks");
      setItems(data);
    } catch (err) {
      console.error("Gagal memuat bookmark:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookmarks();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-6">
        <h1 className="text-xl font-bold text-slate-800">Skill Tersimpan</h1>
        <p className="text-slate-500 text-sm mb-6">
          Tutorial yang ingin kamu pelajari kembali.
        </p>

        {loading ? (
          <p className="text-slate-500 text-center py-10">Memuat...</p>
        ) : items.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-slate-100">
            <p className="text-slate-600 font-medium">Belum ada skill tersimpan</p>
            <p className="text-slate-400 text-sm mt-1 mb-4">
              Temukan tutorial yang menarik dan simpan untuk dipelajari nanti.
            </p>
            <Link
              to="/"
              className="inline-block bg-primary text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-primary-dark transition"
            >
              Jelajahi Skill
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {items.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition border border-slate-100 relative"
              >
                <Link to={`/content/${item._id}`}>
                  <div className="h-36 bg-slate-200">
                    {item.thumbnail ? (
                      <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">
                        Tidak ada gambar
                      </div>
                    )}
                  </div>
                  <div className="p-4 pr-12">
                    <span className="text-xs font-medium text-accent uppercase">
                      {item.category?.name}
                    </span>
                    <h3 className="font-semibold text-slate-800 mt-1 line-clamp-2">{item.title}</h3>
                    <p className="text-sm text-slate-500 mt-1 line-clamp-2">{item.summary}</p>
                  </div>
                </Link>
                <div className="absolute top-3 right-3">
                  <BookmarkButton contentId={item._id} initialBookmarked={true} size="sm" />
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default SavedSkillsPage;
