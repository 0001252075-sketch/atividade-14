const notas = [8.5, 6.0, 7.5, 9.0, 5.5]; 

const soma = notas.reduce((acumulador, nota) => acumulador + nota, 0);
const mediaGeral = soma / notas.length;

console.log(`Média geral da turma: $${mediaGeral.toFixed(2)}`);

let alunosAcimaDaMedia = 0;

for (let i = 0; i < notas.length; i++) {
    if (notas[i] > mediaGeral) {
        alunosAcimaDaMedia++;
    }
}

console.log(`Quantidade de alunos com nota acima da média: $${alunosAcimaDaMedia}`);