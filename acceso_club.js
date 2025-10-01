var edad = prompt("¿Cuál es tu edad?");
var dinero = prompt("¿Tienes dinero? (escribe si o no)");

var edadNumero = parseInt(edad);
var respuestaDinero = dinero.toLowerCase();

if (edadNumero >= 18 && respuestaDinero === "si") {
  alert("Puedes entrar. ¡Bienvenido!");
} else {
  alert("Lo siento, no puedes entrar.");
}