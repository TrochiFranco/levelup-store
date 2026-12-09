import { Link } from "react-router-dom";
import { Navbar, Nav, Container, Badge } from "react-bootstrap";
import { FaGamepad, FaShoppingBag, FaShoppingCart, FaUser, FaSignInAlt, FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useCarrito } from "../context/CarritoContext";

export default function NavBar() {
  const { usuario, cerrarSesion } = useAuth();
  const { cantidadTotal } = useCarrito();

  return (
    <Navbar
      expand="lg"
      variant="dark"
      sticky="top"
      style={{
        background: "rgba(26, 26, 46, 0.9)",
        backdropFilter: "blur(8px)",
        borderBottom: "2px solid #8b5cf6",
      }}
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="logo-navbar" style={{ color: "#22d3ee", fontWeight: 800 }}>
          <FaGamepad /> LEVELUP STORE
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="menu" />
        <Navbar.Collapse id="menu">
          <Nav className="ms-auto align-items-lg-center">
            <Nav.Link as={Link} to="/"><FaShoppingBag /> Catálogo</Nav.Link>
            {usuario && <Nav.Link as={Link} to="/admin">Admin</Nav.Link>}
            <Nav.Link as={Link} to="/carrito">
              <FaShoppingCart /> Carrito{" "}
              {/* "key" hace que la animación se repita cada vez que cambia la cantidad */}
              <Badge key={cantidadTotal} bg="info" className="badge-salto">{cantidadTotal}</Badge>
            </Nav.Link>
            {usuario ? (
              <>
                <Nav.Link as={Link} to="/perfil"><FaUser /> Perfil</Nav.Link>
                <Nav.Link onClick={cerrarSesion}><FaSignOutAlt /> Salir</Nav.Link>
              </>
            ) : (
              <Nav.Link as={Link} to="/login"><FaSignInAlt /> Ingresar</Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}