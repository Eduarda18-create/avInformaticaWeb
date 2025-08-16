//4) Faça um programa que verifique dois números. O retorno deverá ser true se um dos números é 30 ou se a soma dos dois é 30. Ou ainda será true se os dois números forem 12

const num1 = 30;
const num2 = 10;

const resultado = num1 === 30 || num2 === 30 || (num1 + num2 === 30) || (num1 === 12 && num2 === 12);
console.log(resultado);