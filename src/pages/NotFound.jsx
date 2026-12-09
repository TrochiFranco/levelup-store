import { Link } from "react-router-dom";
import { Container, Button } from "react-bootstrap";
import { Helmet } from "react-helmet-async";
import { FaHome } from "react-icons/fa";

export default function NotFound() {
  return (
    <Container className="text-center py-5">
      <Helmet>
        <title>Página no encontrada | LEVELUP STORE</title>
        <meta name="description" content="La página que buscás no existe." />
      </Helmet>
      <h1 style={{ fontSize: "5rem", color: "#8b5cf6" }}>404</h1>
      <p>La página que buscás no existe.</p>
      <Button as={Link} to="/" style={{ background: "#8b5cf6", border: "none" }}>
        <FaHome /> Volver al inicio
      </Button>
    </Container>
  );
}