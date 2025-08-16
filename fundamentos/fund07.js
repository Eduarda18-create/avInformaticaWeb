//7) Escreva um programa que receba uma frase, realize modificações em cada palavra e exiba a nova frase modificada seguindo os critérios:
//◦ Se a palavra tiver um tamanho menor que 5 caracteres, transforme tudo em maiúsculo.
//◦ Se a palavra tiver um tamanho maior que 5 caracteres, transforme tudo em minúsculo.

const frase = "Meu computador tá lento";
const palavras = frase.split(" ");
const novaFrase = palavras.map(palavra => {
    if (palavra.length < 5) {
        return palavra.toUpperCase();
    } else {
        return palavra.toLowerCase();
    }
}).join(" ");
console.log(novaFrase);