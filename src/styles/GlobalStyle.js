import { createGlobalStyle } from "styled-components";
import { theme } from "./theme";

// Estilos que afectan a toda la página
const GlobalStyle = createGlobalStyle`
  /* Cargamos la fuente desde public/fonts */
  @font-face {
    font-family: "VCR OSD Mono";
    src: url("/fonts/VCR_OSD_MONO.ttf") format("truetype");
    font-weight: normal;
    font-style: normal;
    font-display: swap;
  }

  /* Le decimos a Bootstrap que use nuestra fuente */
  :root {
    --bs-body-font-family: "VCR OSD Mono", "Courier New", monospace;
  }

  body {
    font-family: "VCR OSD Mono", "Courier New", monospace;
    background: ${theme.fondo};
    color: ${theme.texto};
    min-height: 100vh;
  }
  a { text-decoration: none; }
  button, input, select, textarea { font-family: inherit; }
  .form-control, .form-select {
    background: ${theme.tarjeta};
    color: ${theme.texto};
    border: 1px solid #2d2d4a;
  }
  .form-control:focus, .form-select:focus {
    background: ${theme.tarjeta};
    color: ${theme.texto};
    border-color: ${theme.violeta};
    box-shadow: 0 0 0 0.2rem rgba(139, 92, 246, 0.25);
  }
  .form-control::placeholder { color: ${theme.textoSuave}; }
  .modal-content { background: ${theme.tarjeta}; color: ${theme.texto}; }
  .table {
    --bs-table-bg: ${theme.tarjeta};
    --bs-table-color: ${theme.texto};
    --bs-table-border-color: #2d2d4a;
    --bs-table-hover-color: ${theme.texto};
    --bs-table-hover-bg: rgba(139, 92, 246, 0.18);
  }
  .page-link { background: ${theme.tarjeta}; border-color: #2d2d4a; color: ${theme.celeste}; }
  .page-item.active .page-link { background: ${theme.violeta}; border-color: ${theme.violeta}; color: #fff; }
  .page-item.disabled .page-link { background: ${theme.tarjeta}; color: ${theme.textoSuave}; }

  /* Fondo con cuadrícula sutil estilo retro */
  body {
    background-image:
      linear-gradient(rgba(139, 92, 246, 0.06) 1px, transparent 1px),
      linear-gradient(90deg, rgba(139, 92, 246, 0.06) 1px, transparent 1px);
    background-size: 40px 40px;
  }

  /* Brillo neón en los títulos */
  h1, h2 { text-shadow: 0 0 12px rgba(139, 92, 246, 0.6); }

  /* Scrollbar violeta */
  ::-webkit-scrollbar { width: 10px; }
  ::-webkit-scrollbar-track { background: ${theme.fondo}; }
  ::-webkit-scrollbar-thumb { background: ${theme.violeta}; border-radius: 6px; }
  ::-webkit-scrollbar-thumb:hover { background: ${theme.celeste}; }

  /* ---------- Animaciones del header ---------- */

  /* 1. Subrayado que se desliza en los links del menú (solo en pantallas grandes) */
  .navbar .nav-link { position: relative; }
  @media (min-width: 992px) {
    .navbar .nav-link::after {
      content: "";
      position: absolute;
      left: 50%;
      bottom: 2px;
      width: 0;
      height: 2px;
      background: linear-gradient(90deg, ${theme.violeta}, ${theme.celeste});
      transition: width 0.3s ease, left 0.3s ease;
    }
    .navbar .nav-link:hover::after { width: 70%; left: 15%; }
  }

  /* 2. Logo: el ícono se inclina y el texto brilla */
  .logo-navbar svg { transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1); }
  .logo-navbar { transition: text-shadow 0.3s ease; }
  .logo-navbar:hover svg { transform: rotate(-18deg) scale(1.25); }
  .logo-navbar:hover { text-shadow: 0 0 14px rgba(34, 211, 238, 0.8); }

  /* 3. Contador del carrito: "salto" cuando cambia */
  @keyframes saltoContador {
    0% { transform: scale(1); }
    40% { transform: scale(1.7); }
    100% { transform: scale(1); }
  }
  .badge-salto { display: inline-block; animation: saltoContador 0.4s ease; }
`;

export default GlobalStyle;