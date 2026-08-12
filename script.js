// Solicitar el primer número al usuario
let numero1 = prompt("Ingresa el primer número");

// Convertir el valor recibido de texto a número
numero1 = Number(numero1);

// Solicitar el segundo número al usuario
let numero2 = prompt("Ingresa el segundo número");

// Convertir el valor recibido de texto a número
numero2 = Number(numero2);

// Solicitar el tercer número al usuario
let numero3 = prompt("Ingresa el tercer número");

// Convertir el valor recibido de texto a número
numero3 = Number(numero3);

// Verificar que los tres valores sean números válidos
if (isNaN(numero1) || isNaN(numero2) || isNaN(numero3)) {

  console.log("Error: debes ingresar únicamente números.");

} else {

  // Verificar si los tres números son iguales
  if (numero1 === numero2 && numero2 === numero3) {
    console.log("Los tres números son iguales.");
  }

  // Guardar los tres números en un arreglo
  let numeros = [numero1, numero2, numero3];

  // Ordenar los números de menor a mayor
  let menorAMayor = [...numeros].sort((a, b) => a - b);

  // Ordenar los números de mayor a menor
  let mayorAMenor = [...numeros].sort((a, b) => b - a);

  // Identificar el número menor, central y mayor
  let menor = menorAMayor[0];
  let centro = menorAMayor[1];
  let mayor = menorAMayor[2];

  // Mostrar los resultados en consola
  console.log("Número mayor:", mayor);
  console.log("Número del centro:", centro);
  console.log("Número menor:", menor);

  console.log("De mayor a menor:", mayorAMenor);
  console.log("De menor a mayor:", menorAMayor);
}

