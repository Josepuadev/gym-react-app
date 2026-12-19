/*
    Convierte un número a números romanos: 4 → "IV", 9 → "IX", 14 → "XIV".
    Recorremos la tabla de mayor a menor y vamos restando:
    14 → cabe un 10 (X), quedan 4 → cabe un 4 (IV) → "XIV"
*/
const TABLA = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
    [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
]

export function aRomano(numero) {
    let resto = numero
    let resultado = ''

    // for...of recorre el array; [valor, simbolo] desestructura cada par
    for (const [valor, simbolo] of TABLA) {
        while (resto >= valor) {
            resultado += simbolo
            resto -= valor
        }
    }

    return resultado
}