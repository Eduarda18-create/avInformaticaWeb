//10) Escreva um programa Javascript que converta o nome e sobrenome de uma pessoa no
//formato:
//◦ Exemplo: “Alan Mathison Turing”.
//◦ Resultado: “T. M. Alan”.

const nomeCompleto = "Alan Mathison Turing";
const partes = nomeCompleto.split(" ");
const sobrenome = partes.pop();
const iniciais = partes.map(p => p.charAt(0).toUpperCase() + ".").join(" ");
const resultado = `${iniciais} ${sobrenome}`;
console.log(resultado);