












// Função torrada com parâmetros

// Função main chama todas as funções criadas que fazem parte dessa ação

torrada("pão integral" , "Gustavo")
torrada("pão de forma" , "Beatriz")


function torrada(pao, nome){
    pegarPao(pao)
    passandoManteiga(pao)
    colocarPao(pao)
    torrar(pao)
    injetarPao(pao, nome)

}

// Lógica implementada

function pegarPao(pao){
    console.log("Pegando " + pao + " da despensa")
}

function passandoManteiga(pao){
    console.log("Passando a manteiga no " + pao)
}
function colocarPao(pao){
    console.log("Colocando " + pao + " na torradeira")
}

function torrar(pao){
    console.log("Torrando " + pao + "...")

}

function injetarPao(pao , nome){
    console.log("Preparando para injetar o " + pao)
    console.log("Torrada finalizada com " + pao + " a pedido de " + nome)

}
