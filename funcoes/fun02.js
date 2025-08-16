//2) Escreva uma função que receba uma frase e retorna a quantidade de vogais e de consoantes presentes na frase.

function contarVogaisEConsoantes(frase) {
    const vogais = "aeiouAEIOUáéíóúãõâêîôû";
    let contadorVogais = 0;
    let contadorConsoantes = 0;

    for (let i = 0; i < frase.length; i++) {
        const letra = frase[i];
        if (vogais.includes(letra)) {
            contadorVogais++;
        } else if (letra.match(/[a-zA-Z]/)) {
            contadorConsoantes++;
        }
    }

    return {
        vogais: contadorVogais,
        consoantes: contadorConsoantes
    };
}

let resultado = contarVogaisEConsoantes("att concluída");
console.log(resultado);
