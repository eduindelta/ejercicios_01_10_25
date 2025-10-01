n = int(input("Introduce un número: "))

suma_pares = 0

for numero in range(1, n + 1):
    if numero % 2 == 0:
        suma_pares = suma_pares + numero

print("La suma de todos los números pares hasta", n, "es:", suma_pares)