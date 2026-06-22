const estoqueProdutos = new Number(8);
let somaTotalEstoque = 0;
for (let i = 0; i < estoqueProdutos.length; i++) {
let entrada = prompt(`Digite a quantidade de caixas armazenadas para o Produto ${i + 1}:`);
    estoqueProdutos[i] = Number(entrada) || 0;
}
for (let i = 0; i < estoqueProdutos.length; i++) {
    somaTotalEstoque += estoqueProdutos[i];
}
alert(`Varredura concluída!\nA soma total de todo o estoque é: ${somaTotalEstoque} caixas.`);
console.log("Total geral em estoque:", somaTotalEstoque);