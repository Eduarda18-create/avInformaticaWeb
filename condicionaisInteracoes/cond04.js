//4) Escreva um programa que calcule as médias de 5 alunos. Siga as instruções abaixo:
//◦ A lista de alunos será do tipo:
//▪ alunos = [ [“Aluno1”, [10, 50, 100]], [“Aluno2”, [55, 78, 90]], ... ]
//◦ Se a média do aluno for menor que 70, deverá ser exibido “Reprovado”.
//◦ Se a média for maior que 70, exibir “Aprovado”.
//◦ Deve ser exibido:
//▪ Aluno1, média X, Aprovado/Reprovado.
//▪ Aluno2, média X, Aprovado/Reprovado.
//▪ etc.
const alunos = [
    ["Carol", [10, 50, 100]],
    ["Eduarda", [55, 78, 90]],
    ["Maria", [80, 85, 90]],
    ["Roberta", [60, 70, 65]],
    ["Angélica", [95, 100, 90]]
];

alunos.forEach(([nome, notas]) => {
    const media = notas.reduce((acc, nota) => acc + nota, 0) / notas.length;
    const status = media < 70 ? "Reprovado" : "Aprovado";
    console.log(`${nome}, média ${media.toFixed(2)}, ${status}.`);
});
