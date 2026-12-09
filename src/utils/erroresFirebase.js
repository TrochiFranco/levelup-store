// Convierte los códigos de error de Firebase en mensajes en español
export const traducirError = (codigo) => {
    const mensajes = {
      "auth/invalid-credential": "Email o contraseña incorrectos.",
      "auth/user-not-found": "No existe un usuario con ese email.",
      "auth/wrong-password": "La contraseña es incorrecta.",
      "auth/email-already-in-use": "Ese email ya está registrado.",
      "auth/weak-password": "La contraseña es muy débil (mínimo 6 caracteres).",
      "auth/invalid-email": "El email no es válido.",
      "auth/too-many-requests": "Demasiados intentos. Probá más tarde.",
      "auth/network-request-failed": "Error de conexión. Revisá tu internet.",
    };
    return mensajes[codigo] || "Ocurrió un error inesperado. Intentá de nuevo.";
  };