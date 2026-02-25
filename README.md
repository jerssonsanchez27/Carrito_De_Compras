#  Carrito de Compras - JavaScript Puro

## Descripción del proyecto

Este proyecto es una aplicación web sencilla que simula un carrito de compras.  
Fue desarrollada usando **HTML, CSS y JavaScript puro**, sin frameworks ni bases de datos.  
Permite agregar productos al carrito, modificar cantidades, eliminar productos y calcular el subtotal.  
El carrito se guarda en el navegador usando **LocalStorage**, por lo que no se pierde al recargar la página.

---

## Tecnologías usadas

- HTML
- CSS
- JavaScript puro
- Node.js
- Jest (para pruebas unitarias)
- jsdom

---

## Cómo ejecutar el proyecto

1. Descargar o clonar el repositorio.
2. Abrir el archivo `index.html` directamente en el navegador  
   o usar una extensión como **Live Server** en Visual Studio Code.

No se necesita configuración adicional para ver el proyecto funcionando.

---

## Cómo correr las pruebas unitarias

1. Abrir una terminal en la carpeta del proyecto.
2. Instalar las dependencias con el comando:

   npm install

3. Ejecutar las pruebas con:

   npm test

Las pruebas se ejecutan usando **Jest** y validan la lógica del carrito de compras.

---

## Cómo generar el reporte de cobertura

El reporte de cobertura se genera automáticamente al ejecutar:

npm test

En la consola se muestra el porcentaje de cobertura y además se crea una carpeta llamada `coverage/` donde se puede ver el reporte más detallado.

---

## ¿Qué es jsdom?

jsdom es una herramienta que permite simular un navegador dentro de Node.js.  
Se utiliza para poder probar código JavaScript que interactúa con el DOM, sin necesidad de abrir un navegador real.  
En este proyecto se usa para cumplir con el requisito de pruebas en aplicaciones frontend.

---

## Funcionalidades implementadas

- Listado de productos en tarjetas (cards)
- Agregar productos al carrito
- Aumentar y cambiar la cantidad de productos
- Eliminar productos del carrito
- Mostrar subtotal en tiempo real
- Persistencia del carrito usando LocalStorage
- Pruebas unitarias de la lógica del carrito
- Medición de cobertura de código

---

## Reflexión personal

La parte más difícil del proyecto fue separar la lógica del carrito de la manipulación del DOM, ya que al principio todo estaba junto.  
Para poder hacer las pruebas unitarias fue necesario organizar mejor el código y usar funciones puras, lo cual ayudó a que las pruebas fueran más fáciles de implementar y entender.

---

## Autor

Proyecto desarrollado como ejercicio práctico de iniciación a pruebas unitarias en JavaScript.