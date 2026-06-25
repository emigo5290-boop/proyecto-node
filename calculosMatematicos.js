// calcula el IVA del subtotal
export function IVA(subtotal) {
  return subtotal + subtotal * 0.21;
}

// si el total + IVA pasa de los 5mil, agrega el descuento del 10%
export function descuento(precioIVA) {
  if (precioIVA >= 5000) {
    return precioIVA - precioIVA * 0.10;
  } else {
    return console.log("No hay descuento");
  }
}