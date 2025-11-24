// Estrutura de decisão 
// Switch / Case / Break / Default

let fruta = "morango"

switch(fruta){
	case "laranja":
    case "manga":
    console.log("Suco de " + fruta)
    break
    
    case "banana":
    case "morango":
    console.log("Vitamina de " + fruta)
    break
    
    case "limão":
    console.log("Limonada de " + fruta)
    
    default: 
    console.log("Suco genérico")
    
}

