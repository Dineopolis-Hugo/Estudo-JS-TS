//TIPOS DE DADOS PRIMITIVOS

let nome = "Hugo"; //String
console.log("Seu nome é: " + nome);

let idade = 19; //Number
console.log ("Sua idade é: " + idade);

let deMaior = (idade >= 18); //Boolean
console.log ("Você é de maior? " + deMaior);

let endereco = null; //Variavel nula, sem valor atribuido
console.log ("Seu endereço é:" + endereco);

let total; //Variavel indefinida, sem nada atribuido
console.log ("O total é: " + total);


if(idade){
    console.log("multiplicação: " + nome * 2);
}
else{
    console.log("Idade não existe");
}

//O JS não consegue multiplicar uma string por um número, então ele retorna NaN (Not a Number)
//Mas se a string for um número, ele consegue fazer a multiplicação

//Em contextos de interação entre diferentes tipos de dados,
//o JS faz a conversão automática para o tipo de dado que ele
//considera mais apropriado para a operação. (coerção de tipos)


//COERÇÃO IMPLÍCITA 
console.log("5"+ 1); //"51" (String)
console.log("5"- 1); //4 (Number)
console.log("5"* 2); //10 (Number)
console.log("5"/ 2); //2.5 (Number)

//COERÇÃO EXPLÍCITA
let numero = 1;
let numeroString = String(numero); //converte para string

let stringNumero = "123";
let stringParaNumero = Number(stringNumero); //converte para number

let segundoNumero = (10).toString(); //converte para string com método

let stringInvalida = "Hugo";
let stringParaNumeroInvalido = Number(stringInvalida); //converte para number, mas retorna NaN (Not a Number)


//VARIAVEIS

//let: variável de escopo LOCAL, pode ser alterada

let dinheiro = 1000;
dinheiro = 0;


//const: variável de escopo local, não pode ser alterada (CONSTANTE)

const pi = 3.14;
const diasAno = 365;

//var: variável de escopo GLOBAL, pode ser alterada (não recomendado)

var idadeVar = 19;
idadeVar = 20;


//operadores aritméticos

let count =0;
count++; //incremento
count--; //decremento 

// [ == ] => compara valor (com coersão de tipos)
// [ === ] => compara valor e tipo (sem coersão de tipos)
console.log(1 == "1"); // true
console.log(1 === "1"); // false

console.log ("É igual? " , 1 == "1" ? "Igual" : "Diferente");
 //Operador ternário 
 //Estrutura [ condição "?" valor se verdadeiro : " valor se falso ]