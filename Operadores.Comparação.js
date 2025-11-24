// > maior que 
// = igual que
// < menor que
// Variações de >= (maior ou igual) e <= (menor ou igual)

// Exemplo 1 - Idade minima

let idadeMinima = 18
let idadeUsuario = 18
let idadePermitidaValida = idadeUsuario >= idadeMinima

console.log(idadePermitidaValida)

// Exemplo 2 -

let idadeDeCorte = 50;
let idadeDoUsuario = 50;

let resultadoEhTerceiraIdade = idadeDeCorte <= idadeDoUsuario
console.log(resultadoEhTerceiraIdade)



// = é atribuição
// == é para comparar o valor
// === é para comparar o valor e o formato do conteúdo
// !== é diferente ?

let marca1 = "Apple"
console.log(marca1 !== "Samsung")

//guardar o valor em uma variável de resultado TRUE?FALSE
let marca = "Apple"
let resultado = marca === "Samsung"

console.log(resultado)

//valor se for False
let cpfBloqueado = "123.445.222-45"
let cpfUsuario = "222.111.222-09"
let ehCPFBloqueado = cpfUsuario === cpfBloqueado

console.log("O usuario está barrado ? " + ehCPFBloqueado)


// Valor se for TRUE
let CPFPermitido = "222.555.333-02"
let CPFDoUsuario = "222.555.333-02"

let ehBloqueado = CPFDoUsuario !== CPFPermitido

console.log("é um usuario invalido ? " + ehBloqueado)