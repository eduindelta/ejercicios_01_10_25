var suma = 0;

while (true) {
  var entrada = prompt("Introduce un número (escribe 0 para detenerte):");
  var numero = parseInt(entrada);

  if (numero === 0) {
    break;
  }
  
  suma = suma + numero;
}

alert("La suma total es: " + suma);