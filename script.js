// --- DADOS DAS CARTAS (JSON) ---
const dadosCartas = {
    obelisco: {
        nome: "Obelisco, o Atormentador",
        texto: "Requer 3 Tributos para ser Invocado por Invocação-Normal (não pode ser Baixado Normalmente). A Invocação-Normal deste card não pode ser negada. Quando Invocado por Invocação-Normal, cards e efeitos não podem ser ativados. Nenhum duelista pode escolher este card como alvo de efeitos de card. Uma vez por turno, durante a Fase Final, se este card foi Invocado por Invocação-Especial: envie-o para o Cemitério. Você pode oferecer 2 monstros como Tributo; destrua todos os monstros que seu oponente controla. Este card não pode declarar um ataque no turno em que este efeito for ativado."
    },
    slifer: {
        nome: "Slifer, o Dragão Celeste",
        texto: "Requer 3 Tributos para ser Invocado por Invocação-Normal (não pode ser Baixado Normalmente). A Invocação-Normal deste card não pode ser negada. Quando Invocado por Invocação-Normal, cards e efeitos não podem ser ativados. Uma vez por turno, durante a Fase Final, se este card foi Invocado por Invocação-Especial: envie-o para o Cemitério. Ganha 1000 de ATK/DEF para cada card na sua mão. Se um ou mais monstros forem Invocados por Invocação-Normal ou Especial no campo do seu oponente em Posição de Ataque: esses monstros perdem 2000 de ATK e, depois, se algum deles tiver o ATK reduzido a 0 como resultado, destrua-o."
    },
    ra: {
        nome: "O Dragão Alado de Rá",
        texto: "Não pode ser Invocado por Invocação-Especial. Requer 3 Tributos para ser Invocado por Invocação-Normal (não pode ser Baixado Normalmente). A Invocação-Normal deste card não pode ser negada. Quando Invocado por Invocação-Normal, outros cards e efeitos não podem ser ativados. Quando este card for Invocado por Invocação-Normal: você pode pagar PV até restarem apenas 100; este card ganha ATK/DEF igual aos PV pagos. Você pode pagar 1000 PV e, depois, escolha 1 monstro no campo; destrua o alvo."
    }
};

// --- NAVEGAÇÃO ENTRE ABAS (História, Regras, etc) ---
function navegar(telaDestino) {
    // 1. Esconde todas as seções
    const secoes = document.querySelectorAll('.view-section');
    secoes.forEach(secao => {
        secao.classList.add('hidden');
    });

    // 2. Remove o destaque dos links do menu
    const links = document.querySelectorAll('nav a');
    links.forEach(link => {
        link.classList.remove('active');
    });

    // 3. Mostra a seção desejada e ativa o link
    const secaoAtiva = document.getElementById('view-' + telaDestino);
    const linkAtivo = document.getElementById('link-' + telaDestino);
    
    if (secaoAtiva) secaoAtiva.classList.remove('hidden');
    if (linkAtivo) linkAtivo.classList.add('active');

    // Se sair da tela principal, fecha o painel de detalhes das cartas
    if (telaDestino !== 'deuses') {
        fecharPainelDetalhes();
    }
}

// --- LÓGICA DAS CARTAS DE DEUSES (Tela Inicial) ---
function carregarCarta(idCarta) {
    const carta = dadosCartas[idCarta];
    
    // Preenche os dados
    document.getElementById('nome-carta').innerText = carta.nome;
    document.getElementById('desc-texto').innerText = carta.texto;

    // Mostra o painel
    const painel = document.getElementById('details-panel');
    painel.classList.remove('hidden');
    
    // Feedback visual (borda dourada na carta selecionada)
    document.querySelectorAll('.card-wrapper').forEach(div => div.classList.remove('selected'));
    document.getElementById('card-' + idCarta).classList.add('selected');

    painel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function fecharPainelDetalhes() {
    document.getElementById('details-panel').classList.add('hidden');
    document.querySelectorAll('.card-wrapper').forEach(div => div.classList.remove('selected'));
}

// --- LÓGICA DO LIVRO DE REGRAS (Modal / Zoom) ---

let paginaAtual = 1;
const totalPaginas = 15; // Total de imagens que você tem (regra1.jpg a regra15.jpg)

// Abre o modal
function abrirModal(index) {
    console.log("Tentando abrir modal na página: " + index); // Para debug
    const modal = document.getElementById('image-modal');
    
    paginaAtual = index;
    atualizarImagemModal();
    
    modal.classList.remove('hidden');
    
    // Ativa controle por teclado
    document.addEventListener('keydown', controlarTeclado);
}

// Fecha o modal
function fecharModal(event) {
    // Se o evento vier de um clique, verificamos ONDE foi o clique
    if (event) {
        const modal = document.getElementById('image-modal');
        // Se o alvo do clique NÃO for o fundo escuro (modal) E NEM o botão X, não fecha
        if (event.target !== modal && !event.target.classList.contains('close-btn')) {
            return; 
        }
    }

    document.getElementById('image-modal').classList.add('hidden');
    document.removeEventListener('keydown', controlarTeclado);
}

// Função para impedir que cliques na imagem fechem o modal
function pararPropagacao(event) {
    event.stopPropagation();
}

// Navegar Próxima/Anterior
function mudarPagina(direcao) {
    paginaAtual += direcao;

    // Loop infinito (se passar da 15 volta pra 1)
    if (paginaAtual > totalPaginas) {
        paginaAtual = 1;
    } else if (paginaAtual < 1) {
        paginaAtual = totalPaginas;
    }

    atualizarImagemModal();
}

// Atualiza a imagem dentro do modal
function atualizarImagemModal() {
    const img = document.getElementById('img-ampliada');
    const caption = document.getElementById('caption');
    
    // Garante que o caminho da imagem está correto
    img.src = `regra${paginaAtual}.jpg`;
    img.alt = `Página de Regra ${paginaAtual}`;
    
    caption.innerText = `Página ${paginaAtual} de ${totalPaginas}`;
}

// Controle via Teclado (Setas)
function controlarTeclado(e) {
    if (e.key === "ArrowRight") mudarPagina(1);
    if (e.key === "ArrowLeft") mudarPagina(-1);
    if (e.key === "Escape") fecharModal({target: document.getElementById('image-modal')});
}