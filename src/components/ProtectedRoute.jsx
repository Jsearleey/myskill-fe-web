import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Membungkus halaman yang wajib login (Halaman Utama & Detail)
// Jika belum login, otomatis diarahkan ke halaman login
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default ProtectedRoute;
