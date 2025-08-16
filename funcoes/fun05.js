//5) Escreva uma função que receba uma frase e determine qual a maior palavra encontrada.
function encontrarMaiorPalavra(frase) {
    const palavras = frase.split(" ");
    let maiorPalavra = "";

    for (let i = 0; i < palavras.length; i++) {
        if (palavras[i].length > maiorPalavra.length) {
            maiorPalavra = palavras[i];
        }
    }

    return maiorPalavra;
}

let frase = "A programação é divertida";
let resultado = encontrarMaiorPalavra(frase);
console.log(resultado);
