import { Alert } from "react-bootstrap";
import { FaExclamationTriangle } from "react-icons/fa";

export default function ErrorMensaje({ mensaje }) {
  return (
    <Alert variant="danger" className="d-flex align-items-center gap-2">
      <FaExclamationTriangle /> {mensaje}
    </Alert>
  );
}