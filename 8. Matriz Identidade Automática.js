function montarMatrizIdentidade() {
    const tamanho = 4;
    const matriz = [];

    for (let linha = 0; linha < tamanho; linha++) {
        matriz[linha] = [];
        for (let coluna = 0; coluna < tamanho; coluna++) {
        
            if (linha === coluna) {
                matriz[linha][coluna] = 1;
            } else {
                matriz[linha][coluna] = 0;
            }
        }
    }

    console.log("Matriz Identidade 4x4:");
    console.table(matriz);
}
montarMatrizIdentidade();