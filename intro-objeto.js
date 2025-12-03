//introdução a objetos chave: + valor
const aluno = {
  nome: "maria",
  matricula: 424627880,
  turma: "B",
};

const pessoa = {
  nome: "Marcos",
  idade: 25,
  temCarro: false,
  casado: false,
  coresFavoritas: ["verde", "preto", "axul"],
  carro: {
    modelo: "corolla",
    ano: 2022,
    itens: ["direção eletrica", "cvt", "banco de couro"],
  },
};
console.log(aluno);
console.log(aluno.matricula);
console.log(aluno.nome);
console.log(aluno.nome === pessoa.nome);
console.log(pessoa.coresFavoritas);
console.log(pessoa.coresFavoritas[2]);
console.log(pessoa.carro.modelo);
console.log(pessoa.carro.itens[1]);

//desafio: crie uma variavel chamada frase, e coloque uma string
// "eu tenho uma carro com cambio[cvt] " - use template string

const frase = `eu tenho uma carro com cambio[${pessoa.carro.itens[1]}]`;

console.log(frase);

// substituindo valores em um objeto
pessoa.carro.itens[3] = "ar";
console.log(pessoa);

// deletando uma propriedade
delete pessoa.casado;
console.log(pessoa);
pessoa.profissao = "programador";
console.log(pessoa);
