let matriz = [
    [2, 2, 2],
    [2, 2, 2],
    [2, 2, 2]
];

alert("Por favor, preencha os 9 valores sequencialmente.");

for (let linha = 0; linha < 3; linha++) {
    for (let coluna = 0; coluna < 3; coluna++) {
    matriz[linha][coluna] = parseInt(prompt(`Digite o valor para a posição [${linha}][${coluna}]:`));
    }
}

console.log("Relatório é:");
console.table(matriz);