import styled, { keyframes } from "styled-components";
import { FaGamepad } from "react-icons/fa";
import { theme } from "../styles/theme";

// Fondo con degradé que se desplaza
const degradado = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

// El gamepad sube y baja suavemente
const flotar = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

// Efecto glitch: casi todo el tiempo está oculto y se distorsiona en ráfagas cortas
const glitchA = keyframes`
  0%, 90% { clip-path: inset(0 0 100% 0); }
  91% { clip-path: inset(20% 0 60% 0); transform: translate(-4px, 0); }
  93% { clip-path: inset(60% 0 10% 0); transform: translate(4px, 0); }
  95% { clip-path: inset(40% 0 40% 0); transform: translate(-3px, 0); }
  97% { clip-path: inset(80% 0 5% 0); transform: translate(3px, 0); }
  100% { clip-path: inset(0 0 100% 0); }
`;

const glitchB = keyframes`
  0%, 88% { clip-path: inset(0 0 100% 0); }
  89% { clip-path: inset(70% 0 5% 0); transform: translate(4px, 0); }
  92% { clip-path: inset(10% 0 70% 0); transform: translate(-4px, 0); }
  94% { clip-path: inset(50% 0 30% 0); transform: translate(3px, 0); }
  96% { clip-path: inset(0 0 100% 0); }
  100% { clip-path: inset(0 0 100% 0); }
`;

// Efecto de máquina de escribir y cursor parpadeante
const escribir = keyframes`
  from { width: 0; }
  to { width: 100%; }
`;

const cursor = keyframes`
  50% { border-color: transparent; }
`;

const Banner = styled.section`
  text-align: center;
  padding: 48px 20px;
  margin-bottom: 32px;
  border-radius: 18px;
  border: 1px solid ${theme.violeta};
  background: linear-gradient(120deg, rgba(139, 92, 246, 0.35), rgba(34, 211, 238, 0.25), rgba(139, 92, 246, 0.35));
  background-size: 300% 300%;
  animation: ${degradado} 8s ease infinite;
  box-shadow: 0 0 30px rgba(139, 92, 246, 0.35);
`;

const Icono = styled.div`
  color: ${theme.celeste};
  animation: ${flotar} 3s ease-in-out infinite;
  filter: drop-shadow(0 0 12px rgba(34, 211, 238, 0.8));
`;

const Titulo = styled.h1`
  position: relative;
  display: inline-block;
  margin: 12px 0;
  font-size: clamp(1.8rem, 6vw, 3.2rem);
  letter-spacing: 3px;

  /* Dos copias del texto (celeste y violeta) que se desplazan en el glitch */
  &::before,
  &::after {
    content: attr(data-text);
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
  }
  &::before { color: ${theme.celeste}; animation: ${glitchA} 4s linear infinite; }
  &::after { color: #f472b6; animation: ${glitchB} 4s linear infinite; }
`;

// Caja de ancho fijo: el texto se "escribe" dentro, de izquierda a derecha
const Linea = styled.div`
  width: 22ch;
  max-width: 100%;
  margin: 0 auto;
`;

const Escribiendo = styled.div`
  overflow: hidden;
  white-space: nowrap;
  width: 0;
  border-right: 3px solid ${theme.celeste};
  color: ${theme.texto};
  font-size: 1.1rem;
  animation: ${escribir} 2.5s steps(22) 0.5s forwards, ${cursor} 0.8s step-end infinite;
`;

export default function Hero() {
  return (
    <Banner>
      <Icono><FaGamepad size={52} /></Icono>
      <Titulo data-text="LEVELUP STORE">LEVELUP STORE</Titulo>
      <Linea>
        <Escribiendo>SUBÍ DE NIVEL TU SET</Escribiendo>
      </Linea>
    </Banner>
  );
}