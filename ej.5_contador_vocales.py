frase = input("Escribe una frase: ")

contador = 0

for letra in frase:
    letra_minuscula = letra.lower()
    if letra_minuscula == 'a' or letra_minuscula == 'e' or letra_minuscula == 'i' or letra_minuscula == 'o' or letra_minuscula == 'u':
        contador = contador + 1

print("La cantidad de vocales en tu frase es:", contador)