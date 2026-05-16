// 5) Sabendo da existência da nova placa Mercosul, e que um sistema precisa saber qual o
// tipo da placa em questão, faça um algoritmo que receba uma placa e imprima qual o
// padrão da placa informada e a versão correspondente da mesma placa no outro
// padrão.
// Considerações:
// A placa informada, deverá ser validada, aceitando somente letras maiúsculas de A
// a Z (sem acentos), números positivos e estar no formato AAA9999 ou AAA9A99.
// Caso a placa informada não cumpra esses critérios, o algoritmo deverá imprimir
// “formato inválido”.
// Exemplo 1:
// Para a Placa ABC1234:
// Padrão: Brasil;
// Correspondente : ABC1C34.
// Exemplo 2:
// Para a Placa ABC1C34:
// Padrão: Mercosul;
// Correspondente : ABC1234.


const valor = require("readline-sync")
const placa = valor.question("Digite a sua placa: ").toUpperCase()

const viewPlaca = () =>{
    const typeBrasil = /^[A-Z]{3}[0-9]{4}$/;
    const typeMercoSul = /^[A-Z]{3}[0-9][A-Z][0-9]{2}$/;

    const padraoBrasil = {
        0: "A",
        1: "B",
        2: "C",
        3: "D",
        4: "E", 
        5: "F",
        6: "G",
        7: "H",
        8: "I",
        9: "J"
    }

    const padraoMercosul = {
        A: "0",
        B: "1",
        C: "2",
        D: "3",
        E: "4", 
        F: "5",
        G: "6",
        H: "7",
        I: "8",
        J: "9"
    }

    if(typeBrasil.test(placa)){
        const converteNumero = placa[4]
        const converteMerco = placa.slice(0,4) + padraoBrasil[converteNumero] + placa.slice(5)
        console.log(`Para a Placa: ${placa}`)
        console.log("Padrão: Brasil;");
        console.log(`Correspondente: ${converteMerco}`);
    }
    else if(typeMercoSul.test(placa)){
        const letra = placa[4];
        const converteBrasil =
          placa.slice(0, 4) + padraoMercosul[letra] + placa.slice(5);
        console.log(`Para a Placa: ${placa}`);
        console.log("Padrão: Mercosul;");
        console.log(`Correspondente: ${converteBrasil}`);
    }else{
        console.log("formato inválido")
    }

}

viewPlaca()