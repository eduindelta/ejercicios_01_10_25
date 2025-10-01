const tasaCambio = 0.93;

var dolares = prompt("Introduce los dólares:");

var dolaresNumero = parseFloat(dolares);

var euros = dolaresNumero * tasaCambio;

console.log(euros.toFixed(2));