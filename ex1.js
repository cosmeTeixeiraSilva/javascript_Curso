const prompt = require('prompt-sync')({ sigint: true })

//CRIAR MINHAS VAR
let notas = []
let total = 0, media

//CRIAR MINHA REPETIÇÃO
for (let i = 0; i < 4; i++) {
    //Digitar uma Nota
    let nota = Number(prompt("Digite uma NOTA "))
    //Adiciono no ARRAY ou VETOR
    notas[i] = nota
    //SOMAR
    total = total + nota
}
//Mostre todas notas 
console.log("Todas notas: ", notas)
console.log("Soma de todas notas: ", total)
media = total / 4
console.log("A média é: ", media)




