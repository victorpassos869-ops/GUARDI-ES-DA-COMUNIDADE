document.addEventListener('DOMContentLoaded', () => {
    const menuIcon = document.getElementById('menuIcon');
    const navList = document.getElementById('navList');
    const navLinks = navList.querySelectorAll('.nav-link, .btn-cta-mobile');

    if (menuIcon && navList) {
        // Função para alternar o estado do menu (Abrir/Fechar)
        const toggleMenu = () => {
            menuIcon.classList.toggle('change'); // Animação do ícone
            navList.classList.toggle('active'); // Mostra/Oculta o menu
        };

        // Evento de clique no ícone do menu
        menuIcon.addEventListener('click', toggleMenu);

        // Evento de clique nos links para fechar o menu
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                // Verifica se o menu está aberto antes de fechar (para evitar interferir no desktop)
                if (navList.classList.contains('active')) {
                    toggleMenu(); 
                }
            });
        });
    }
});