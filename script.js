const resposta = document.querySelector('.resultado');
const pontuacaoHumano = document.getElementById('homem');
const pontuacaoMaquina = document.getElementById('maquina');

let pontosHumano = 0;
let pontosMaquina = 0;


const humano = (humanChoice) => {
    // console.log(humanChoice);
    const machineChoice = maquina();
    // console.log(machineChoice);
    comecarJogo(humanChoice, machineChoice);
}

const maquina = () => {
    const choices = ['pedra', 'papel', 'tesoura'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

const comecarJogo = (humano, maquina) => {
    if(humano === maquina ) {
        resposta.textContent = "Deu empate!";
    } else if(humano === 'papel' && maquina === 'pedra' || humano === 'pedra' && maquina === 'tesoura' || humano === 'tesoura' && maquina === 'papel') {
        pontosHumano++;
        pontuacaoHumano.innerHTML = pontosHumano;
        resposta.textContent = "Você venceu!";
    } else {
        pontosMaquina++;
        pontuacaoMaquina.innerHTML = pontosMaquina;
        resposta.textContent = "A máquina venceu!";

    }   

}
    