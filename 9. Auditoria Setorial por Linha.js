const desempenhoEquipes = [ [92, 88, 81, 95] ];
function analisarDesempenho(matriz) {
    for (let i = 0; i < matriz.length; i++) {
        let maiorPontuacao = matriz[i][0];
        
    
        for (let j = 1; j < matriz[i].length; j++) {
            if (matriz[i][j] > maiorPontuacao) {
                maiorPontuacao = matriz[i][j];
            }
        }
        
       
        alert(`Equipe ${i + 1}: A maior pontuação registrada dentro de cada uma das 3 equipes foi de ${maiorPontuacao} pontos.`);
    }
}
analisarDesempenho(desempenhoEquipes);