//2) Escreva um programa em Javascript que calcule a área de um triângulo. Você pode fornecer os valores de cada lado em variáveis separadas ou em uma lista de valores.
const lA = 5;
const lB = 10;
const lC = 7;

const semiPerimetro = (lA + lB + lC) / 2;
const area = Math.sqrt(semiPerimetro * (semiPerimetro - lA) * (semiPerimetro - lB) * (semiPerimetro - lC));
console.log(`A área do triângulo é: ${area}`);