// =====================================================================
//  PRODUCTOS DE LA TIENDA (catálogo)
//  Cada producto: id, nombre, imagen y talles (opciones) con su precio
//  (solo el número, sin $ ni puntos).
// =====================================================================

function talles(precio) {
  return ["S", "M", "L", "XL"].map(function (t) { return { nombre: t, precio: precio }; });
}

const PRODUCTOS = [
  { id: "remera-basica-blanca", nombre: "Remera básica blanca", imagen: "img/imagen-2.jpg", opciones: talles(18000) },
  { id: "jean-clasico-azul", nombre: "Jean clásico azul", imagen: "img/imagen-3.jpg", opciones: talles(45000) },
  { id: "buzo-con-capucha-gris", nombre: "Buzo con capucha gris", imagen: "img/imagen-4.jpg", opciones: talles(38000) },
  { id: "campera-negra-de-abrigo", nombre: "Campera negra de abrigo", imagen: "img/imagen-5.jpg", opciones: talles(75000) }
];
