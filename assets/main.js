// --- JAVASCRIPT ---

// 1. Lógica para o Menu Mobile (hambúrguer)
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileMenu && navLinks) {
    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// 2. Lógica para enviar o formulário para o WhatsApp
const formOrcamento = document.getElementById('form-orcamento');

if (formOrcamento) {
    formOrcamento.addEventListener('submit', function (event) {
        event.preventDefault();

        const numeroWhatsapp = '5547999173270';

        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagemProjeto = document.getElementById('mensagem').value.trim();

        // Validações básicas
        if (nome.length < 2) {
            alert("Por favor, insira seu nome completo.");
            return;
        }

        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email)) {
            alert("Por favor, insira um e-mail válido.");
            return;
        }

        if (mensagemProjeto.length < 5) {
            alert("Por favor, descreva melhor o seu projeto.");
            return;
        }

        const mensagemFormatada = `
Olá! Gostaria de solicitar um orçamento da Day Print.

Nome: ${nome}
E-mail: ${email}

Detalhes do Projeto:
${mensagemProjeto}
        `;

        const mensagemCodificada = encodeURIComponent(mensagemFormatada.trim());
        const urlWhatsapp = `https://wa.me/${numeroWhatsapp}?text=${mensagemCodificada}`;

        window.open(urlWhatsapp, '_blank');
    });
}

