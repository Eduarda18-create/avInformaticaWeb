//3) Escreva uma função que receba uma lista de 10 números e retorne o maior e o menor valor encontrado na lista.
function encontrarMaiorEMenor(numeros) {
    let maior = numeros[0];
    let menor = numeros[0];

    for (let i = 1; i < numeros.length; i++) {
        if (numeros[i] > maior) {
            maior = numeros[i];
        }
        if (numeros[i] < menor) {
            menor = numeros[i];
        }
    }

    return {
        maior: maior,
        menor: menor
    };
}

let numeros = [34, 12, 5, 67, 23, 89, 1, 45, 78, 90];
let resultado = encontrarMaiorEMenor(numeros);
console.log(resultado);