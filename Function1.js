
limparPc()

function limparPc() {
    desconectarCabos()
    abrirGabinete()
    desmontarComponentes()
    aspirarGabinete()
    tirarPoDasFans()
    pincelarPlacaDeVideo()
    passarProdutoNoVidro()

    let nivelDePastaTermica = 3
    verificarNivelDePastaTermica(nivelDePastaTermica)

    recolocarComponentes()
    posicionarFans()
    fecharGabinete()

}

function desconectarCabos() {
    console.log("Desconectando cabos...")
}
    
function abrirGabinete() {
    console.log("Abrindo gabinete...")
}

function desmontarComponentes() {
    console.log("Desmontando componentes...")
}
function aspirarGabinete() {
    console.log("Aspirando gabinete...")
}
function tirarPoDasFans() {
    console.log("tirando pó das fans...")
}

function pincelarPlacaDeVideo() {
    console.log("Pincelando pó da placa de vídeo...")
}

function passarProdutoNoVidro() {
    console.log("Passando produto nos vidros do gabinete...")
}
 

function verificarNivelDePastaTermica(nivelDePastaTermica){

    if(nivelDePastaTermica >= 3){
        console.log("Verificando pasta térmica...")
        console.log("Verificação concluída da pasta térmica, trocar em 2 meses")

    } else if(nivelDePastaTermica === 2){
        console.log("Verificando pasta térmica...")
        console.log(", trocar em um mês")

    } else {
        console.log("Verificando pasta térmica...")
        console.log("Verificação concluída da pasta térmica, trocar imediatamente")

    }
}
    
function recolocarComponentes() {
    console.log("Recolocando componentes...")
}

function posicionarFans() {
    console.log("Posicionando fans...")
}

function fecharGabinete() {
    console.log("Limpeza do PC finalizada!")

}
