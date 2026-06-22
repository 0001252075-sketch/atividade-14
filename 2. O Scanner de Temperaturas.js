const temperaturas = [22.5, 24.0, 26.3, 28.1, 25.0, 29.5, 29.5, 27.2, 23.8, 21.0];
let maiorTemperatura = temperaturas[0];
let indiceMaior = 0;

for (let i = 1; i < temperaturas.length; i++) {
    if (temperaturas[i] > maiorTemperatura) {
    maiorTemperatura = temperaturas[i];
    indiceMaior = i;
    }
}

console.log("Temperaturas registradas:", temperaturas);
console.log("Maior temperatura cadastrada: " + maiorTemperatura + "ºC");
console.log("Índice (posição) onde foi encontrada: " + indiceMaior);