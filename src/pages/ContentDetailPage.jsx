import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import BookmarkButton from "../components/BookmarkButton";

const getYoutubeEmbedUrl = (url) => {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
};

const ContentDetailPage = () => {
  const { id } = useParams();
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [progressPercent, setProgressPercent] = useState(0);
  const [completing, setCompleting] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/contents/${id}`);
        setContent(data);
        // otomatis tandai "sedang dipelajari"
        await api.post(`/progress/${id}/view`);
        setProgressPercent(50);
      } catch (err) {
        setError(err.response?.data?.message || "Gagal memuat konten");
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  const handleMarkComplete = async () => {
    setCompleting(true);
    try {
      await api.post(`/progress/${id}/complete`);
      setProgressPercent(100);
    } catch (err) {
      console.error("Gagal update progress:", err);
    } finally {
      setCompleting(false);
    }
  };

  if (loading) {
    return <p className="text-center py-20 text-slate-500">Memuat konten...</p>;
  }

  if (error || !content) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500 mb-4">{error || "Konten tidak ditemukan"}</p>
        <Link to="/" className="text-primary font-semibold hover:underline">
          &larr; Kembali ke Halaman Utama
        </Link>
      </div>
    );
  }

  const embedUrl = getYoutubeEmbedUrl(content.videoUrl);
  const isElectrical = content.category?.type === "kendaraan" &&
    content.category?.name?.toLowerCase().includes("kelistrikan") ||
    content.category?.name?.toLowerCase().includes("listrik");

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 py-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-xs font-semibold text-accent uppercase">
              {content.category?.name} · {content.difficulty}
            </span>
            <h1 className="text-2xl font-bold text-slate-800 mt-2">{content.title}</h1>
            <p className="text-slate-500 mt-2">{content.summary}</p>
          </div>
          <BookmarkButton contentId={content._id} />
        </div>

        {isElectrical && (
          <div className="mt-4 bg-warning/10 border border-warning/30 rounded-xl p-4 flex gap-3">
            <span className="text-xl">⚠️</span>
            <div>
              <p className="font-semibold text-amber-800 text-sm">Keselamatan Kerja</p>
              <p className="text-amber-700 text-sm mt-1">
                Pastikan sumber listrik sudah dimatikan sebelum melakukan pekerjaan. Jika tidak
                yakin, mintalah bantuan teknisi yang kompeten.
              </p>
            </div>
          </div>
        )}

        {embedUrl && (
          <div className="mt-5 aspect-video rounded-xl overflow-hidden shadow">
            <iframe
              src={embedUrl}
              title={content.title}
              className="w-full h-full"
              allowFullScreen
            />
          </div>
        )}

        {content.tools?.length > 0 && (
          <div className="mt-6 bg-white rounded-xl p-4 shadow-sm border border-slate-100">
            <h2 className="font-semibold text-slate-800 mb-2">Alat & Bahan</h2>
            <ul className="list-disc list-inside text-slate-600 space-y-1 text-sm">
              {content.tools.map((tool, idx) => (
                <li key={idx}>{tool}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6">
          <h2 className="font-semibold text-slate-800 mb-2">Tentang Praktik Ini</h2>
          <p className="text-slate-600 leading-relaxed whitespace-pre-line">
            {content.articleBody}
          </p>
        </div>

        {content.steps?.length > 0 && (
          <div className="mt-6">
            <h2 className="font-semibold text-slate-800 mb-3">Langkah-Langkah</h2>
            <ol className="space-y-3">
              {content.steps
                .sort((a, b) => a.stepNumber - b.stepNumber)
                .map((step) => (
                  <li
                    key={step.stepNumber}
                    className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 flex gap-3"
                  >
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary text-white text-sm font-semibold flex items-center justify-center">
                      {step.stepNumber}
                    </span>
                    <p className="text-slate-600 text-sm">{step.instruction}</p>
                  </li>
                ))}
            </ol>
          </div>
        )}

        {/* Progress Praktik */}
        <div className="mt-6 bg-white rounded-xl p-4 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-semibold text-slate-800">Progress Praktik</h2>
            <span className="text-sm text-slate-500">{progressPercent}%</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-3">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          {progressPercent >= 100 ? (
            <p className="text-primary font-semibold text-sm">Praktik Selesai ✓</p>
          ) : (
            <button
              onClick={handleMarkComplete}
              disabled={completing}
              className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-2 rounded-lg transition text-sm disabled:opacity-60"
            >
              {completing ? "Menyimpan..." : "Tandai Sudah Dipelajari"}
            </button>
          )}
        </div>

        <p className="text-xs text-slate-400 mt-6">
          Dibuat oleh {content.createdBy?.name} · {content.viewCount} kali dilihat
        </p>
      </main>
    </div>
  );
};

export default ContentDetailPage;
