import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Container, Form, Button, Alert } from "react-bootstrap";
import { Helmet } from "react-helmet-async";
import { FaSignInAlt } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { traducirError } from "../utils/erroresFirebase";
import CajaFormulario from "../components/CajaFormulario";

export default function Login() {
  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();

  // Formulario controlado: cada campo vive en un estado
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState("");
  const [enviando, setEnviando] = useState(false);

  // Validaciones: devuelve un objeto con los errores encontrados
  const validar = () => {
    const nuevos = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) nuevos.email = "Ingresá un email válido.";
    if (password.length < 6) nuevos.password = "La contraseña debe tener al menos 6 caracteres.";
    return nuevos;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorGeneral("");

    const nuevos = validar();
    setErrores(nuevos);
    if (Object.keys(nuevos).length > 0) return; // si hay errores, no enviamos

    try {
      setEnviando(true);
      await iniciarSesion(email, password);
      navigate("/");
    } catch (err) {
      setErrorGeneral(traducirError(err.code));
    } finally {
      setEnviando(false);
    }
  };

  return (
    <Container>
      <Helmet>
        <title>Iniciar sesión | LEVELUP STORE</title>
        <meta name="description" content="Ingresá a tu cuenta de LEVELUP STORE." />
      </Helmet>

      <CajaFormulario>
        <h2>Iniciar sesión</h2>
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

          <Form.Group className="mb-4" controlId="password">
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

          <Button type="submit" className="w-100" disabled={enviando}
            style={{ background: "#8b5cf6", border: "none" }}>
            <FaSignInAlt /> {enviando ? "Ingresando..." : "Ingresar"}
          </Button>
        </Form>

        <p className="mt-3 mb-0 text-center">
          ¿No tenés cuenta? <Link to="/registro" style={{ color: "#22d3ee" }}>Registrate</Link>
        </p>
      </CajaFormulario>
    </Container>
  );
}