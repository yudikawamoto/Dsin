// 7) Escreva um programa que faça a impressão de um título formatado e centralizado.
// O sistema receberá o título desejado separado em 2 partes, sendo uma superior e
// outra inferior, e o devolverá formatado e centralizado como no exemplo a seguir:

const valor = require("readline-sync");
const titulo1 = valor.question("Insira o titulo 1: ");
const titulo2 = valor.question("Insira o titulo 2: ");

const impressao = () =>{
    const largura = 40

    const linha = "||".repeat(22)
    const space = " ".repeat(40)

    console.log(linha)
    
    const texto1 = titulo1.padStart((largura + titulo1.length)/2).padEnd(largura)
    console.log("||" + space + "||")
    console.log("||" + texto1 + "||")
    
    const texto2 = titulo2
      .padStart((largura + titulo2.length) / 2)
      .padEnd(largura);
    console.log("||" + texto2 + "||");
    console.log("||" + space + "||");

    console.log(linha)
}


impressao()