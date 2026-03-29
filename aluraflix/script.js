// Verifica o tema salvo no localStorage
if (localStorage.getItem('theme') === 'light-mode') {
    document.body.classList.add('light-mode');
}

// Adiciona evento de clique ao botão de alternância
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    // Salva o tema no localStorage
    if (document.body.classList.contains('light-mode')) {
        localStorage.setItem('theme', 'light-mode');
    } else {
        localStorage.removeItem('theme');
    }
});

// Adiciona evento de clique aos perfis para armazenar o ativo
document.querySelectorAll('.profile a').forEach(link => {
    link.addEventListener('click', () => {
        const img = link.querySelector('img');
        const p = link.querySelector('p');
        localStorage.setItem('perfilAtivoNome', p.textContent);
        localStorage.setItem('perfilAtivoImagem', img.src);
    });
});