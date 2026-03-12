//DECLARAÇÃO DE VARIÁVEL
var altura = 0;
var largura = 0;
var vidas = 1;
var tempoVida = 15;
var nivel = window.location.search;
var criaMosquitoTempo = 1800;

nivel=nivel.replace('?', '');

/*LÓGICA QUE DEFINE O NÍVEL DE JOGO*/
if (nivel === 'normal') {
    criaMosquitoTempo = 1800;
} else if (nivel === 'dificil') {
    criaMosquitoTempo = 1200;    
}else if (nivel === 'muito-dificil') {
    criaMosquitoTempo = 750;    
}


/*DEFININDO AS DIMENSÕES DA TELA*/
function ajustaTela() {
    //PEGANDO A LARGURA
    largura = window.innerWidth;
    //PEGANDO A ALTURA
    altura = window.innerHeight;

    console.log(largura, altura)
}

//CHAMADA DA FUNÇÃO
ajustaTela();

//FUNÇÃO QUE CONTROLA O TEMPO DE JOGO
var cronometro = setInterval(
    function () {
        tempoVida --;
        //GARANTINDO QUE O USUÁRIO GANHE QUANDO TEMPO FOR 0 E AINDA RESTA VIDA
        if (tempoVida < 0) {
            clearInterval(cronometro);
            clearInterval(criaMosca);
            window.location.href = 'vitoria.html';
            
        } else {
            document.getElementById('cronometro').innerHTML = tempoVida;
        }
        
    }, 1000);


function posicaoRandomica() {

    //REMOÇÃO AUTOMÁTICA DO MOSQUITO ANTERIOR(Caso exista), SEM CLICK
    if (document.getElementById('mosquito')) {
        document.getElementById('mosquito').remove();

        if (vidas > 3) {
            window.location.href = 'fim-jogo.html';

        } else {
            document.getElementById('v' + vidas).src = "./assets/img/coracao_vazio.png";
            vidas++;
        }

    }

    //GERANDO VALORES ALEATÓRIO PARA AS COORDENADAS
    var eixoX = Math.floor(Math.random() * largura) - 90;
    var eixoY = Math.floor(Math.random() * altura) - 90;

    /*GARANTINDO QUE AS POSIÇÕES DO ELEMENTO SEJAM VÁLIDAS(NÃO NEGATIVAS)*/
    eixoX = eixoX < 0 ? 0 : eixoX;
    eixoY = eixoY < 0 ? 0 : eixoY;

    console.log(eixoX, eixoY);

    //CRIANDO UM ELEMENTO HTML DINÂMICO
    var mosquito = document.createElement('img');
    //DEFININDO A IMG DO MOSQUITO
    mosquito.src = './assets/img/mosquito.png';
    //ADICIONANDO AS CLASSES CSS AO ELEMENTO
    mosquito.className = tamanhoMosquito() + ' ' + direcaoMosquito();
    //DEFININDO AS POSIÇÕES DO MOSQUITO
    mosquito.style.left = eixoX + 'px';
    mosquito.style.top = eixoY + 'px';
    mosquito.style.position = 'absolute';
    //CRIANDO ID QUE SERÁ USADO PARA REMOVER O MOSQUITO ANTERIOR
    mosquito.id = 'mosquito';

    //FUNÇÃO QUE REMOVE O MOSQUITO COM CLICK
    mosquito.onclick = function () {
        this.remove();

    }

    //ADICIONANDO O MOSQUITO AO CORPO DA PÁGINA
    document.body.appendChild(mosquito);
}

//FUNÇÃO QUE CONTROLA O TAMANHO DO MOSQUITO
function tamanhoMosquito(params) {
    var classe = Math.floor(Math.random() * 3);

    switch (classe) {
        case 0:
            return 'img-mosquito1';
            break;
        case 1:
            return 'img-mosquito2';
            break;
        case 2:
            return 'img-mosquito3';
            break;
    }
}

//FUNÇÃO QUE CONTROLA O SENTIDO HORIZONTAL DO MOSQUITO
function direcaoMosquito() {
    var direcao = Math.floor(Math.random() * 2);

    switch (direcao) {
        case 0:
            return 'ladoAtual';
            break;
        case 1:
            return 'ladoInvertido';
            break;
    }
}/**/

