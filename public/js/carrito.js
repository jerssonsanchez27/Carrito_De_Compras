// Agregar producto al carrito
const agregarProducto = (carrito, producto) => {
  const existe = carrito.find(p => p.id === producto.id);

  if (existe) {
    return carrito.map(p =>
      p.id === producto.id
        ? { ...p, cantidad: p.cantidad + 1 }
        : p
    );
  }

  return [...carrito, { ...producto, cantidad: 1 }];
};

// Eliminar producto
const eliminarProducto = (carrito, idProducto) =>
  carrito.filter(p => p.id !== idProducto);

// Cambiar cantidad
const cambiarCantidad = (carrito, idProducto, nuevaCantidad) => {
  if (nuevaCantidad <= 0) {
    return eliminarProducto(carrito, idProducto);
  }

  return carrito.map(p =>
    p.id === idProducto
      ? { ...p, cantidad: nuevaCantidad }
      : p
  );
};

// Calcular subtotal
const calcularSubtotal = carrito =>
  carrito.reduce(
    (total, producto) => total + producto.precio * producto.cantidad,
    0
  );

module.exports = {
  agregarProducto,
  eliminarProducto,
  cambiarCantidad,
  calcularSubtotal
};