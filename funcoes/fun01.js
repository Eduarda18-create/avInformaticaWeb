//1) Escreva uma função que receba um número e retorne o número invertido. Exemplo: 12356 retornará 65321.
function inverterNumero(num) {
    let numInvertido = 0;
    while (num > 0) {
        const digito = num % 10;
        numInvertido = numInvertido * 10 + digito;
        num = Math.floor(num / 10);
    }
    return numInvertido;
}

let numero = 12356;
let resultado = inverterNumero(numero);
console.log(resultado);