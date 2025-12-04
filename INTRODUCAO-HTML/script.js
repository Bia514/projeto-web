// Funções de carrossel (startCarousel e stopCarousel) foram removidas.

// Função principal para abrir a aba específica
function openTab(evt, tabName) {
    let i, tabcontent, tablinks;

    if (evt && evt.preventDefault) {
        evt.preventDefault();
    }
    
    // 1. Oculta todos os conteúdos e remove a classe ativa dos botões
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
        tabcontent[i].classList.remove("active-content"); 
    }

    tablinks = document.getElementsByClassName("tab-link");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove("active");
    }

    // 2. Mostra o conteúdo da aba atual e ativa o botão
    const currentTab = document.getElementById(tabName);
    if (currentTab) {
        currentTab.style.display = "block";
        currentTab.classList.add("active-content"); 
    }
    
    if (evt && evt.currentTarget) { 
        evt.currentTarget.classList.add("active"); 
    }
    
    // --- Lógica para MUDAR A IMAGEM e o TEXTO do cabeçalho ---
    const headerSingleImage = document.getElementById('header-single-image'); 
    const heroTitle = document.querySelector('.hero-content h2');
    const heroSubtitle = document.querySelector('.hero-content p:nth-of-type(1)'); 
    
    // Mapeamento dos dados para cada aba
    const tabData = {
        'tab1': {
            image: 'images/transferir (74).jpeg', // Fundo de Início
            title: 'A arte gótica: cinema e literatura',
            subtitle: 'Sombras, melancolia e narrativas que atravessam séculos…',
        },
        'tab2': {
            // IMAGEM NOVA PARA LITERATURA - USE UMA IMAGEM FIXA AQUI
            image: 'images/transferir (74).jpeg', // **ATUALIZE ESTE NOME DE ARQUIVO**
            title: 'Literatura Gótica',
            subtitle: 'Clássicos de horror, emoção e decadência.',
        },
        'tab3': {
            // IMAGEM NOVA PARA CINEMA - USE UMA IMAGEM FIXA AQUI
            image: 'images/transferir (74).jpeg', // **ATUALIZE ESTE NOME DE ARQUIVO**
            title: 'Cinema Gótico',
            subtitle: 'Filmes expressionistas, Burton e Del Toro.',
        },
        'tab4': {
            // IMAGEM NOVA PARA ESTÉTICA - USE UMA IMAGEM FIXA AQUI
            image: 'images/transferir (74).jpeg', // **ATUALIZE ESTE NOME DE ARQUIVO**
            title: 'Estética e Temas Góticos',
            subtitle: 'A união entre o sombrio e o emocional na arte.',
        }
    };

    const currentTabData = tabData[tabName];
    if (currentTabData) {
        // Atualiza a imagem de fundo única e os textos
        headerSingleImage.src = currentTabData.image;
        heroTitle.textContent = currentTabData.title;
        heroSubtitle.textContent = currentTabData.subtitle;
    }
}

// Inicialização (Executado quando a página carrega)
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Garante que a primeira aba de conteúdo está visível
    const firstTabContent = document.getElementById("tab1");
    if (firstTabContent) {
        firstTabContent.style.display = "block";
        firstTabContent.classList.add("active-content");
    }

    // 2. Garante que o primeiro botão de aba está visualmente ativo
    const firstTabLink = document.querySelector('.tab-link');
    if (firstTabLink) {
        firstTabLink.classList.add('active');
    }
    
    // 3. Garante que o cabeçalho comece com a imagem da Aba 1
    const headerSingleImage = document.getElementById('header-single-image');
    if (headerSingleImage) {
        // Recarrega os dados da tab1 para garantir que a imagem e textos iniciais estejam corretos
        openTab(null, 'tab1');
    }
});