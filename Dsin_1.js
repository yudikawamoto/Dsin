// 1) Faça um algoritmo que calcule o salário líquido de um trabalhador em função da
// quantidade de horas por dia, do preço da hora trabalhada e dos dias trabalhados no mês.
// Considerar um desconto de 15% sobre o salário bruto.



const valor = require("readline-sync")
const horasTrabalhadasDia = valor.questionFloat("Digite a quantidade das horas trabalhadas: ")
const valorHora = valor.questionFloat("Digite o valor da hora: ")
const diasTrabalhados = valor.questionInt("Digite o valor de dias trabalhados: ")
const desconto = valor.questionInt("Digite o valor do desconto: ")

// precisamos saber o valor ganho por dia 
const valorGanhoDia = () =>{
    return horasTrabalhadasDia * valorHora
}

// Salario bruto
const salarioBruto = () =>{
    return valorGanhoDia() * diasTrabalhados
}

//  valor do desconto
const valorComDesconto = () =>{
    const valordesconto = desconto /100 
    return salarioBruto() * valordesconto
    
} 

// descobrir o salario liquido
const salariLiquido = () =>{
    return salarioBruto() - valorComDesconto()
}

console.log(`O valor do salário líquido é de R$${salariLiquido()}`)