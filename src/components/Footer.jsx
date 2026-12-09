import styled from "styled-components";
import { theme } from "../styles/theme";

const Pie = styled.footer`
  text-align: center;
  padding: 20px;
  margin-top: 40px;
  border-top: 1px solid ${theme.violeta};
  color: ${theme.textoSuave};
`;

export default function Footer() {
  return <Pie>© {new Date().getFullYear()} LEVELUP STORE - Tienda gamer</Pie>;
}