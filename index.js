import { catalogos, preguntar, rl } from "./baseDeDatosSimulada.js";
import { descuento, IVA } from './calculosMatematicos.js';

// Muestra la lista de productos con su id, precio y nombre. "padEnd" muestra uno al lado del otro.
for (let i = 0; i < catalogos.length; i++) {
  let fila = `${catalogos[i].id} ${catalogos[i].nombre.padEnd(10)} $${catalogos[i].precio}`;
  console.log(fila);
}

let carrito = [];
let subtotal = 0;

let seguir = true;

// Bucle que deja agregar productos hasta que se pone "listo"
while (seguir) {
  let respuesta = await preguntar("Elegí un producto: ");
  
  // lista de seleccion
  if (respuesta === "listo") {
    seguir = false;
  } else {
    let numero = Number(respuesta);
    if (numero >= 0 && numero < catalogos.length) {
      carrito.push(catalogos[numero].nombre);
      subtotal += catalogos[numero].precio;
    } else {
      console.log("Opción inválida");
    }
  }
}

console.log("Su lista de compras es: ", carrito);
console.log("Precio subtotal:", subtotal);
let precioIVA = IVA(subtotal)
console.log("Precio con IVA:", precioIVA);
let neto = descuento(precioIVA);
console.log("Precio neto: ", neto);
  rl.close();
