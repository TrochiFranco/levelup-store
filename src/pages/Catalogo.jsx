import { useEffect, useState } from "react";
import { Container, Row, Col, Form } from "react-bootstrap";
import { Helmet } from "react-helmet-async";
import { obtenerProductos, CATEGORIAS } from "../services/productosService";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import Paginador from "../components/Paginador";
import Loader from "../components/Loader";
import ErrorMensaje from "../components/ErrorMensaje";
import Hero from "../components/Hero";

const POR_PAGINA = 8;

export default function Catalogo() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("");
  const [pagina, setPagina] = useState(1);

  // Al abrir la página, traemos los productos de Firestore
  useEffect(() => {
    obtenerProductos()
      .then(setProductos)
      .catch(() => setError("No se pudieron cargar los productos. Intentá de nuevo."))
      .finally(() => setCargando(false));
  }, []);

  // Filtro en tiempo real: por nombre y por categoría
  const filtrados = productos.filter(
    (p) =>
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) &&
      (categoria === "" || p.categoria === categoria)
  );

  // Paginación: cortamos la lista según la página actual
  const totalPaginas = Math.ceil(filtrados.length / POR_PAGINA);
  const visibles = filtrados.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);

  // Al buscar o filtrar, volvemos a la página 1
  const cambiarBusqueda = (valor) => { setBusqueda(valor); setPagina(1); };
  const cambiarCategoria = (valor) => { setCategoria(valor); setPagina(1); };

  return (
    <Container className="py-4">
      <Helmet>
        <title>LEVELUP STORE | Catálogo gamer</title>
        <meta name="description" content="Mouse, teclados, auriculares y accesorios gamer para tu PC." />
      </Helmet>

      <Hero />

      <h1 className="mb-4">Catálogo</h1>

      <Row className="mb-4 g-3">
        <Col md={8}>
          <SearchBar valor={busqueda} onChange={cambiarBusqueda} />
        </Col>
        <Col md={4}>
          <Form.Select value={categoria} onChange={(e) => cambiarCategoria(e.target.value)}>
            <option value="">Todas las categorías</option>
            {CATEGORIAS.map((c) => <option key={c} value={c}>{c}</option>)}
          </Form.Select>
        </Col>
      </Row>

      {cargando && <Loader />}
      {error && <ErrorMensaje mensaje={error} />}

      {!cargando && !error && filtrados.length === 0 && (
        <p className="text-center py-5">No se encontraron productos.</p>
      )}

      <Row className="g-4">
        {visibles.map((p) => (
          <Col key={p.id} xs={12} sm={6} lg={3}>
            <ProductCard producto={p} />
          </Col>
        ))}
      </Row>

      <Paginador paginaActual={pagina} totalPaginas={totalPaginas} onCambiar={setPagina} />
    </Container>
  );
}