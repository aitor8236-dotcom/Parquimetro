/**
 * Classe Parquimetro - Implementação usando POO
 */
class Parquimetro {
    constructor() {
        // Tabela de preços com valores fixos
        this.tabelaPrecos = [
            { valor: 3.00, tempo: 120 },  // R$ 3,00 = 120 minutos (máximo)
            { valor: 1.75, tempo: 60 },   // R$ 1,75 = 60 minutos
            { valor: 1.00, tempo: 30 }    // R$ 1,00 = 30 minutos
        ];
        this.tempoMaximo = 120; // Tempo máximo permitido: 120 minutos (2 horas)
    }

    /**
     * Calcula o tempo de estacionamento baseado no valor inserido
     * @param {number} valorInserido - Valor em reais
     * @returns {object} Objeto com tempo, troco e mensagem
     */
    calcularTempo(valorInserido) {
        // Validação: valor mínimo de R$1,00
        if (valorInserido < 1.00) {
            return {
                sucesso: false,
                mensagem: "⚠️ Valor insuficiente! O valor mínimo é R$ 1,00.",
                tempo: 0,
                troco: 0
            };
        }

        // Determina o tempo baseado na tabela de preços
        let tempoMinutos = 0;
        let valorUtilizado = 0;
        
        // Percorre a tabela do maior para o menor valor
        for (let faixa of this.tabelaPrecos) {
            if (valorInserido >= faixa.valor) {
                tempoMinutos = faixa.tempo;
                valorUtilizado = faixa.valor;
                break;
            }
        }
        
        // Se não encontrou nenhuma faixa (valor entre 0 e 1.00)
        if (tempoMinutos === 0) {
            return {
                sucesso: false,
                mensagem: "⚠️ Valor insuficiente! O valor mínimo é R$ 1,00.",
                tempo: 0,
                troco: 0
            };
        }
        
        // Calcula o troco
        const troco = valorInserido - valorUtilizado;

        return {
            sucesso: true,
            mensagem: this.formatarMensagem(valorInserido, tempoMinutos, troco, valorUtilizado),
            tempo: tempoMinutos,
            troco: troco.toFixed(2),
            valorUtilizado: valorUtilizado.toFixed(2)
        };
    }

    /**
     * Formata o tempo em horas e minutos
     * @param {number} minutos - Total de minutos
     * @returns {string} Tempo formatado
     */
    formatarTempo(minutos) {
        const horas = Math.floor(minutos / 60);
        const mins = minutos % 60;

        if (horas === 0) {
            return `${mins} minutos`;
        } else if (mins === 0) {
            return `${horas} ${horas === 1 ? 'hora' : 'horas'}`;
        } else {
            return `${horas} ${horas === 1 ? 'hora' : 'horas'} e ${mins} minutos`;
        }
    }

    /**
     * Formata a mensagem de resultado
     * @param {number} valorInserido
     * @param {number} tempoMinutos
     * @param {number} troco
     * @param {number} valorUtilizado
     * @returns {string} Mensagem formatada
     */
    formatarMensagem(valorInserido, tempoMinutos, troco, valorUtilizado) {
        const tempoFormatado = this.formatarTempo(tempoMinutos);
        let mensagem = `
            <div class="resultado-sucesso">
                <h2>✅ Cálculo Realizado</h2>
                <div class="info-box">
                    <p><strong>Valor inserido:</strong> R$ ${valorInserido.toFixed(2)}</p>
                    <p><strong>Valor utilizado:</strong> R$ ${valorUtilizado.toFixed(2)}</p>
                    <p><strong>Tempo de permanência:</strong> ${tempoFormatado}</p>
        `;

        if (troco > 0) {
            mensagem += `<p><strong>Troco:</strong> R$ ${troco.toFixed(2)}</p>`;
            if (tempoMinutos >= this.tempoMaximo) {
                mensagem += `<p class="aviso-limite">⚠️ Tempo máximo atingido!</p>`;
            }
        } else {
            mensagem += `<p><strong>Troco:</strong> Sem troco</p>`;
        }

        // Calcula horário de saída (aproximado)
        const agora = new Date();
        const horarioSaida = new Date(agora.getTime() + tempoMinutos * 60000);
        mensagem += `
                    <p class="horario-saida">
                        <strong>Horário estimado de saída:</strong><br>
                        ${horarioSaida.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                </div>
            </div>
        `;

        return mensagem;
    }
}

// Instância global do parquímetro
const parquimetro = new Parquimetro();

/**
 * Função chamada pelo botão para calcular o estacionamento
 */
function calcularEstacionamento() {
    const valorInput = document.getElementById('valorInput');
    const resultadoDiv = document.getElementById('resultado');
    
    // Obtém e valida o valor
    const valor = parseFloat(valorInput.value);
    
    if (isNaN(valor) || valor <= 0) {
        resultadoDiv.innerHTML = `
            <div class="resultado-erro">
                <h2>❌ Erro</h2>
                <p>Por favor, insira um valor válido!</p>
            </div>
        `;
        return;
    }

    // Calcula usando a classe Parquimetro
    const resultado = parquimetro.calcularTempo(valor);

    if (resultado.sucesso) {
        resultadoDiv.innerHTML = resultado.mensagem;
    } else {
        resultadoDiv.innerHTML = `
            <div class="resultado-erro">
                <h2>❌ Erro</h2>
                <p>${resultado.mensagem}</p>
            </div>
        `;
    }

    // Anima o resultado
    resultadoDiv.style.display = 'block';
    resultadoDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Permite calcular pressionando Enter
document.addEventListener('DOMContentLoaded', function() {
    const valorInput = document.getElementById('valorInput');
    if (valorInput) {
        valorInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calcularEstacionamento();
            }
        });
    }
});
