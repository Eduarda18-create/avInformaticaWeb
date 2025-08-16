//13) Escreva um programa que leia uma lista de números. Eleve cada um dos números a 3 e
//depois some o total de valores obtidos.

const nums = [1, 7, 3, 5];
const soma = nums.reduce((acc, num) => acc + Math.pow(num, 3), 0);
console.log(soma);