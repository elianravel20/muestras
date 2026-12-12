// =====================================================================
//  Funciones comunes de todas las páginas.
//  Los productos están en productos.js y los datos generales en config.js.
// =====================================================================

// ----- Utilidades -----
function formatoPrecio(numero) {
  return "$ " + String(Math.round(numero)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function buscarProducto(id) {
  return PRODUCTOS.find(function (p) { return p.id === id; });
}

function escaparHTML(texto) {
  return String(texto).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

// Talle elegido de un producto
function buscarOpcion(producto, indice) {
  return producto.opciones[indice] || producto.opciones[0];
}

// ----- Carrito (se guarda en el navegador) -----
// Cada item: { id, opcion (número del talle), cantidad }
// Clave del carrito: una por tienda (ej.: "carrito-nicola")
const CLAVE_CARRITO = "carrito-" + CONFIG.nombreTienda.toLowerCase()
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function leerCarrito() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
    return datos.filter(function (item) {
      const p = buscarProducto(item.id);
      if (!p || !(item.cantidad > 0)) return false;
      if (!p.opciones[item.opcion]) item.opcion = 0;
      return true;
    });
  } catch (e) {
    return [];
  }
}

function guardarCarrito(carrito) {
  try { localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito)); } catch (e) {}
  actualizarIconoCarrito();
}

function buscarItem(carrito, id, opcion) {
  return carrito.find(function (i) { return i.id === id && i.opcion === opcion; });
}

function agregarAlCarrito(id, opcion, cantidad) {
  const carrito = leerCarrito();
  const item = buscarItem(carrito, id, opcion);
  if (item) item.cantidad = Math.min(99, item.cantidad + cantidad);
  else carrito.push({ id: id, opcion: opcion, cantidad: cantidad });
  guardarCarrito(carrito);
}

function cambiarCantidad(id, opcion, cambio) {
  const carrito = leerCarrito();
  const item = buscarItem(carrito, id, opcion);
  if (!item) return;
  item.cantidad = Math.max(1, Math.min(99, item.cantidad + cambio));
  guardarCarrito(carrito);
}

function borrarDelCarrito(id, opcion) {
  guardarCarrito(leerCarrito().filter(function (i) { return !(i.id === id && i.opcion === opcion); }));
}

function actualizarIconoCarrito() {
  const total = leerCarrito().reduce(function (suma, i) { return suma + i.cantidad; }, 0);
  document.querySelectorAll("[data-carrito-cantidad]").forEach(function (el) {
    el.textContent = total;
    if (total > 0) el.removeAttribute("data-vacio");
    else el.setAttribute("data-vacio", "");
  });
  document.querySelectorAll("[data-carrito-enlace]").forEach(function (el) {
    el.setAttribute("aria-label", "Ver carrito (" + total + (total === 1 ? " producto)" : " productos)"));
  });
}

// ----- Mensaje flotante -----
function mostrarAviso(texto) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = texto;
  toast.classList.add("visible");
  clearTimeout(mostrarAviso.tiempo);
  mostrarAviso.tiempo = setTimeout(function () { toast.classList.remove("visible"); }, 2200);
}

actualizarIconoCarrito();
window.addEventListener("storage", actualizarIconoCarrito);

// =====================================================================
//  Animaciones suaves (sin librerías): los elementos con data-aparecer
//  aparecen al bajar. Si la persona pidió menos movimiento, no se animan.
// =====================================================================
function activarAparecer() {
  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const elementos = document.querySelectorAll("[data-aparecer]:not(.visible)");
  if (sinMovimiento || !("IntersectionObserver" in window)) {
    elementos.forEach(function (el) { el.classList.add("visible"); });
    return;
  }
  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observador.unobserve(e.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  elementos.forEach(function (el) { observador.observe(el); });
}

document.addEventListener("DOMContentLoaded", activarAparecer);
