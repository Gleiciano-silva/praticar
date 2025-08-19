const modal = document.getElementById('contactModal');
const openBtn = document.querySelector('.hero-button');
const closeBtn = document.getElementById('closeModal');
const form = document.getElementById('contactForm');

// Abrir modal ao clicar no botão
openBtn.addEventListener('click', () => {
    modal.style.display = 'block';
});

// Fechar modal ao clicar no X
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Fechar modal ao clicar fora do conteúdo
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Submissão do formulário (aqui você pode integrar email, API, etc)
form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Mensagem enviada! Entraremos em contato em breve.');
    form.reset();
    modal.style.display = 'none';
});