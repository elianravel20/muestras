// Catálogo: una tarjeta por producto, con foto, nombre, precio,
// selector de talle y botón Agregar al carrito. Todo sale de productos.js.
(function () {
  const contenedor = document.getElementById("catalogo");

  contenedor.innerHTML = PRODUCTOS.map(function (p) {
    const id = escaparHTML(p.id);
    return (
      '<article class="tarjeta" data-producto="' + id + '" data-aparecer>' +
        '<img src="' + escaparHTML(p.imagen) + '" alt="' + escaparHTML(p.nombre) + '" width="1000" height="1000" loading="lazy">' +
        '<div class="tarjeta__cuerpo">' +
          '<h2>' + escaparHTML(p.nombre) + '</h2>' +
          '<p class="tarjeta__precio">' + formatoPrecio(p.opciones[0].precio) + '</p>' +
          '<fieldset class="talles">' +
            '<legend>Talle</legend>' +
            p.opciones.map(function (o, i) {
              return '<label><input type="radio" name="talle-' + id + '" value="' + i + '"' + (i === 0 ? ' checked' : '') + '>' +
                '<span>' + escaparHTML(o.nombre) + '</span></label>';
            }).join("") +
          '</fieldset>' +
          '<button type="button" class="boton boton--ancho" data-agregar>Agregar al carrito</button>' +
        '</div>' +
      '</article>'
    );
  }).join("");

  contenedor.addEventListener("click", function (e) {
    const boton = e.target.closest("[data-agregar]");
    if (!boton) return;
    const tarjeta = boton.closest("[data-producto]");
    const p = buscarProducto(tarjeta.getAttribute("data-producto"));
    const elegido = tarjeta.querySelector('input[type="radio"]:checked');
    const talle = elegido ? Number(elegido.value) : 0;
    agregarAlCarrito(p.id, talle, 1);
    mostrarAviso("Agregado al carrito: talle " + p.opciones[talle].nombre);
    document.querySelectorAll("[data-carrito-cantidad]").forEach(function (el) {
      el.classList.remove("salto"); void el.offsetWidth; el.classList.add("salto");
    });
  });

})();
