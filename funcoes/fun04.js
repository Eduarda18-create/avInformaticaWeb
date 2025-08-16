//4) Escreva uma função que receba uma frase e uma palavra. Determine se a palavra está presente na frase.
function verificarPresencaPalavra(frase, palavra) {
    return frase.includes(palavra);
}

let frase = "A programação é divertida";
let palavra = "programação";
let resultado = verificarPresencaPalavra(frase, palavra);
console.log(resultado);
