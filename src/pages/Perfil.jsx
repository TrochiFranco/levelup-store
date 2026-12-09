import { useNavigate } from "react-router-dom";
import { Container, Button } from "react-bootstrap";
import { Helmet } from "react-helmet-async";
import { FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import CajaFormulario from "../components/CajaFormulario";

export default function Perfil() {
  const { usuario, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  const handleSalir = async () => {
    await cerrarSesion();
    navigate("/");
  };

  return (
    <Container>
      <Helmet>
        <title>Mi perfil | LEVELUP STORE</title>
        <meta name="description" content="Tu perfil en LEVELUP STORE." />
      </Helmet>

      <CajaFormulario className="text-center">
        <FaUserCircle size={64} color="#8b5cf6" />
        <h2 className="mt-3">Mi perfil</h2>
        <p>Sesión iniciada como:</p>
        <p style={{ color: "#22d3ee" }}>{usuario.email}</p>
        <Button variant="outline-danger" onClick={handleSalir}>
          <FaSignOutAlt /> Cerrar sesión
        </Button>
      </CajaFormulario>
    </Container>
  );
}