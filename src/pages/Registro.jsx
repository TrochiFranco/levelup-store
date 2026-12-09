import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Container, Form, Button, Alert } from "react-bootstrap";
import { Helmet } from "react-helmet-async";
import { FaUserPlus } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { traducirError } from "../utils/erroresFirebase";
import CajaFormulario from "../components/CajaFormulario";

export default function Registro() {
  const { registrar } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState("");
  const [enviando, setEnviando] = useState(false);

  const validar = () => {
    const nuevos = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) nuevos.email = "Ingresá un email válido.";
    if (password.length < 6) nuevos.password = "La contraseña debe tener al menos 6 caracteres.";
    if (confirmar !== password) nuevos.confirmar = "Las contraseñas no coinciden.";
    return nuevos;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorGeneral("");

    const nuevos = validar();
    setErrores(nuevos);
    if (Object.keys(nuevos).length > 0) return;

    try {
      setEnviando(true);
      await registrar(email, password);
      navigate("/"); // Firebase inicia sesión solo al registrar
    } catch (err) {
      setErrorGeneral(traducirError(err.code));
    } finally {
      setEnviando(false);
    }
  };

  return (
    <Container>
      <Helmet>
        <title>Crear cuenta | LEVELUP STORE</title>
        <meta name="description" content="Registrate en LEVELUP STORE y empezá a comprar." />
      </Helmet>

      <CajaFormulario>
        <h2>Crear cuenta</h2>
        {errorGeneral && <Alert variant="danger">{errorGeneral}</Alert>}

        <Form onSubmit={handleSubmit} noValidate>
          <Form.Group className="mb-3" controlId="email">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              isInvalid={!!errores.email}
              placeholder="tu@email.com"
            />
            <Form.Control.Feedback type="invalid">{errores.email}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="password">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              isInvalid={!!errores.password}
              placeholder="Mínimo 6 caracteres"
            />
            <Form.Control.Feedback type="invalid">{errores.password}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-4" controlId="confirmar">
            <Form.Label>Confirmar contraseña</Form.Label>
            <Form.Control
              type="password"
              value={confirmar}
              onChange={(e) => setConfirmar(e.target.value)}
              isInvalid={!!errores.confirmar}
              placeholder="Repetí la contraseña"
            />
            <Form.Control.Feedback type="invalid">{errores.confirmar}</Form.Control.Feedback>
          </Form.Group>

          <Button type="submit" className="w-100" disabled={enviando}
            style={{ background: "#8b5cf6", border: "none" }}>
            <FaUserPlus /> {enviando ? "Creando cuenta..." : "Registrarme"}
          </Button>
        </Form>

        <p className="mt-3 mb-0 text-center">
          ¿Ya tenés cuenta? <Link to="/login" style={{ color: "#22d3ee" }}>Ingresá</Link>
        </p>
      </CajaFormulario>
    </Container>
  );
}