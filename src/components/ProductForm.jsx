import { useState } from "react";
import { Modal, Form, Button, Alert, Row, Col } from "react-bootstrap";
import { FaSave, FaTimes } from "react-icons/fa";
import { CATEGORIAS } from "../services/productosService";

const VACIO = { nombre: "", precio: "", categoria: "", descripcion: "", imagen: "", stock: "" };

// Si recibe "producto" estamos editando; si no, estamos creando
export default function ProductForm({ producto, onGuardar, onCerrar }) {
  // Formulario controlado: todos los campos viven en un solo estado
  const [datos, setDatos] = useState(producto ? { ...producto } : VACIO);
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState("");
  const [guardando, setGuardando] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDatos((prev) => ({ ...prev, [name]: value }));
  };

  // Comprueba si un texto es una URL http/https válida
  const urlValida = (texto) => {
    try {
      const url = new URL(texto);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  };

  const validar = () => {
    const nuevos = {};
    if (datos.nombre.trim().length < 3) nuevos.nombre = "El nombre es obligatorio (mínimo 3 caracteres).";
    if (!(Number(datos.precio) > 0)) nuevos.precio = "El precio debe ser mayor a 0.";
    if (datos.stock === "" || !Number.isInteger(Number(datos.stock)) || Number(datos.stock) < 0)
      nuevos.stock = "El stock debe ser un número entero mayor o igual a 0.";
    if (!datos.categoria) nuevos.categoria = "Elegí una categoría.";
    if (!urlValida(datos.imagen.trim())) nuevos.imagen = "Ingresá una URL de imagen válida (http o https).";
    if (datos.descripcion.trim() === "") nuevos.descripcion = "La descripción es obligatoria.";
    return nuevos;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorGeneral("");

    const nuevos = validar();
    setErrores(nuevos);
    if (Object.keys(nuevos).length > 0) return;

    // Armamos el objeto limpio (sin id) con los tipos correctos
    const limpio = {
      nombre: datos.nombre.trim(),
      precio: Number(datos.precio),
      categoria: datos.categoria,
      descripcion: datos.descripcion.trim(),
      imagen: datos.imagen.trim(),
      stock: Number(datos.stock),
    };

    try {
      setGuardando(true);
      await onGuardar(limpio);
    } catch {
      setErrorGeneral("No se pudo guardar el producto. Intentá de nuevo.");
      setGuardando(false);
    }
  };

  return (
    <Modal show onHide={onCerrar} centered size="lg">
      <Modal.Header closeButton closeVariant="white">
        <Modal.Title>{producto ? "Editar producto" : "Nuevo producto"}</Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit} noValidate>
        <Modal.Body>
          {errorGeneral && <Alert variant="danger">{errorGeneral}</Alert>}

          <Row className="g-3">
            <Col md={12}>
              <Form.Group controlId="nombre">
                <Form.Label>Nombre</Form.Label>
                <Form.Control name="nombre" value={datos.nombre} onChange={handleChange} isInvalid={!!errores.nombre} />
                <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group controlId="precio">
                <Form.Label>Precio ($)</Form.Label>
                <Form.Control type="number" name="precio" value={datos.precio} onChange={handleChange} isInvalid={!!errores.precio} />
                <Form.Control.Feedback type="invalid">{errores.precio}</Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group controlId="stock">
                <Form.Label>Stock</Form.Label>
                <Form.Control type="number" name="stock" value={datos.stock} onChange={handleChange} isInvalid={!!errores.stock} />
                <Form.Control.Feedback type="invalid">{errores.stock}</Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group controlId="categoria">
                <Form.Label>Categoría</Form.Label>
                <Form.Select name="categoria" value={datos.categoria} onChange={handleChange} isInvalid={!!errores.categoria}>
                  <option value="">Elegir...</option>
                  {CATEGORIAS.map((c) => <option key={c} value={c}>{c}</option>)}
                </Form.Select>
                <Form.Control.Feedback type="invalid">{errores.categoria}</Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={12}>
              <Form.Group controlId="imagen">
                <Form.Label>URL de la imagen</Form.Label>
                <Form.Control name="imagen" value={datos.imagen} onChange={handleChange} isInvalid={!!errores.imagen} placeholder="https://..." />
                <Form.Control.Feedback type="invalid">{errores.imagen}</Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={12}>
              <Form.Group controlId="descripcion">
                <Form.Label>Descripción</Form.Label>
                <Form.Control as="textarea" rows={3} name="descripcion" value={datos.descripcion} onChange={handleChange} isInvalid={!!errores.descripcion} />
                <Form.Control.Feedback type="invalid">{errores.descripcion}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="outline-light" onClick={onCerrar} disabled={guardando}>
            <FaTimes /> Cancelar
          </Button>
          <Button type="submit" disabled={guardando} style={{ background: "#8b5cf6", border: "none" }}>
            <FaSave /> {guardando ? "Guardando..." : "Guardar"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}