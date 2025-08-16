//9) Escreva um programa que calcule a soma dos tamanhos de todas as palavras em uma frase.

const frase = "vou formatar o computador";
const palavras = frase.split(" ");
const somaTamanhos = palavras.reduce((acc, palavra) => acc + palavra.length, 0);
console.log(`A soma dos tamanhos das palavras é ${somaTamanhos}.`);
