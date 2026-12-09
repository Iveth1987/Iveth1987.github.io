// Carrito guardado en el navegador
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// Función que ya usas en tus botones
function agregarAlCarrito(nombre, precio) {
  // Busca si ya existe
  let producto = carrito.find(p => p.nombre === nombre);

  if (producto) {
    producto.cantidad++;
  } else {
    carrito.push({ nombre: nombre, precio: precio, cantidad: 1 });
  }

  // Guarda y actualiza
  localStorage.setItem('carrito', JSON.stringify(carrito));
  actualizarCarrito();

  // Mensaje de que sí se agregó
  alert('✅ ' + nombre + ' agregado al carrito');
}

function actualizarCarrito() {
  let total = 0;
  let cantidadTotal = 0;
  let lista = document.getElementById('lista-carrito');
  let totalElemento = document.getElementById('total-carrito');
  let contador = document.getElementById('contador-carrito');

  if (!lista) return;

  lista.innerHTML = '';

  carrito.forEach((p, index) => {
    let subtotal = p.precio * p.cantidad;
    total += subtotal;
    cantidadTotal += p.cantidad;

    lista.innerHTML += `
      <div style="display:flex; justify-content:space-between; padding:10px; border-bottom:1px solid #eee;">
        <span>${p.nombre} x ${p.cantidad}</span>
        <span>$${subtotal} <button onclick="eliminarDelCarrito(${index})">❌</button></span>
      </div>
    `;
  });

  if (totalElemento) totalElemento.textContent = '$' + total;
  if (contador) contador.textContent = cantidadTotal;
}

function eliminarDelCarrito(index) {
  carrito.splice(index, 1);
  localStorage.setItem('carrito', JSON.stringify(carrito));
  actualizarCarrito();
}

function vaciarCarrito() {
  carrito = [];
  localStorage.removeItem('carrito');
  actualizarCarrito();
}

// BOTÓN DE COMPRAR - Aquí se hace la compra
function comprar() {
  if (carrito.length === 0) {
    alert('Tu carrito está vacío');
    return;
  }

  let total = carrito.reduce((sum, p) => sum + (p.precio * p.cantidad), 0);
  let mensaje = 'Hola PetShop, quiero comprar:%0A';

  carrito.forEach(p => {
    mensaje += `- ${p.nombre} x${p.cantidad} = $${p.precio * p.cantidad}%0A`;
  });

  mensaje += `%0ATotal: $${total}`;

  // Te manda a WhatsApp con el pedido listo
  // Cambia el 5215555555555 por tu número real
  window.open('https://wa.me/5215555555555?text=' + mensaje, '_blank');

  // Limpia el carrito después de comprar
  vaciarCarrito();
}

// Cuando carga la página, muestra el carrito
document.addEventListener('DOMContentLoaded', actualizarCarrito);