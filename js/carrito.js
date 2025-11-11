const carritoIcono = document.querySelector(".carrito-icono");
const contadorCarrito = document.querySelector(".contador-carrito");
const menuCarrito = document.querySelector(".menu-carrito");
const listaCarrito = document.querySelector(".lista-carrito");
const totalCarrito = document.querySelector(".total-carrito");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// === FUNCIÓN PRINCIPAL: actualizar el carrito ===
function actualizarCarrito() {
  contadorCarrito.textContent = carrito.length;

  listaCarrito.innerHTML = "";
  let total = 0;

  carrito.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <img src="${item.image}" alt="${item.nombre}" style="width:40px; height:40px; border-radius:8px; margin-right:10px;">
      ${item.nombre} - <strong>$${item.precio}</strong>
      <button class="eliminar" data-index="${index}">❌</button>
    `;
    listaCarrito.appendChild(li);
    total += item.precio;
  });

  totalCarrito.textContent = `$${total}`;
  localStorage.setItem("carrito", JSON.stringify(carrito));

  // Eliminar producto del carrito
  document.querySelectorAll(".eliminar").forEach(boton => {
    boton.addEventListener("click", e => {
      const index = e.target.dataset.index;
      carrito.splice(index, 1);
      actualizarCarrito();
    });
  });
}


// === ESCUCHAR BOTONES "AGREGAR AL CARRITO" ===
document.addEventListener("DOMContentLoaded", () => {
  const botones = document.querySelectorAll(".btn-agregar");

  botones.forEach(boton => {
    boton.addEventListener("click", e => {
      e.preventDefault();
      const nombre = boton.dataset.nombre;
      const precio = parseFloat(boton.dataset.precio.replace("$", ""));
      const image = boton.dataset.image;

      // Evitar duplicados
    const yaExiste = carrito.some(item => item.nombre === nombre);
      if (yaExiste) {
      alert("⚠️ Ya tenés esta skin en tu cuenta, no podés comprarla dos veces.");
      return;
}


      carrito.push({ nombre, precio, image });
      actualizarCarrito();
    });
  });

  

  // Mostrar / ocultar menú del carrito
  carritoIcono.addEventListener("click", () => {
    menuCarrito.classList.toggle("visible");
  });

  actualizarCarrito();
});

document.addEventListener("DOMContentLoaded", () => {
    const botonPagar = document.querySelector(".btn-pagar");
    if (botonPagar) {
      botonPagar.addEventListener("click", () => {
        if (carrito.length === 0) {
          alert("🛒 Tu carrito está vacío. ¡Agregá alguna skin primero!");
          return;
        }
  
        // Efecto visual al pagar
        botonPagar.innerText = "✨ Procesando... ✨";
        botonPagar.style.background = "linear-gradient(90deg, #ff00ff, #8a47ff)";
        botonPagar.style.boxShadow = "0 0 20px #ff00ff, 0 0 40px #8a47ff";
        botonPagar.disabled = true;
  
        setTimeout(() => {
          alert("💸 ¡Compra realizada con éxito! Tus skins ya son tuyas 🔥");
          carrito = [];
          actualizarCarrito();
          botonPagar.innerText = "💥 Pagar ahora 💥";
          botonPagar.disabled = false;
        }, 2000);
      });
    }
  });

  function lanzarMonedas(cantidad = 20) {
    const contenedor = document.getElementById("efecto-monedas");
  
    for (let i = 0; i < cantidad; i++) {
      const moneda = document.createElement("div");
      moneda.classList.add("moneda");
      moneda.style.left = Math.random() * 100 + "vw";
      moneda.style.animationDuration = 1.5 + Math.random() * 1.5 + "s";
      moneda.style.width = moneda.style.height = 20 + Math.random() * 20 + "px";
      contenedor.appendChild(moneda);
  
      // Eliminar moneda después de caer
      setTimeout(() => moneda.remove(), 2000);
    }
  }
  
  // Integrar el efecto al pagar
  document.addEventListener("DOMContentLoaded", () => {
    const botonPagar = document.querySelector(".btn-pagar");
    if (botonPagar) {
      botonPagar.addEventListener("click", () => {
        if (carrito.length === 0) {
          alert("🛒 Tu carrito está vacío. ¡Agregá alguna skin primero!");
          return;
        }
  
        botonPagar.innerText = "✨ Procesando... ✨";
        botonPagar.style.background = "linear-gradient(90deg, #ff00ff, #8a47ff)";
        botonPagar.disabled = true;
  
        setTimeout(() => {
            lanzarMonedas(25); // 💰 lanza monedas
            mostrarMensajeExito(); // 🌟 muestra el texto "¡COMPRA EXITOSA!"
            carrito = [];
            actualizarCarrito();
            botonPagar.innerText = "💥 Pagar ahora 💥";
            botonPagar.disabled = false;
          }, 2000);
      });
    }
  });

  function mostrarMensajeExito() {
    const mensaje = document.getElementById("mensaje-exito");
    mensaje.classList.add("mostrar");
  
    // Ocultar después de 3 segundos
    setTimeout(() => {
      mensaje.classList.remove("mostrar");
    }, 3000);
  }


  const filtroRareza = document.getElementById("filtroRareza");
const buscarSkin = document.getElementById("buscarSkin");
const productos = document.querySelectorAll(".Producto");

function filtrarProductos() {
  const rareza = filtroRareza.value.toLowerCase();
  const busqueda = buscarSkin.value.toLowerCase();

  productos.forEach(prod => {
    const nombreReal = prod.querySelector(".nombreSkin").textContent.toLowerCase();
    const prodRareza = prod.dataset.rareza.toLowerCase();
    let mostrar = true;

    // Filtro rareza
    if (rareza !== "todas" && prodRareza !== rareza) mostrar = false;

    // Filtro búsqueda
    if (busqueda && !nombreReal.includes(busqueda)) mostrar = false;

    prod.style.display = mostrar ? "flex" : "none";
  });
}

// Eventos
if (filtroRareza) filtroRareza.addEventListener("change", filtrarProductos);
if (buscarSkin) buscarSkin.addEventListener("input", filtrarProductos);