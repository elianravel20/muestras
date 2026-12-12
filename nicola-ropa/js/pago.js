// Página de pago (modo demostración): muestra el pedido del carrito,
// pide los datos y al tocar "Pagar ahora" avisa que es una demostración.
(function () {
  const pedido = leerCarrito();

  if (pedido.length === 0) {
    document.getElementById("pago-contenido").hidden = true;
    document.getElementById("pago-vacio").hidden = false;
    return;
  }

  // Resumen del pedido
  let total = 0;
  document.getElementById("resumen-lista").innerHTML = pedido.map(function (item) {
    const p = buscarProducto(item.id);
    const o = buscarOpcion(p, item.opcion);
    const subtotal = o.precio * item.cantidad;
    total += subtotal;
    return "<li><span>" + item.cantidad + " × " + escaparHTML(p.nombre) + " (talle " + escaparHTML(o.nombre) + ")</span><span>" + formatoPrecio(subtotal) + "</span></li>";
  }).join("");
  document.getElementById("resumen-total").textContent = formatoPrecio(total);

  // Lista de provincias desde config.js
  document.getElementById("etiqueta-zona").textContent = CONFIG.zonaEtiqueta;
  document.getElementById("zona").innerHTML =
    '<option value="">Elegí tu ' + escaparHTML(CONFIG.zonaEtiqueta.toLowerCase()) + '</option>' +
    CONFIG.zonas.map(function (z) { return "<option>" + escaparHTML(z) + "</option>"; }).join("");

  const formulario = document.getElementById("formulario-pago");
  document.getElementById("pagar").addEventListener("click", function () {
    if (!formulario.reportValidity()) return;
    document.getElementById("aviso-demo").hidden = false;
  });
})();
