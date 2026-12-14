// horários disponíveis (variável composta)
var horarios = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17]

// conteudo
var caixaHorarios = document.getElementById('horarios')


var texto = ''
for (var c = 0; c < horarios.length; c++) {
    texto = texto + horarios[c] + 'h   '
}

caixaHorarios.innerText = texto

// botão Agendar: confere o serviço e o horário
function agendar() {
    var horarioEscolhido = Number(document.getElementById('horario').value)
    var caixaResultado = document.getElementById('resultado')

    // descobrir qual serviço a pessoa escolheu
    var servico = Number(document.getElementById('servico').value)
    var nomeServico = ''

    switch (servico) {
        case 1:
            nomeServico = 'Corte'
            break
        case 2:
            nomeServico = 'Corte e barba'
            break
        case 3:
            nomeServico = 'Corte, barba e nariz'
            break
    }

    // conferir se o horário está na lista
    var disponivel = false
    for (var c = 0; c < horarios.length; c++) {
        if (horarios[c] == horarioEscolhido) {
            disponivel = true
        }
    }

    if (nomeServico == '') {
        caixaResultado.innerText = 'Escolha o serviço: digite 1, 2 ou 3.'
    } else if (disponivel == true) {
        caixaResultado.innerText = 'Você escolheu ' + nomeServico + ' às ' + horarioEscolhido + 'h.'
    } else {
        caixaResultado.innerText = 'Esse horário não está disponível. Escolha entre 8h e 17h.'
    }
}