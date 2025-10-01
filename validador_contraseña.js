const claveSecreta = "1234";
var claveIngresada;

do {
  claveIngresada = prompt("Introduce tu contraseña:");
} while (claveIngresada !== claveSecreta);

alert("¡Bienvenido!");