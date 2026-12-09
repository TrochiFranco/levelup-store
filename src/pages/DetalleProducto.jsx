import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Helmet } from "react-helmet-async";
import { FaCartPlus, FaArrowLeft } from "react-icons/fa";
import { obtenerProductoPorId } from "../services/productosService";
import { useCarrito } from "../context/CarritoContext";
import Loader from "../components/Loader";
import ErrorMensaje from "../components/ErrorMensaje";

export default function DetalleProducto() {
  const { id } = useParams(); // toma el id de la URL: /producto/:id
  const { agregarAlCarrito } = useCarrito();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    obtenerProductoPorId(id)
      .then((p) => {
        if (p) setProducto(p);
        else setError("El producto no existe.");
      })
      .catch(() => setError("No se pudo cargar el producto."))
      .finally(() => setCargando(false));
  }, [id]);

  return (
    <Container className="py-4">
      <Button as={Link} to="/" variant="outline-info" className="mb-4">
        <FaArrowLeft /> Volver al catálogo
      </Button>

      {cargando && <Loader />}
      {error && <ErrorMensaje mensaje={error} />}

      {producto && (
        <>
          <Helmet>
            <title>{producto.nombre} | LEVELUP STORE</title>
            <meta name="description" content={producto.descripcion} />
          </Helmet>

          <Row className="g-4">
            <Col md={6}>
              <img src={producto.imagen} alt={producto.nombre}
                style={{ width: "100%", borderRadius: 14, border: "1px solid #8b5cf6" }} />
            </Col>
            <Col md={6}>
              <span style={{ color: "#22d3ee", textTransform: "uppercase" }}>{producto.categoria}</span>
              <h1>{producto.nombre}</h1>
              <h2 style={{ color: "#8b5cf6" }}>${Number(producto.precio).toLocaleString("es-AR")}</h2>
              <p>{producto.descripcion}</p>
              <p>Stock disponible: {producto.stock}</p>
              <Button size="lg" onClick={() => agregarAlCarrito(producto)} disabled={producto.stock <= 0}
                style={{ background: "#8b5cf6", border: "none" }}>
                <FaCartPlus /> {producto.stock <= 0 ? "Sin stock" : "Agregar al carrito"}
              </Button>
            </Col>
          </Row>
        </>
      )}
    </Container>
  );
}