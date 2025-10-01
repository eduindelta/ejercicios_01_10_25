numero_secreto = 42

print("Adivina el número secreto.")
print("Tienes intentos ilimitados.")

while True:
    intento = input("Introduce un número: ")
    numero_ingresado = int(intento)

    if numero_ingresado < numero_secreto:
        print("El número secreto es mayor.")
    elif numero_ingresado > numero_secreto:
        print("El número secreto es menor.")
    else:
        print("¡Correcto! Has adivinado el número.")
        break