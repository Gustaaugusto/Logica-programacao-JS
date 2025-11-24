// And - Só retorna True se atender as duas condições
let idade = 18
let vistoVerificado = true
let resultado = (idade >= 18) && (vistoVerificado === true) 
console.log(resultado)

// Segundo exemplo - Jogo 
// condição de vitória - 100 moedas e 1 item estrela

let moedasColetadas = 100
let item = "estrela"
let conclusao = (moedasColetadas >= 100) && (item === "estrela")
console.log(conclusao)

// OR  (||) Pipes - Nosso boneco só pode sair se não estiver chovendo OR com guarda-chuva
// True se atender uma das duas condições
let tempo = "Chuva"
let itemJogo = "guarda chuva"
let podeSair = (tempo !== "Chuva") || (itemJogo === "guarda chuva")
console.log("Nosso personagem pode sair? " + podeSair)

// NOT (!) - Nega uma afirmação 
let tempoDois = "chuva"
let resultadoNot = tempoDois !== "chuva"
console.log(!resultadoNot)

// NOT (!) - com mais uma condição e polaridade invertida
let tempoTres = "chuva"
let horario = 8
let resultadoNotPolar = !(tempoTres !== "chuva") && (horario > 6)
console.log(resultadoNot)



