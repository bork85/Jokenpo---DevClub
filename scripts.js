const result = document.querySelector('.result')
const humanScore = document.querySelector('#human')
const machineScore = document.querySelector('#machine')

let humanActualScore = 0
let machineActualScore = 0

const playHuman = (humanChoice) => {
    playGame(humanChoice, playMachine())
}

const playMachine = () => {
    const choices = ['paper', 'rock', 'scisor']
    const randonNumber = Math.floor(Math.random() * 3)
    return choices[randonNumber]
}
const playGame = (human, machine) => {
    if (human === machine) {
        result.innerHTML = "Deu empate!"
        result.style.display = 'block'
        setTimeout(() => {
            result.style.display = 'none'; // Ou meuParagrafo.style.visibility = 'hidden';
        }, 2000); // 2000 milissegundos = 2 segundos
    } else if ((human === 'paper' && machine === 'rock') ||
        (human === 'rock' && machine === 'scisor') ||
        (human === 'scisor' && machine === 'paper')
    ) {
        humanActualScore++
        humanScore.innerHTML = humanActualScore
        result.innerHTML = "Você ganhou!"
        result.style.display = 'block'
        humanScore.style.color = 'red'
        setTimeout(() => {
            result.style.display = 'none'; // Ou meuParagrafo.style.visibility = 'hidden';
            humanScore.style.color = 'blue'
        }, 2000); // 2000 milissegundos = 2 segundos
        
    } else {
        machineActualScore++
        machineScore.innerHTML = machineActualScore
        result.innerHTML = "Maquina ganhou!"
        result.style.display = 'block'
        machineScore.style.color = 'red'
        setTimeout(() => {
            result.style.display = 'none'; // Ou meuParagrafo.style.visibility = 'hidden';
            machineScore.style.color = 'blue'
        }, 2000); // 2000 milissegundos = 2 segundos
        
    }
}