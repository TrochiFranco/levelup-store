import { Pagination } from "react-bootstrap";

export default function Paginador({ paginaActual, totalPaginas, onCambiar }) {
  if (totalPaginas <= 1) return null; // si hay una sola página, no se muestra

  return (
    <Pagination className="justify-content-center mt-4">
      <Pagination.Prev disabled={paginaActual === 1} onClick={() => onCambiar(paginaActual - 1)} />
      {Array.from({ length: totalPaginas }, (_, i) => (
        <Pagination.Item key={i + 1} active={i + 1 === paginaActual} onClick={() => onCambiar(i + 1)}>
          {i + 1}
        </Pagination.Item>
      ))}
      <Pagination.Next disabled={paginaActual === totalPaginas} onClick={() => onCambiar(paginaActual + 1)} />
    </Pagination>
  );
}