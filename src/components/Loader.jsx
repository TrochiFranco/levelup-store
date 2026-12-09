import { Spinner } from "react-bootstrap";

export default function Loader() {
  return (
    <div className="d-flex justify-content-center py-5">
      <Spinner animation="border" role="status" style={{ color: "#8b5cf6" }}>
        <span className="visually-hidden">Cargando...</span>
      </Spinner>
    </div>
  );
}