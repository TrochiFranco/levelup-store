import {
    collection, getDocs, getDoc, doc, addDoc, updateDoc, deleteDoc,
  } from "firebase/firestore";
  import { db } from "../firebase/config";
  
  // Referencia a la colección "productos" en Firestore
  const coleccion = collection(db, "productos");
  
  export const CATEGORIAS = [
    "Mouse", "Teclados", "Auriculares", "Mousepads",
    "Joysticks", "Micrófonos", "Accesorios",
  ];
  
  // READ: traer todos los productos (le sumamos el id del documento)
  export const obtenerProductos = async () => {
    const snap = await getDocs(coleccion);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  };
  
  // READ: traer un producto por id (devuelve null si no existe)
  export const obtenerProductoPorId = async (id) => {
    const snap = await getDoc(doc(db, "productos", id));
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  };
  
  // CREATE
  export const crearProducto = (producto) => addDoc(coleccion, producto);
  
  // UPDATE
  export const actualizarProducto = (id, producto) =>
    updateDoc(doc(db, "productos", id), producto);
  
  // DELETE
  export const eliminarProducto = (id) => deleteDoc(doc(db, "productos", id));
  
  // Productos de ejemplo para no cargarlos uno por uno
  const img = (texto) =>
    `https://placehold.co/400x300/1a1a2e/8b5cf6?text=${encodeURIComponent(texto)}`;
  
  const EJEMPLOS = [
    { nombre: "Mouse Gamer RGB 12000 DPI", precio: 24990, categoria: "Mouse", descripcion: "Mouse óptico con 7 botones programables e iluminación RGB.", imagen: img("Mouse RGB"), stock: 25 },
    { nombre: "Mouse Inalámbrico Pro", precio: 38500, categoria: "Mouse", descripcion: "Mouse inalámbrico liviano con batería de 70 horas.", imagen: img("Mouse Pro"), stock: 15 },
    { nombre: "Teclado Mecánico RGB", precio: 54900, categoria: "Teclados", descripcion: "Teclado mecánico switch rojo, retroiluminado.", imagen: img("Teclado RGB"), stock: 18 },
    { nombre: "Teclado TKL Compacto", precio: 42000, categoria: "Teclados", descripcion: "Teclado sin keypad numérico, ideal para escritorios chicos.", imagen: img("Teclado TKL"), stock: 12 },
    { nombre: "Auriculares 7.1 Surround", precio: 47500, categoria: "Auriculares", descripcion: "Auriculares con sonido envolvente y micrófono retráctil.", imagen: img("Auriculares 7.1"), stock: 20 },
    { nombre: "Auriculares Bluetooth Gamer", precio: 61000, categoria: "Auriculares", descripcion: "Conexión inalámbrica de baja latencia para PC y consola.", imagen: img("Auris BT"), stock: 10 },
    { nombre: "Mousepad XL Speed", precio: 12900, categoria: "Mousepads", descripcion: "Superficie de tela de 90x40 cm con base antideslizante.", imagen: img("Mousepad XL"), stock: 40 },
    { nombre: "Mousepad RGB", precio: 19800, categoria: "Mousepads", descripcion: "Mousepad con bordes iluminados RGB y puerto USB.", imagen: img("Mousepad RGB"), stock: 22 },
    { nombre: "Joystick Inalámbrico PC", precio: 35900, categoria: "Joysticks", descripcion: "Control compatible con PC y Android, con vibración.", imagen: img("Joystick"), stock: 14 },
    { nombre: "Control Pro Edición Violeta", precio: 68000, categoria: "Joysticks", descripcion: "Control profesional con gatillos ajustables.", imagen: img("Control Pro"), stock: 8 },
    { nombre: "Micrófono USB Condensador", precio: 44900, categoria: "Micrófonos", descripcion: "Micrófono ideal para streaming y podcast.", imagen: img("Micrófono USB"), stock: 16 },
    { nombre: "Micrófono de Solapa", precio: 15500, categoria: "Micrófonos", descripcion: "Micrófono de clip con cable de 3.5 mm.", imagen: img("Mic Solapa"), stock: 30 },
    { nombre: "Hub USB 3.0 de 4 puertos", precio: 9800, categoria: "Accesorios", descripcion: "Expandí los puertos USB de tu PC.", imagen: img("Hub USB"), stock: 50 },
    { nombre: "Soporte para Auriculares", precio: 11200, categoria: "Accesorios", descripcion: "Soporte de escritorio con base de aluminio.", imagen: img("Soporte"), stock: 35 },
  ];
  
  export const cargarProductosEjemplo = async () => {
    for (const producto of EJEMPLOS) {
      await addDoc(coleccion, producto);
    }
  };