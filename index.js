document.addEventListener("DOMContentLoaded", () => {

  let carrito = [];

  let panel = document.getElementById("carrito-panel");
  let botones = document.querySelectorAll(".agregar");
  let contador = document.querySelector(".carrito-count");
  let iconoCarrito = document.getElementById("carrito");
  let cerrarCarrito = document.getElementById("cerrar-carrito");

  if (iconoCarrito) {
    iconoCarrito.addEventListener("click", () => {
      panel.classList.toggle("activo");
    });
  }

  if (cerrarCarrito) {
    cerrarCarrito.addEventListener("click", () => {
      panel.classList.remove("activo");
    });
  }

  botones.forEach((boton) => {
    boton.addEventListener("click", (e) => {

      let card = e.target.closest(".card");
      if (!card) return;

      let titulo = card.querySelector(".card-title");
      if (!titulo) return;

      let texto = titulo.textContent;

      let nombre = texto.split("$")[0].trim();

      let precioMatch = texto.match(/\$[\d\.]+/);
      if (!precioMatch) return;

      let precio = parseInt(precioMatch[0].replace(/\$|\./g, ""));

      carrito.push({ nombre, precio });
      mostrarAlerta();

      actualizarCarrito();
    });
  });
function actualizarCarrito() {
  contador.textContent = carrito.length;

  let lista = document.getElementById("lista-carrito");
  let totalElemento = document.getElementById("total-pagar");

  lista.innerHTML = "";

  let total = 0;
  carrito.forEach((producto, index) => {
    total += producto.precio;

    lista.innerHTML += `
      <p>
        ${producto.nombre}
        $${producto.precio.toLocaleString()}
        <button class="eliminar" data-index="${index}">X</button>
      </p>
    `;
  });
totalElemento.textContent = "$" + Number(total).toLocaleString("es-CO");
  // AQUÍ SE VA ACTIVAR EL ELIMINAR
  document.querySelectorAll(".eliminar").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      let index = e.target.dataset.index;

      carrito.splice(index, 1);
      actualizarCarrito();
    });
  });
}
});
function mostrarAlerta() {
  let alerta = document.getElementById("alerta");

  if (!alerta) return;

  alerta.classList.add("mostrar");

  setTimeout(() => {
    alerta.classList.remove("mostrar");
  }, 1500);
}