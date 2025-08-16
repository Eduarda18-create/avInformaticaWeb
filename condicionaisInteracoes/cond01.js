//1) Escreva um programa que compare dois números e diga qual o maior.
function encontrarMaiorNumero(a, b) {
    if (a > b) {
        return a;
    } else {
        return b;
    }
}

let resultado = encontrarMaiorNumero(5, 10);
console.log(`O maior número é ${resultado}.`);