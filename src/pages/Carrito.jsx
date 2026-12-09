import { Link } from "react-router-dom";
import { Container, Table, Button } from "react-bootstrap";
import { Helmet } from "react-helmet-async";
import { FaTrash, FaTrashAlt, FaShoppingBag, FaPlus, FaMinus } from "react-icons/fa";
import { useCarrito } from "../context/CarritoContext";

export default function Carrito() {
  const { carrito, eliminarDelCarrito, vaciarCarrito, cambiarCantidad, total } = useCarrito();

  return (
    <Container className="py-4">
      <Helmet>
        <title>Mi carrito | LEVELUP STORE</title>
        <meta name="description" content="Revisá los productos de tu carrito en LEVELUP STORE." />
      </Helmet>

      <h1 className="mb-4">Mi carrito</h1>

      {/* Carrito vacío */}
      {carrito.length === 0 ? (
        <div className="text-center py-5">
          <p>Tu carrito está vacío.</p>
          <Button as={Link} to="/" style={{ background: "#8b5cf6", border: "none" }}>
            <FaShoppingBag /> Ir al catálogo
          </Button>
        </div>
      ) : (
        <>
          <Table responsive hover align="middle">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {carrito.map((item) => (
                <tr key={item.id}>
                  <td>
                    <img src={item.imagen} alt={item.nombre} width="60" style={{ borderRadius: 6, marginRight: 12 }} />
                    {item.nombre}
                  </td>
                  <td>${Number(item.precio).toLocaleString("es-AR")}</td>
                  <td>
                    {/* Botones - y + para cambiar la cantidad */}
                    <div className="d-flex align-items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline-info"
                        onClick={() => cambiarCantidad(item.id, -1)}
                        disabled={item.cantidad <= 1}
                        aria-label={`Restar una unidad de ${item.nombre}`}
                      >
                        <FaMinus />
                      </Button>
                      <span>{item.cantidad}</span>
                      <Button
                        size="sm"
                        variant="outline-info"
                        onClick={() => cambiarCantidad(item.id, 1)}
                        disabled={item.cantidad >= item.stock}
                        aria-label={`Sumar una unidad de ${item.nombre}`}
                      >
                        <FaPlus />
                      </Button>
                    </div>
                  </td>
                  <td>${(item.precio * item.cantidad).toLocaleString("es-AR")}</td>
                  <td>
                    <Button size="sm" variant="outline-danger" onClick={() => eliminarDelCarrito(item.id)}
                      aria-label={`Eliminar ${item.nombre} del carrito`}>
                      <FaTrash />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <Button variant="outline-danger" onClick={vaciarCarrito}>
              <FaTrashAlt /> Vaciar carrito
            </Button>
            <h3 style={{ color: "#22d3ee" }}>Total: ${total.toLocaleString("es-AR")}</h3>
          </div>
        </>
      )}
    </Container>
  );
}