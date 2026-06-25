// lista de productos
export const catalogos = [
  {
    id: 0,
    nombre: "harina",
    precio: 1200,
    stock: 20,
  },
  {
    id: 1,
    nombre: "azucar",
    precio: 900,
    stock: 25,
  },
  {
    id: 2,
    nombre: "leche",
    precio: 1900,
    stock: 50,
  },
  {
    id: 3,
    nombre: "galletas",
    precio: 2000,
    stock: 15,
  },
  {
    id: 4,
    nombre: "gaseosa",
    precio: 2500,
    stock: 30,
  },
  {
    id: 5,
    nombre: "manteca",
    precio: 2100,
    stock: 13,
  },
];

// permite leer los datos que se ingresan a la terminal
import readline from "readline";

//conecta la entrada (stdin) para mostrar en pantalla (stdou)
export const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// espera a que el usuario escriba algo, cuando lo hace, deja que el while empiece a andar
export function preguntar(texto) {
  return new Promise((resolve) => {
    rl.question(texto, (respuesta) => {
      resolve(respuesta);
    });
  });
}