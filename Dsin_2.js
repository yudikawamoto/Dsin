// 2) Faça um algoritmo que receba 4 valores inteiros A, B, C e D. Dados os valores,
// se B for maior do que C e se D for maior do que A, e a soma de C com D for maior que a soma de
// A e B, e ainda, se ambos, C e D forem positivos e A for par, escrever a mensagem "Valores
// aceitos", se não escrever "Valores não aceitos".

const valor = require("readline-sync")
const valorA = valor.questionFloat("Digite o valor de A: ")
const valorB = valor.questionFloat("Digite o valor de B: ")
const valorC = valor.questionInt("Digite o valor de C: ")
const valorD = valor.questionInt("Digite o valor de D: ")

const valores = () =>{
    const comparaBC = valorB > valorC
    const comparaDA = valorD > valorA
    const somaCD = valorC + valorD
    const somaAB = valorA + valorB
    const maior = somaCD > somaAB;
    const ambosCD = valorC > 0 && valorD > 0
    const par = valorA %2 === 0
    const final = comparaBC && comparaDA && maior && ambosCD && par;
    
    if(final){
        console.log("Valores aceitos")
    }else{
        console.log("Valores não aceitos")
    }

}

valores()