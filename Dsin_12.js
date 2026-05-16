// 12) Programe um pato.

const pato = {
  nome: "patinho Quack",
  habilidade: "andar e nadar",
  grunido: "QUAACK - QUAACK - QUAACK - QUAACK  ",
  comida: "Milho"
};

function falar(texto, tempo) {
  setTimeout(() => {
    console.log(texto);
  }, tempo);
}

falar(`Esse é o ${pato.nome}`, 1000);

falar(
  `tem habilidades como ${pato.habilidade} e gosta de comer ${pato.comida}`,
  2000,
);

falar(`e quando ele ganha milho ele faz ${pato.grunido}`, 3000);
