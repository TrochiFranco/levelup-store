import styled from "styled-components";
import { theme } from "../styles/theme";

// Contenedor con estilo gamer que usamos en Login y Registro
const CajaFormulario = styled.div`
  background: ${theme.tarjeta};
  border: 1px solid ${theme.violeta};
  border-radius: 14px;
  padding: 32px;
  max-width: 440px;
  margin: 40px auto;
  box-shadow: 0 0 24px rgba(139, 92, 246, 0.25);

  h2 { color: ${theme.celeste}; margin-bottom: 24px; }
`;

export default CajaFormulario;