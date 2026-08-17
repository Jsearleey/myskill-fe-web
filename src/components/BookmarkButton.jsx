import { useState } from "react";
import api from "../api/axios";

const BookmarkButton = ({ contentId, initialBookmarked = false, size = "md" }) => {
  const [bookmarked, setBookmarked] = useState(initialBookmarked);
  const [loading, setLoading] = useState(false);

  const handleToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (loading) return;
    setLoading(true);
    try {
      const { data } = await api.post(`/bookmarks/${contentId}`);
      setBookmarked(data.bookmarked);
    } catch (err) {
      console.error("Gagal update bookmark:", err);
    } finally {
      setLoading(false);
    }
  };

  const sizeClass = size === "sm" ? "w-8 h-8 text-sm" : "w-10 h-10 text-base";

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`${sizeClass} rounded-full flex items-center justify-center transition ${
        bookmarked
          ? "bg-primary text-white"
          : "bg-white text-slate-400 border border-slate-200 hover:text-primary"
      }`}
      aria-label={bookmarked ? "Hapus dari tersimpan" : "Simpan skill"}
    >
      {bookmarked ? "★" : "☆"}
    </button>
  );
};

export default BookmarkButton;
