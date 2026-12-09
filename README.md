# LEVELUP STORE

eCommerce de productos gaming y accesorios para PC, desarrollado como proyecto final del curso de **React JS** de Talento Lab.

## Funcionalidades

- **Catálogo** de productos con búsqueda en tiempo real, filtro por categoría y paginación.
- **Detalle de producto** con título y metadatos dinámicos (SEO).
- **Carrito de compras** (agregar, eliminar, cambiar cantidad y vaciar) con estado global mediante Context API, persistido en `localStorage`.
- **Autenticación** con Firebase Authentication (registro e inicio de sesión) y manejo del estado con `AuthContext`.
- **Rutas protegidas**: el panel de administración y el perfil solo son accesibles para usuarios logueados.
- **CRUD de productos** con Firebase Firestore: crear, leer, editar y eliminar.
- **Formularios controlados con validaciones** y modal de confirmación antes de eliminar.
- **Indicadores de carga (spinners)** y mensajes de error ante fallos de comunicación.
- **Diseño responsivo** (móvil, tablet y escritorio) con estética gamer oscura y animaciones.

## Tecnologías

- React + Vite
- React Router DOM
- Firebase (Authentication y Firestore)
- React-Bootstrap y Bootstrap
- styled-components
- React Icons
- React Helmet Async (SEO)

## Instalación y ejecución local

### 1. Clonar el repositorio

```bash
git clone https://github.com/TrochiFranco/levelup-store.git
cd levelup-store
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar Firebase

1. Crear un proyecto en [Firebase Console](https://console.firebase.google.com).
2. Habilitar **Authentication** con el proveedor *Correo electrónico/contraseña*.
3. Crear una base de datos **Firestore** y publicar estas reglas:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /productos/{id} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

4. Registrar una app web y copiar su configuración.
5. Duplicar el archivo `.env.example` con el nombre `.env.local` y completar los valores:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

### 4. Como ejecutar el proyecto

```bash
npm run dev
```

Abrir [http://localhost:5173](http://localhost:5173) en el navegador.

### 5. Usuario de prueba (Login)

- **Email:** admin@admin.com
- **Contraseña:** admin123

### 6. Cargar productos de ejemplo

1. Ir a **Ingresar → Registrate** y crear una cuenta. 
2. Entrar al panel **Admin**.
3. Hacer clic en **Cargar ejemplos**.

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión de producción |
| `npm run preview` | Previsualiza la versión de producción |
| `npm run lint` | Revisa el código con ESLint |

## Estructura

```
src/
├── components/   # Componentes reutilizables (NavBar, ProductCard, ProductForm, etc.)
├── context/      # AuthContext y CarritoContext (Context API)
├── firebase/     # Configuración de Firebase
├── pages/        # Páginas de la aplicación
├── services/     # Funciones de acceso a Firestore
├── styles/       # Tema y estilos globales
└── utils/        # Utilidades (traducción de errores de Firebase)
```



Franco Trochi - Proyecto final de React
Comisión Numero 26242