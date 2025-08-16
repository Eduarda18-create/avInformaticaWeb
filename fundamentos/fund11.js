// 11) Escreva um programa que receba uma lista de números e retorne os últimos n elementos da lista.
//◦ Exemplo:
//▪ numeros = [10, 58, 68, 88, 25, 45]
//▪ n = 3
//▪ Resultado: [88, 25, 45]
const nums = [10, 58, 68, 88, 25, 45];
const n = 3;
const ultimosElementos = nums.slice(-n);
console.log(ultimosElementos);
