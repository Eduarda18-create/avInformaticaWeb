//5) Escreva um programa para checar três números inteiros. Se os números estiverem entre 50 e 99 então imprima uma mensagem de sucesso. Caso contrário, se um dos números não estiver dentro do intervalo, imprima uma mensagem de erro.

const num1 = 55;
const num2 = 75;
const num3 = 85;

if (num1 >= 50 && num1 <= 99 && num2 >= 50 && num2 <= 99 && num3 >= 50 && num3 <= 99) {
    console.log("Todos os números estão entre 50 e 99.");
} else {
    console.log("Um ou mais números estão fora do intervalo.");
}