var num1 = prompt("Introduce el primer número:");
var num2 = prompt("Introduce el segundo número:");

var numero1 = parseInt(num1);
var numero2 = parseInt(num2);

if (numero1 > numero2) {
  alert("El primer número, " + numero1 + ", es mayor.");
} else if (numero2 > numero1) {
  alert("El segundo número, " + numero2 + ", es mayor.");
} else {
  alert("Ambos números son iguales.");
}