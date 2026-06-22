const codigos = [101, 205, 309, 442, 584, 613, 770, 891, 934, 1025];
let leitura = prompt("Qual código você deseja rastrear?");
let codigoProcurado = parseInt(leitura);

let indice = codigos.indexOf(codigoProcurado);

if (indice !== -1) {
    alert("Código encontrado no índice: " + indice);
} else {
    alert("Código não cadastrado");
}