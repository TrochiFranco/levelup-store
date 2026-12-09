import { useState } from "react";
import { Link } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import { Button } from "react-bootstrap";
import { FaCartPlus, FaEye, FaCheck } from "react-icons/fa";
import { useCarrito } from "../context/CarritoContext";
import { theme } from "../styles/theme";

// Animación de entrada: la tarjeta aparece subiendo desde abajo
const aparecer = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Tarjeta = styled.div`
  background: ${theme.tarjeta};
  border: 1px solid #2d2d4a;
  border-radius: 14px;
  overflow: hidden;
  height: 100%;
  display: flex;
  flex-direction: column;
  /* "backwards": la animación solo actúa al aparecer y no bloquea el hover */
  animation: ${aparecer} 0.5s ease backwards;
  /* Transición suave: arranca rápido y frena despacio, da sensación de "flotar" */
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.4s ease;

  &:hover {
    transform: translateY(-10px) scale(1.02);
    border-color: ${theme.violeta};
    box-shadow: 0 16px 32px rgba(139, 92, 246, 0.4), 0 0 18px rgba(34, 211, 238, 0.25);
  }

  img {
    width: 100%;
    height: 180px;
    object-fit: cover;
    transition: transform 0.4s ease;
  }
  &:hover img { transform: scale(1.06); }
`;

const Cuerpo = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 8px;
`;

const Categoria = styled.span`
  color: ${theme.celeste};
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const Precio = styled.p`
  color: ${theme.violeta};
  font-size: 1.3rem;
  font-weight: 700;
  margin: 0;
`;

export default function ProductCard({ producto }) {
  const { agregarAlCarrito } = useCarrito();
  // Estado para mostrar "¡Agregado!" un instante después de tocar el botón
  const [agregado, setAgregado] = useState(false);

  const handleAgregar = () => {
    agregarAlCarrito(producto);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 1500);
  };

  return (
    <Tarjeta>
      <img src={producto.imagen} alt={producto.nombre} />
      <Cuerpo>
        <Categoria>{producto.categoria}</Categoria>
        <h5 className="m-0">{producto.nombre}</h5>
        <Precio>${Number(producto.precio).toLocaleString("es-AR")}</Precio>
        <div className="mt-auto d-grid gap-2">
          <Button variant="outline-info" as={Link} to={`/producto/${producto.id}`}>
            <FaEye /> Ver detalle
          </Button>
          <Button
            style={{
              background: agregado ? theme.celeste : theme.violeta,
              border: "none",
              color: agregado ? "#0f0f1a" : "#fff",
            }}
            onClick={handleAgregar}
            disabled={producto.stock <= 0}
          >
            {agregado ? <FaCheck /> : <FaCartPlus />}{" "}
            {producto.stock <= 0 ? "Sin stock" : agregado ? "¡Agregado!" : "Agregar al carrito"}
          </Button>
        </div>
      </Cuerpo>
    </Tarjeta>
  );
}