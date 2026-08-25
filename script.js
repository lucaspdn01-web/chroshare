// Variáveis Globais de Controle do Banco de Tempo
let saldoMinutos = 142;
let saldoSegundos = 58;
let saldoMilissegundos = 12;
let intervaloContador;

// SISTEMA AUTOMÁTICO DE PARTÍCULAS EM SEGUNDO PLANO
function gerarParticulas() {
    const container = document.getElementById('particles-container');
    if (!container) return;
    
    const quantidade = 30; // Total de partículas na tela simultaneamente
    for (let i = 0; i < quantidade; i++) {
        criarUmaParticula(container);
    }
}

function criarUmaParticula(container) {
    const particula = document.createElement('div');
    particula.classList.add('particle');
    
    // Propriedades aleatórias para as partículas digitais
    const tamanho = Math.random() * 4 + 2; // de 2px a 6px
    const posicaoX = Math.random() * 100; // posição horizontal aleatória (%)
    const duracao = Math.random() * 8 + 6; // velocidade de subida de 6s a 14s
    const delay = Math.random() * -12; // evita que todas subam juntas no início
    
    particula.style.width = `${tamanho}px`;
    particula.style.height = `${tamanho}px`;
    particula.style.left = `${posicaoX}%`;
    particula.style.animationDuration = `${duracao}s`;
    particula.style.animationDelay = `${delay}s`;
    
    container.appendChild(particula);
}

// Inicializa as partículas assim que a página termina de carregar
window.onload = () => {
    gerarParticulas();
};

// NAVEGAÇÃO DE PÁGINAS DO MENU PÚBLICO
function alternarPagina(pagina) {
    const home = document.getElementById('secao-home');
    const seguranca = document.getElementById('secao-seguranca');
    
    if (pagina === 'home') {
        home.style.display = 'flex';
        seguranca.style.display = 'none';
    } else if (pagina === 'seguranca') {
        home.style.display = 'none';
        seguranca.style.display = 'block';
    }
}

// SISTEMA DE MODAL DE LOGIN
function abrirLogin() {
    document.getElementById('modal-login').style.display = 'flex';
    document.getElementById('card-login-conteudo').style.display = 'block';
    document.getElementById('hacker-loader').style.display = 'none';
}

function fecharLogin() {
    document.getElementById('modal-login').style.display = 'none';
}

// LOGICA DE CARREGAMENTO HACKER AVANÇADO (SIMULAÇÃO)
function executarLoginComLoader() {
    const email = document.getElementById('login-email').value;
    if (email === "") {
        alert("Por favor, insira uma Identidade Digital.");
        return;
    }

    // Esconde o formulário de login e mostra a tela de carregamento tecnológica
    document.getElementById('card-login-conteudo').style.display = 'none';
    document.getElementById('hacker-loader').style.display = 'flex';
    
    const textoLoader = document.getElementById('loader-texto');
    
    // Etapa 1 do carregamento fictício
    setTimeout(() => {
        textoLoader.innerText = "Sincronizando frequências neurais beta... [48%]";
    }, 1000);

    // Etapa 2 do carregamento fictício
    setTimeout(() => {
        textoLoader.innerText = "Descriptografando canais quânticos ChronoSafe... [89%]";
    }, 2000);

    // Finalização e entrada no terminal
    setTimeout(() => {
        const parteNome = email.split('@')[0];
        const nomeFormatado = parteNome.charAt(0).toUpperCase() + parteNome.slice(1);
        document.getElementById('user-display').innerText = nomeFormatado;

        // Troca de layouts
        document.getElementById('secao-home').style.display = 'none';
        document.getElementById('secao-seguranca').style.display = 'none';
        document.getElementById('modal-login').style.display = 'none';
        document.getElementById('nav-publica').style.display = 'none';
        document.getElementById('btn-topo-login').style.display = 'none';
        document.getElementById('secao-dashboard').style.display = 'block';

        // Dispara o contador digital em tempo real
        iniciarContador();
    }, 3200);
}

// SAÍDA E DESCONEXÃO DO USUÁRIO
function fazerLogout() {
    clearInterval(intervaloContador);
    document.getElementById('secao-dashboard').style.display = 'none';
    document.getElementById('secao-home').style.display = 'flex';
    document.getElementById('nav-publica').style.display = 'block';
    document.getElementById('btn-topo-login').style.display = 'block';
}

function irParaHome() {
    fazerLogout();
    alternarPagina('home');
}

// ENGENHARIA DO CRONÔMETRO PROGRESSIVO
function iniciarContador() {
    intervaloContador = setInterval(() => {
        saldoMilissegundos++;
        if (saldoMilissegundos >= 100) {
            saldoSegundos++;
            saldoMilissegundos = 0;
        }
        if (saldoSegundos >= 60) {
            saldoMinutos++;
            saldoSegundos = 0;
        }

        let minStr = saldoMinutos.toString().padStart(3, '0');
        let segStr = saldoSegundos.toString().padStart(2, '0');
        let milStr = saldoMilissegundos.toString().padStart(2, '0');

        document.getElementById('contador-tempo').innerText = `${minStr}:${segStr}:${milStr}`;
    }, 10);
}

// MECÂNICA INTERATIVA DE COMPRA DE CONHECIMENTOS
function sacarSkill(nomeSkill, custo) {
    if (saldoMinutos >= custo) {
        saldoMinutos -= custo;
        alert(`Sucesso! Protocolo de transferência ativado. A habilidade [${nomeSkill}] foi injetada no seu córtex pelos próximos 60 minutos.`);
    } else {
        alert("Erro: Saldo de ChronoCréditos insuficiente. Deixe o sistema sincronizar mais tempo em segundo plano.");
    }
}

// Array de emojis simulando diferentes matrizes/avatares digitais holográficos
const matrizesAvatares = ["👤", "🤖", "⚡", "🔮", "🧬", "👁️", "🌌"];
let indiceAvatarAtual = 0;

// Função para rotacionar os avatares conceituais
function alterarAvatar() {
    indiceAvatarAtual = (indiceAvatarAtual + 1) % matrizesAvatares.length;
    document.getElementById('avatar-hologram').innerText = matrizesAvatares[indiceAvatarAtual];
}

// Salva as configurações de perfil e atualiza as saudações do painel na hora
function salvarPerfilNeural() {
    const novoNome = document.getElementById('profile-name').value;
    const frequenciaSelecionada = document.getElementById('profile-frequency').value;

    if (novoNome.trim() === "") {
        alert("Erro: O Nome do Operador não pode ficar vazio.");
        return;
    }

    // Atualiza dinamicamente o texto de boas-vindas do cabeçalho do painel
    document.getElementById('user-display').innerText = novoNome;

    // Exibe um feedback tecnológico de sucesso
    alert(`[Sincronização Concluída]\n\nNome atualizado para: ${novoNome}\nFrequência calibrada em: ${frequenciesParaLog(frequenciaSelecionada)}`);
}

// Apenas uma função auxiliar para encurtar o texto do alerta do sistema
function frequenciesParaLog(textoCompleto) {
    return textoCompleto.split(' - ')[0];
}

// MODIFICAÇÃO IMPORTANTE: Vamos ajustar a função antiga de login para ela também puxar o nome inicial do perfil
const funcaoLoginAntiga = executarLoginComLoader;
executarLoginComLoader = function() {
    const email = document.getElementById('login-email').value;
    if (email !== "") {
        const parteNome = email.split('@')[0];
        const nomeFormatado = parteNome.charAt(0).toUpperCase() + parteNome.slice(1);
        // Alimenta também o campo de texto do perfil dinamicamente ao entrar
        document.getElementById('profile-name').value = nomeFormatado;
    }
    funcaoLoginAntiga();
};
// Variáveis do Módulo de Mineração
let minerandoAtivo = false;
let streamWebcam = null;
let intervaloMineracaoVeloz = null;

async function alternarMineracaoWebcam() {
    const video = document.getElementById('webcam-stream');
    const placeholder = document.getElementById('webcam-text-placeholder');
    const scanner = document.getElementById('scanner-visual');
    const statusTxt = document.getElementById('mining-status');
    const taxaTxt = document.getElementById('mining-rate');
    const botao = document.getElementById('btn-toggle-miner');

    if (!minerandoAtivo) {
        try {
            // Solicita acesso real à webcam do usuário
            streamWebcam = await navigator.mediaDevices.getUserMedia({ video: { width: 320, height: 240 } });
            video.srcObject = streamWebcam;
            
            // Ajustes Visuais de Ativação
            video.style.display = 'block';
            placeholder.style.display = 'none';
            scanner.style.display = 'block';
            
            statusTxt.innerText = "MINERANDO ATENÇÃO";
            statusTxt.style.color = "#00ff66";
            taxaTxt.style.display = "block";
            botao.innerText = "Cortar Link Óptico";
            botao.style.background = "linear-gradient(135deg, #cc0000, #ff3333)";
            
            minerandoAtivo = true;

            // ACELERAÇÃO TEMPORAL: Multiplica a geração de minutos enquanto olha para a tela
            intervaloMineracaoVeloz = setInterval(() => {
                saldoMilissegundos += 5; // Adiciona carga extra rápida aos milissegundos
            }, 10);

        } catch (erro) {
            console.error("Erro ao acessar câmera:", erro);
            alert("Erro de Conexão: Não foi possível acessar sua webcam ou a permissão foi negada.");
        }
    } else {
        // Desligamento do Módulo
        if (streamWebcam) {
            streamWebcam.getTracks().forEach(track => track.stop()); // Desliga a luz da câmera fisicamente
        }
        
        clearInterval(intervaloMineracaoVeloz);

        video.style.display = 'none';
        placeholder.style.display = 'block';
        scanner.style.display = 'none';
        
        statusTxt.innerText = "Inativo";
        statusTxt.style.color = "var(--texto-mutado)";
        taxaTxt.style.display = "none";
        botao.innerText = "Ativar Link Óptico";
        botao.style.background = "linear-gradient(135deg, var(--cor-primaria), var(--cor-secundaria))";
        
        minerandoAtivo = false;
    }
}

// MODIFICAÇÃO DE SEGURANÇA: Se o usuário desconectar, desliga a webcam automaticamente
const funcaoLogoutOriginal = fazerLogout;
fazerLogout = function() {
    if (minerandoAtivo) {
        alternarMineracaoWebcam(); // Desliga a câmera antes de sair
    }
    funcaoLogoutOriginal();
};
// MODIFICAÇÃO NA NAVEGAÇÃO: Atualiza a alternância para incluir o Contrato
const funcaoAlternarOriginal = alternarPagina;
alternarPagina = function(pagina) {
    const home = document.getElementById('secao-home');
    const seguranca = document.getElementById('secao-seguranca');
    const contrato = document.getElementById('secao-contrato');
    
    // Reseta todas as exibições padrão de visualização pública
    home.style.display = 'none';
    seguranca.style.display = 'none';
    contrato.style.display = 'none';
    
    if (pagina === 'home') {
        home.style.display = 'flex';
    } else if (pagina === 'seguranca') {
        seguranca.style.display = 'block';
    } else if (pagina === 'contrato') {
        contrato.style.display = 'block';
    }
};

// EXECUÇÃO DO SISTEMA DE TRANSFERÊNCIA P2P
function executarTransferenciaTempo() {
    const carteiraAlvo = document.getElementById('transfer-target').value;
    const qtdMinutos = parseInt(document.getElementById('transfer-amount').value);
    const qrBox = document.getElementById('qrcode-box');
    const qrLog = document.getElementById('qr-log-text');

    if (!qtdMinutos || qtdMinutos <= 0) {
        alert("Erro: Defina uma quantidade válida de minutos para enviar.");
        return;
    }

    if (carteiraAlvo.trim() === "") {
        alert("Erro: A carteira de destino precisa ser preenchida.");
        return;
    }

    // Valida se o saldo do contador atual permite o envio
    if (saldoMinutos >= qtdMinutos) {
        saldoMinutos -= qtdMinutos; // Deduz na hora do contador principal
        
        // Exibe o painel de QR Code e inicia animação fictícia de sincronismo
        qrBox.style.display = 'block';
        qrLog.innerText = `Processando remessa de ${qtdMinutos} min...`;

        // Simula a rede concluindo o escaneamento do QR Code após 3 segundos
        setTimeout(() => {
            qrLog.innerHTML = `📡 <strong style="color: #00ff66;">Ledger Atualizado!</strong> Transferido para ${carteiraAlvo}`;
            alert(`[Transferência Concluída]\n\n${qtdMinutos} minutos foram enviados com sucesso para a carteira ${carteiraAlvo}.`);
        }, 3000);

    } else {
        alert("Erro: Saldo temporal insuficiente para realizar esta transferência.");
    }
}