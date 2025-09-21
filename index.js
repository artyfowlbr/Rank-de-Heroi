const readline = require('readline'); // Importa o módulo readline
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
}); // Cria a interface de leitura
rl.question('Digite seu Nick: ', (nickname) => {
  rl.question('Digite seu XP: ', (xp) => {
    // Converte o XP para um número
    let exp = parseInt(xp);
    let nivel = "";
    // Determina o nível com base no XP
    if (exp < 1000) {
      nivel = "Ferro";
    } else if (exp >= 1001 && exp <= 2000) {
      nivel = "Bronze";
    } else if (exp >= 2001 && exp <= 5000) {
      nivel = "Prata";
    } else if (exp >= 5001 && exp <= 7000) {
      nivel = "Ouro";
    } else if (exp >= 7001 && exp <= 8000) {
      nivel = "Platina";
    } else if (exp >= 8001 && exp <= 9000) {
      nivel = "Ascendente";
    } else if (exp >= 9001 && exp <= 10000) {
      nivel = "Imortal";
    } else {
      nivel = "Radiante";
    }
    
    // Exibe o resultado
    console.log("O Herói " + nickname + " está no rank " + nivel);
    rl.close();// Fecha a interface de leitura
  });
});