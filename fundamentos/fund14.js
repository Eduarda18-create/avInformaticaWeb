//14) Escreva um programa que determine se uma palavra está presente ou não em uma frase. Antes deve ter um “console.log(‘ops’)

const frase = "O programa foi interrompido";
const palavra = "programa";
console.log('ops');
if (frase.includes(palavra)) {
    console.log(`A palavra "${palavra}" está presente na frase.`);
} else {
    console.log(`A palavra "${palavra}" não está presente na frase.`);
}
