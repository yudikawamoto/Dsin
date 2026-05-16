// 6) Construa um algoritmo que recebe um número inteiro positivo N e gere uma
// sequência de números inteiros positivos, de 1 a N. O algoritmo deverá avaliar cada
// número dessa sequência da seguinte forma:
// ● Caso seja um número perfeito, imprimir a mensagem “numero perfeito“;
// ● Caso seja um número par, imprimir “numero par”;
// ● Caso seja um número ímpar, imprimir “numero impar”;
// ● Caso seja um número primo, imprimir “numero primo”.
// Considerações:
// Um número perfeito é um número cujo a soma de todos os seus divisores
// naturais próprios (excluindo ele mesmo) é igual ao próprio número.
// Exemplo: 6 pode ser dividido por 1, 2 e 3, e quando você soma esses números o
// resultado é 6



const valor = require("readline-sync")
const valorN = valor.questionInt("Digite um número: ")

const numeroPerfeito = () =>{
    for (let i = 1; i < valorN; i++ ){
        let soma = 0 
        if(soma == i){
            console.log("numero Perfeito")
        }else if(i % 2 === 0){
            console.log("Numero par")
        }else if(i % 2 !== 0){
            console.log("Numero impar")
        }
        let divisor = 0
        for(let j=1; j<i; j++){
            if(i%j ===0){
                divisor++
            }
        }
        if(divisor === 2){
            console.log("numero primo")
        }
    }
}

numeroPerfeito()


// esta incompleta