// Operadores de subtração e adição

let idade = 30;
console.log('O valor da minha variável é de ' + idade);

idade = 30 + 6;
console.log('Operação de adição ' + idade);

let primeiroNumero = 1023;
let segundoNumero = 23;
idade = 30 - 6;
console.log(primeiroNumero - segundoNumero);

// Operador de Multiplicação
let multiplicador = 4;
let multiplicando = 12;
let produto = multiplicador * multiplicando;
console.log('O resultado da multiplicação é ' + produto);

multiplicador = 8;
produto = multiplicador * multiplicando;
console.log('O novo resultado da multiplicação é ' + produto);

// Situação real
let placaDeVideo = 2100;
let parcelamento = 12;
let valorParcelado = placaDeVideo / parcelamento;

// Veficação do valor de parcelamento
let verificacaoCompra = valorParcelado * 12;
console.log(
  'O valor verificado de compra pelo sistema é de ' + verificacaoCompra
);

// Valor final da compra parcelado em 12x
console.log('O valor da compra foi de ' + valorParcelado);

// Módulo - ex: "10 / 3 dará 3 pra cada um e sobra 1"
let calculo = 10 % 3;
console.log(calculo);


// Operadores de Incremento e <Decremento 
let contador = 1;
contador++; // Incremento
contador--; // Decremento
console.log(contador);

// Operadores de atribuição 
let preco = 10;
preco += 5; // Sinal de atribuição em adição ex: "preco = preco + 5"
preco -= 5; // Sinal de atribuição em subtração ex: "preco = preco - 5"
preco *= 5; // Sinal de atribuição em multicação ex: "preco = preco - 5"
preco /= 5; // Sinal de atribuição em divisão ex: "preco = preco - 5"

console.log("O preço é " + preco);

// Expressões matemáticas

let resultado = 2 * ((5 + 5) - 5);


console.log(resultado);