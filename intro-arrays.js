// assuntos que já aprendemos :
// tipos de dados primitivos -string, number, booleano, undedined, null
// variaçoes da string - aspas duplas, asplas simples, crase (template string)
// criaçao de variaveis - var, let, const
// diferenca do let e const
// reatribuiçãode valores na variavel
// operação matematicos
//operadores de comparaçao;
//operadores logicos(e, ou, inverso)
// propriedade typrof
// Assunto: introdução a arrays (listas)

const frutas = ["laranja", "morango", "manga", "uva"];
console.log(frutas[1]);
console.log(frutas[3]);
console.log(frutas[0]);
console.log(frutas[4 - 2]);
console.log(frutas[0] === "banana");
const objeto = "dindin" || "geladinho";
const resultado = objeto === "chupchup";
console.log(resultado);

// substituir o valor no array

frutas[2] = "banana";
frutas[4] = "manga";
frutas[6] = "fruta do conde";

// quantidade de itens de um array

console.log(frutas.length);
console.log(frutas[frutas.length - 1]);
