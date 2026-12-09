import { useEffect, useState } from "react";
import { Container, Table, Button, Alert } from "react-bootstrap";
import { Helmet } from "react-helmet-async";
import { FaPlus, FaEdit, FaTrash, FaDatabase } from "react-icons/fa";
import {
  obtenerProductos, crearProducto, actualizarProducto,
  eliminarProducto, cargarProductosEjemplo,
} from "../services/productosService";
import ProductForm from "../components/ProductForm";
import ConfirmModal from "../components/ConfirmModal";
import Loader from "../components/Loader";
import ErrorMensaje from "../components/ErrorMensaje";

export default function Admin() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  // formulario: null = cerrado, "nuevo" = crear, objeto = editar ese producto
  const [formulario, setFormulario] = useState(null);
  const [aEliminar, setAEliminar] = useState(null);
  const [eliminando, setEliminando] = useState(false);

  // Cada vez que "recarga" cambia, volvemos a pedir los productos
  const [recarga, setRecarga] = useState(0);

  useEffect(() => {
    obtenerProductos()
      .then(setProductos)
      .catch(() => setError("No se pudieron cargar los productos."))
      .finally(() => setCargando(false));
  }, [recarga]);

  const recargar = () => {
    setCargando(true);
    setRecarga((n) => n + 1);
  };

  // CREATE o UPDATE según lo que estemos haciendo
  const handleGuardar = async (datos) => {
    if (formulario === "nuevo") {
      await crearProducto(datos);
      setExito("Producto creado correctamente.");
    } else {
      await actualizarProducto(formulario.id, datos);
      setExito("Producto actualizado correctamente.");
    }
    setFormulario(null);
    recargar();
  };

  // DELETE: se ejecuta cuando el usuario confirma en el modal
  const handleEliminar = async () => {
    try {
      setEliminando(true);
      await eliminarProducto(aEliminar.id);
      setExito("Producto eliminado correctamente.");
      setAEliminar(null);
      recargar();
    } catch {
      setError("No se pudo eliminar el producto.");
      setAEliminar(null);
    } finally {
      setEliminando(false);
    }
  };

  const handleEjemplos = async () => {
    try {
      setCargando(true);
      await cargarProductosEjemplo();
      setExito("Productos de ejemplo cargados.");
      recargar();
    } catch {
      setError("No se pudieron cargar los productos de ejemplo.");
      setCargando(false);
    }
  };

  return (
    <Container className="py-4">
      <Helmet>
        <title>Panel de administración | LEVELUP STORE</title>
        <meta name="description" content="Gestioná los productos de LEVELUP STORE." />
      </Helmet>

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <h1 className="m-0">Administración</h1>
        <div className="d-flex gap-2 flex-wrap">
          <Button variant="outline-info" onClick={handleEjemplos} disabled={productos.length > 0 || cargando}>
            <FaDatabase /> Cargar ejemplos
          </Button>
          <Button onClick={() => setFormulario("nuevo")} style={{ background: "#8b5cf6", border: "none" }}>
            <FaPlus /> Nuevo producto
          </Button>
        </div>
      </div>

      {exito && <Alert variant="success" dismissible onClose={() => setExito("")}>{exito}</Alert>}
      {error && <ErrorMensaje mensaje={error} />}
      {cargando && <Loader />}

      {!cargando && productos.length === 0 && !error && (
        <p className="text-center py-4">No hay productos. Creá uno o cargá los de ejemplo.</p>
      )}

      {!cargando && productos.length > 0 && (
        <Table responsive hover align="middle">
          <thead>
            <tr>
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id}>
                <td><img src={p.imagen} alt={p.nombre} width="60" style={{ borderRadius: 6 }} /></td>
                <td>{p.nombre}</td>
                <td>{p.categoria}</td>
                <td>${Number(p.precio).toLocaleString("es-AR")}</td>
                <td>{p.stock}</td>
                <td>
                  <div className="d-flex gap-2">
                    <Button size="sm" variant="outline-info" onClick={() => setFormulario(p)} aria-label={`Editar ${p.nombre}`}>
                      <FaEdit />
                    </Button>
                    <Button size="sm" variant="outline-danger" onClick={() => setAEliminar(p)} aria-label={`Eliminar ${p.nombre}`}>
                      <FaTrash />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {/* El formulario solo existe mientras está abierto, así siempre arranca limpio */}
      {formulario && (
        <ProductForm
          producto={formulario === "nuevo" ? null : formulario}
          onGuardar={handleGuardar}
          onCerrar={() => setFormulario(null)}
        />
      )}

      <ConfirmModal
        show={!!aEliminar}
        titulo="Eliminar producto"
        mensaje={aEliminar ? `¿Seguro que querés eliminar "${aEliminar.nombre}"? Esta acción no se puede deshacer.` : ""}
        onConfirmar={handleEliminar}
        onCancelar={() => setAEliminar(null)}
        procesando={eliminando}
      />
    </Container>
  );
}