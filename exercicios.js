// Básico - Ex1
console.log("Ex1: ");

const nome = "Elisson";
const idade  = 26;

console.log("Nome: " + nome + " Idade: " + idade);

// Básico - Ex2
console.log("Ex2: ");

const a = 5;
const b = 10;
const c = 15;
const soma = a + b + c;

console.log("Soma: " + soma);

// Básico - Ex3
console.log("Ex3: ");

const precoProduto = 100;
const quantidade = 50;

console.log("Total compra: " + (precoProduto * quantidade))

// Básico - Ex4
console.log("Ex4: ");

temperaturaCelsius = 50;
temperaturaFAhrenheit = (temperaturaCelsius * 9/5) + 32;

console.log("Temperatura Celsius: " + temperaturaCelsius + " Temperatura Fahrenheit: " + temperaturaFAhrenheit)

// Básico - Ex5
console.log("Ex5: ");

const varString = "string";
const varNumber = 10;
const varBoolean = true;
let variavel;

console.log(typeof(varString));
console.log(typeof(varNumber));
console.log(typeof(varBoolean));
console.log(typeof(variavel));

// ==================================================================================

// Intermediário - Ex1
console.log("Ex1: ");

const numero = 11;
if (numero % 2 == 0) {
    console.log("Par");
} else {
    console.log("Impar");
}

// Intermediário - Ex2
console.log("Ex2: ")

const chovendo = true;
const temGuardaChuva = false;
let vaiSeMolhar;

if (chovendo && !temGuardaChuva) {
    vaiSeMolhar = true;
} else {
    vaiSeMolhar = false;
}

const vaiSeMolher = temGuardaChuva && chovendo;
console.log("Vai se molhar: " + vaiSeMolhar);


// Intermediário - Ex3
console.log("Ex3: ");

const num1 = 5;
const num2 = 7;

console.log(num1 > num2);
console.log(num1 < num2);
console.log(num1 >= num2);
console.log(num1 <= num2);

// Intermediário - Ex4
console.log("Ex4: ");

console.log(5 == "5");
console.log(5 === "5");

// Intermediário - Ex5
console.log("Ex5: ");
const idadePessoa = 18;

console.log(idadePessoa >= 18 ? "Maior de Idade" : "Menor de Idade");

// Intermediário - Ex6
console.log("Ex6: ");

let salario = 1000;
console.log("Salário atual: " + salario);

salario += salario * 0.15;
console.log("Salário aumentado: " + salario);

// ==================================================================================

// Desafio - Ex1
console.log("Ex1: ");
const nota1 = 80;
const nota2 = 85;
const nota3 = 90;
const media = (nota1 + nota2 + nota3) / 3;

const situacao = media >= 6 ? "Aprovado" : media >= 4 ? "Em recuperação" : "Reprovado";
console.log(situacao);

// Desafio - Ex2
console.log("Ex2: ");
const valorCarrinho = 450;
const desconto = 10;

console.log("Total compra: " + (valorCarrinho - (valorCarrinho * desconto / 100)) )

// Desafio - Ex3
console.log("Ex3: ");
const idadeVotante = 16;
const eCidada = true;

const podeVotar = idadeVotante >= 16 && eCidada;

// Desafio - Ex4
console.log("Ex4: ");

const numero2 = 11;

console.log((numero2 & 1) === 0 ? "Par" : "Impar");