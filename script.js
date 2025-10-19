document.addEventListener('DOMContentLoaded', function() {

    // ===============================================
    // TU CÓDIGO EXISTENTE (NO TOCAR)
    // ===============================================
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');
    const closeNav = () => {
        nav.classList.remove('nav-active');
        burger.classList.remove('toggle');
        navLinks.forEach(link => {
            link.style.animation = '';
        });
    }

    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.5}s`;
            }
        });
        burger.classList.toggle('toggle');
    });

    nav.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            closeNav();
        }
    });

    const sr = ScrollReveal({
        origin: 'top',
        distance: '80px',
        duration: 2000,
        reset: true
    });

    sr.reveal('#hero .hero-text h1', {});
    sr.reveal('#hero .hero-text p', { delay: 200 });
    sr.reveal('#hero .cta-button', { delay: 400 });
    sr.reveal('.container h2', {});
    sr.reveal('#about .profile-pic', { origin: 'left' });
    sr.reveal('#about p', { origin: 'right' });
    sr.reveal('.service-card', { interval: 200 });
    sr.reveal('.portfolio-item', { interval: 200 });
    sr.reveal('.blog-post', { interval: 200 });
    sr.reveal('.contact-form', {});
    sr.reveal('.social-links', { delay: 200 });

    // ===============================================
    // AQUÍ PEGAS EL NUEVO CÓDIGO PARA LA VENTANA MODAL
    // ===============================================
    
    // Seleccionamos los elementos de la modal
    const modal = document.getElementById('portfolio-modal');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalTools = document.getElementById('modal-tools');
    const closeButton = document.querySelector('.close-button');

    // Seleccionamos todos los items del portafolio
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    // Añadimos un evento de clic a cada item
    portfolioItems.forEach(item => {
        item.addEventListener('click', () => {
            // Obtenemos la información de los atributos data-*
            const imgSrc = item.getAttribute('data-image-src');
            const title = item.getAttribute('data-title');
            const description = item.getAttribute('data-description');
            const tools = item.getAttribute('data-tools');

            // Llenamos la modal con la información
            modalImg.src = imgSrc;
            modalTitle.textContent = title;
            modalDescription.textContent = description;
            modalTools.textContent = tools;

            // Mostramos la modal
            modal.style.display = 'block';
        });
    });

    // Función para cerrar la modal
    const closeModal = () => {
        modal.style.display = 'none';
    }

    // Cerramos la modal al hacer clic en la 'X'
    closeButton.addEventListener('click', closeModal);

    // Cerramos la modal si el usuario hace clic fuera del contenido
    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            closeModal();
        }
    });

    // Cerramos la modal si el usuario presiona la tecla 'Escape'
    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeModal();
        }
    });


}); // <-- ESTA ES LA ÚLTIMA LÍNEA DE TU ARCHIVO, NO LA BORRES