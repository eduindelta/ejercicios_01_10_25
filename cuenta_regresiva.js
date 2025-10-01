var numero = prompt("Introduce un número para iniciar la cuenta regresiva:");

var numeroEntero = parseInt(numero);

while (numeroEntero >= 0) {
  console.log(numeroEntero);
  numeroEntero = numeroEntero - 1;
}