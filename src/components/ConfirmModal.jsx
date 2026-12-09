import { Modal, Button } from "react-bootstrap";
import { FaTrash, FaTimes } from "react-icons/fa";

// Modal reutilizable que pide confirmación antes de una acción peligrosa
export default function ConfirmModal({ show, titulo, mensaje, onConfirmar, onCancelar, procesando }) {
  return (
    <Modal show={show} onHide={onCancelar} centered>
      <Modal.Header closeButton closeVariant="white">
        <Modal.Title>{titulo}</Modal.Title>
      </Modal.Header>
      <Modal.Body>{mensaje}</Modal.Body>
      <Modal.Footer>
        <Button variant="outline-light" onClick={onCancelar} disabled={procesando}>
          <FaTimes /> Cancelar
        </Button>
        <Button variant="danger" onClick={onConfirmar} disabled={procesando}>
          <FaTrash /> {procesando ? "Eliminando..." : "Sí, eliminar"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}