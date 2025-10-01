var dia = prompt("Escribe un día de la semana:");

var diaProcesado = dia.toLowerCase();

switch (diaProcesado) {
  case "lunes":
  case "martes":
  case "miercoles":
  case "jueves":
  case "viernes":
    alert("Es un día laboral.");
    break;

  case "sabado":
  case "domingo":
    alert("¡Es fin de semana!");
    break;

  default:
    alert("Por favor, escribe un día de la semana válido.");
    break;
}