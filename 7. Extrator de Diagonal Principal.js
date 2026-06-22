const matriz = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];

let elementosDiagonal = [];
let somatorio = 0;

console.log("Matriz Original:");
console.table(matriz);

for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
     
        if (i === j) {
        elementosDiagonal.push(matriz[i][j]);
        somatorio += matriz[i][j];
        }
    }
}

console.log("Elementos da Diagonal Principal:", elementosDiagonal.join(" + "));
console.log("Somatório Final:", somatorio);