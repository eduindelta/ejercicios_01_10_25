var numero = prompt("Introduce un número para ver su tabla:");

var numeroEntero = parseInt(numero);

for (var i = 1; i <= 10; i++) {
  var resultado = numeroEntero * i;
  console.log(numeroEntero + " x " + i + " = " + resultado);
}