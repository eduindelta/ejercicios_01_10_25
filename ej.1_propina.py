print("Bienvenido a la calculadora de propinas")

costo = float(input("Por favor, introduce el total de la cuenta: "))
porcentaje = float(input("Qué porcentaje de propina te gustaría dar? "))

propina = costo * (porcentaje / 100)
total = costo + propina

print("El costo de la cuenta es:", costo)
print("La propina es:", propina)
print("El total a pagar es:", total)