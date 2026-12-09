import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "./Loader";

// Si no hay usuario logueado, redirige al login.
// Mientras Firebase verifica la sesión, muestra el spinner.
export default function ProtectedRoute({ children }) {
  const { usuario, cargando } = useAuth();

  if (cargando) return <Loader />;
  if (!usuario) return <Navigate to="/login" replace />;

  return children;
}