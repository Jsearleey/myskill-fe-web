import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import Navbar from "../components/Navbar";

const LearningProgressPage = () => {
  const [summary, setSummary] = useState({ total: 0, sedang: 0, selesai: 0 });
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgress = async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/progress");
        setSummary(data.summary);
        setItems(data.items);
      } catch (err) {
        console.error("Gagal memuat progress:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProgress();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-6">
        <h1 className="text-xl font-bold text-slate-800">Progress Belajar</h1>
        <p className="text-slate-500 text-sm mb-6">Pantau perkembangan praktikmu di sini.</p>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-xl p-4 text-center border border-slate-100">
            <p className="text-2xl font-bold text-slate-800">{summary.total}</p>
            <p className="text-xs text-slate-500 mt-1">Total Dipelajari</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center border border-slate-100">
            <p className="text-2xl font-bold text-warning">{summary.sedang}</p>
            <p className="text-xs text-slate-500 mt-1">Sedang Dipelajari</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center border border-slate-100">
            <p className="text-2xl font-bold text-primary">{summary.selesai}</p>
            <p className="text-xs text-slate-500 mt-1">Selesai</p>
          </div>
        </div>

        {loading ? (
          <p className="text-slate-500 text-center py-10">Memuat...</p>
        ) : items.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-slate-100">
            <p className="text-slate-600 font-medium">Belum ada progress belajar</p>
            <p className="text-slate-400 text-sm mt-1 mb-4">
              Buka salah satu tutorial untuk mulai belajar.
            </p>
            <Link
              to="/"
              className="inline-block bg-primary text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-primary-dark transition"
            >
              Jelajahi Skill
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((p) => (
              <Link
                key={p._id}
                to={`/content/${p.content?._id}`}
                className="block bg-white rounded-xl p-4 border border-slate-100 hover:shadow-md transition"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-slate-800">{p.content?.title}</h3>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      p.status === "selesai"
                        ? "bg-primary/10 text-primary"
                        : "bg-warning/10 text-amber-700"
                    }`}
                  >
                    {p.status === "selesai" ? "Selesai" : "Sedang Dipelajari"}
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      p.status === "selesai" ? "bg-primary" : "bg-warning"
                    }`}
                    style={{ width: `${p.percentage}%` }}
                  />
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default LearningProgressPage;
