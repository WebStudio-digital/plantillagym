document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');

    // Alternar apertura y cierre del menú
    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('open');
        navMenu.classList.toggle('active');
    });

    // Cerrar el menú automáticamente si se hace clic en un enlace
    const navLinks = document.querySelectorAll('.nav-links a, .btn-nav');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('open');
            navMenu.classList.remove('active');
        });
    });
});
