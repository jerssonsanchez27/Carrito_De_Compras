
// DATOS DE PRODUCTOS

const productos = [
  { id: 1, nombre: "Laptop", precio: 1500000, imagen: "ASSETS/laptop.png" },
  { id: 2, nombre: "Auriculares", precio: 150000, imagen: "ASSETS/auriculares.png" },
  { id: 3, nombre: "Teclado", precio: 80000, imagen: "ASSETS/teclado.png" },
  { id: 4, nombre: "Mouse", precio: 40000, imagen: "ASSETS/mouse.png" }
];


// FUNCIONES DEL CARRITO

const agregarProducto = (carrito, producto) => {
  const existe = carrito.find(p => p.id === producto.id);

  if (existe) {
    return carrito.map(p =>
      p.id === producto.id
        ? { ...p, cantidad: p.cantidad + producto.cantidad }
        : p
    );
  }

  return [...carrito, producto];
};

const eliminarProducto = (carrito, idProducto) =>
  carrito.filter(p => p.id !== idProducto);

const cambiarCantidad = (carrito, idProducto, nuevaCantidad) => {
  if (nuevaCantidad <= 0) {
    return eliminarProducto(carrito, idProducto);
  }

  return carrito.map(p =>
    p.id === idProducto ? { ...p, cantidad: nuevaCantidad } : p
  );
};

const calcularSubtotal = carrito =>
  carrito.reduce((total, p) => total + p.precio * p.cantidad, 0);


// DOM

const listaProductos = document.getElementById("lista-productos");
const itemsCarrito = document.getElementById("carrito-items");
const subtotalElemento = document.getElementById("subtotal");


// ESTADO

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// LOCALSTORAGE

const guardarCarrito = () =>
  localStorage.setItem("carrito", JSON.stringify(carrito));


// RENDER PRODUCTOS

const renderizarProductos = () => {
  listaProductos.innerHTML = "";

  productos.forEach(producto => {
    const card = document.createElement("div");
    card.classList.add("producto");

    card.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <h3>${producto.nombre}</h3>
      <p>$${producto.precio}</p>
      <input type="number" min="1" value="1" class="cantidad">
      <button>Agregar</button>
    `;

    card.querySelector("button").addEventListener("click", () => {
      const cantidad = Number(card.querySelector(".cantidad").value);

      carrito = agregarProducto(carrito, {
        ...producto,
        cantidad
      });

      guardarCarrito();
      renderizarCarrito();
    });

    listaProductos.appendChild(card);
  });
};


// RENDER CARRITO

const renderizarCarrito = () => {
  itemsCarrito.innerHTML = "";

  carrito.forEach(producto => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${producto.nombre}</span>
      <input type="number" min="1" value="${producto.cantidad}">
      <span>$${producto.precio * producto.cantidad}</span>
      <button>❌</button>
    `;

    li.querySelector("input").addEventListener("change", e => {
      carrito = cambiarCantidad(carrito, producto.id, Number(e.target.value));
      guardarCarrito();
      renderizarCarrito();
    });

    li.querySelector("button").addEventListener("click", () => {
      carrito = eliminarProducto(carrito, producto.id);
      guardarCarrito();
      renderizarCarrito();
    });

    itemsCarrito.appendChild(li);
  });

  subtotalElemento.textContent = `Subtotal: $${calcularSubtotal(carrito)}`;
};


renderizarProductos();
renderizarCarrito();