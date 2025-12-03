// operadores de comparação
const numero1 = 15;
const numero2 = 40;
const numero3 = 70;
const numero4 = 10;

const comparacao1 = numero1 < numero2; //true
const comparacao2 = numero3 > numero4; //true
const camparacao3 = 10 <= 3; // false
const camparacao4 = 2 >= 0; //true
const camparacao5 = 10 == 10; //true
const camparacao6 = 10 == "10"; //true
const camparacao7 = 20 === "20";
const camparacao8 = 30 !== 30; //false
const camparacao9 = "30" != 30;

// operadores lógico (tabela verdade )
// e(&), ou(||), inverso(!)

const situacao1 = 10 === 10 || 20 > 50; // true
const situacao2 = 30 !== 30 && 20 >= 20; //false
const situacao3 = !situacao1 || !situacao2; // false
const situacao4 = !(100 >= 10) && !(10 <= 100) && true; //False
