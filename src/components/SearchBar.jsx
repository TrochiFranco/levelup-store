import { Form, InputGroup } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";

export default function SearchBar({ valor, onChange }) {
  return (
    <InputGroup>
      <InputGroup.Text style={{ background: "#1a1a2e", color: "#22d3ee", border: "1px solid #2d2d4a" }}>
        <FaSearch />
      </InputGroup.Text>
      <Form.Control
        type="text"
        placeholder="Buscar productos..."
        value={valor}
        onChange={(e) => onChange(e.target.value)}
      />
    </InputGroup>
  );
}