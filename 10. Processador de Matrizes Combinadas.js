const matrizA = [4, 5, 6];
const matrizB = [10, 11, 12];
const matrizC = [0, 0, 0];

for (let i = 0; i < 2; i++) {

    matrizC[i] = []; 
    
    for (let j = 0; j < 3; j++) {
       
        matrizC[i][j] = matrizA[i][j] + matrizB[i][j];
    }
}

console.log("--- Resultado da Matriz C ---");
console.table(matrizC);