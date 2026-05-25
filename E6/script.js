const jogos = [
    {

    nome : "The world ends with you",
    empresa: "Square Enix",
    ano: 2007
},
    {

    nome : "Hollow knight silksong",
    empresa: "Team Cherry",
    ano: 2025
    }

,{

    nome : "Living with sister: monochrome fantasy",
    empresa: "Kagura Games",
    ano: 2024
}
];

for (let jogo of jogos){

    console.log(`Nome: ${jogo.nome}
Empresa: ${jogo.empresa}
ano: ${jogo.ano}`)

}

jogos.push({nome: "Rabbit Hole", empresa: "Engi_ee", ano: 2024})

jogos[0].nome = "Neo The world ends with you"
jogos[0].ano = 2022

console.log(`Nome: ${jogos[1].nome}
Empresa: ${jogos[1].empresa}
Ano: ${jogos[1].ano}`)

for (let i=0;i<jogos.length;i++){
    if (jogos[i].ano > 2015){
        console.log(`Nome: ${jogos[i].nome}
Empresa: ${jogos[i].empresa}
Ano: ${jogos[i].ano}`)
    } 
}