// Para qualquer valor de um carro, o custo ao consumidor é a soma do custo de fábrica
// com a porcentagem do distribuidor e dos impostos, ambos aplicados ao custo de fábrica.
// Supondo que a porcentagem do distribuidor seja de 12,5% e a dos impostos de 33%, e
// tendo em vista uma promoção que, pagando a vista, ganha-se 5% de desconto no valor
// final, prepare um algoritmo para ler o custo de fábrica do carro e imprimir o custo ao
// consumidor. Trazer também de forma discriminada os seguintes valores:
// - valor do distribuidor;
// - valor dos impostos;
// - valor do carro;
// - valor do desconto;
// - valor do carro com o desconto aplicado.

// valor do carro == custo ao consumidor == soma do custo da fabrica + porcentagem do distribuidor == 12,5% + impostos == 33%
// pagando a vista == 5%

//  prepare um algoritmo para ler o custo de fábrica do carro e imprimir o custo ao consumidor.
const valor = require("readline-sync");
const valorCarro = valor.questionFloat("Digite o valor do carro: ")

const porcemDistribuidor = 12.5 / 100
const imposto = 33 / 100
const desconto = 5 / 100


const valueTotalComPorcem = () =>{
    const allPorcentagem = porcemDistribuidor + imposto
    
    const valorImpostos = valorCarro * imposto
    const valorDistribuidor = valorCarro * porcemDistribuidor
    
    const valorFinalCarro = valorCarro + valorImpostos + valorDistribuidor
    
    const valorComDesconto =  valorFinalCarro * desconto

    const valorFinal = valorFinalCarro - valorComDesconto

    console.log(`valor do distribuidor: R$${valorDistribuidor}`)
    console.log(`valor do imposto: R$${valorImpostos}`);
    console.log(`valor do carro: R$${valorCarro}`);
    console.log(`valor com o desconto: R$${valorComDesconto}`)
    console.log(`valor com o desconto aplicado: R$${valorFinal}`);
}

valueTotalComPorcem()


