//1) Escreva um programa em Javascript que exiba propriedades de data e hora no seguinte
//formato:
//◦ Hoje é: [dia da semana].
//◦ A hora atual é: [hora atual no formato de HH:MM:SS].

const dataAtual = new Date();
const opcoes = { weekday: 'long', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
const dataFormatada = dataAtual.toLocaleDateString('pt-BR', opcoes);
console.log(`Hoje é: ${dataFormatada}`);