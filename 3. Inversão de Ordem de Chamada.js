let alunos = [];
for (let i = 0; i < 6; i++) {
    let nome = prompt(`Digite o nome do ${i + 1}º aluno:`);
    alunos.push(nome);
}
let alunosReversos = alunos.toReversed();
console.log("--- Listagem de Alunos em Ordem Reversa ---");
alunosReversos.forEach((aluno, index) => {
    console.log(`${index + 1}. ${aluno}`);
});
alert("Alunos em ordem reversa:\n" + alunosReversos.join("\n"));