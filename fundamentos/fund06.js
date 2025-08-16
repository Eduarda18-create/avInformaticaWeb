//6) Escreva um programa que encontre o número com maior quantidade de ocorrência em   um array de números.
const numeros = [1, 2, 3, 2, 4, 5, 2, 6, 7, 8, 9, 10];

const contagem = {};
let maxNumero = null;
let maxContagem = 0;

for (const num of numeros) {
    contagem[num] = (contagem[num] || 0) + 1;
    if (contagem[num] > maxContagem) {
        maxContagem = contagem[num];
        maxNumero = num;
    }
}

console.log(`O número com maior ocorrência é ${maxNumero} e aparece ${maxContagem} vezes.`);