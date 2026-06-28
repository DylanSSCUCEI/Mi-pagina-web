// Asegura que el árbol DOM esté completamente disponible antes de ejecutar
document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. INTERACTIVIDAD: CONMUTADOR DE MODO OSCURO Y CLARO
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');

        if (currentTheme === 'light') {
            htmlElement.setAttribute('data-theme', 'dark');
            themeToggleBtn.textContent = 'Modo Claro';
        } else {
            htmlElement.setAttribute('data-theme', 'light');
            themeToggleBtn.textContent = 'Modo Oscuro';
        }
    });

    /* ==========================================================================
       2. INTERACTIVIDAD: ACORDEÓN DINÁMICO (MOSTRAR / OCULTAR)
       ========================================================================== */
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', function () {
            const content = this.nextElementSibling;

            if (content.style.maxHeight && content.style.maxHeight !== '0px') {
                content.style.maxHeight = '0px';
                content.style.paddingTop = '0px';
                content.style.paddingBottom = '0px';
            } else {
                // Colapsar paneles hermanos para mantener orden visual
                document.querySelectorAll('.accordion-content').forEach(item => {
                    item.style.maxHeight = '0px';
                    item.style.paddingTop = '0px';
                    item.style.paddingBottom = '0px';
                });

                // Desplegar el panel actual calculando su altura dinámica
                content.style.maxHeight = content.scrollHeight + 30 + 'px';
                content.style.paddingTop = '15px';
                content.style.paddingBottom = '15px';
            }
        });
    });

    /* ==========================================================================
       3. INTERACTIVIDAD NUEVA: FUNCIÓN LANZADORA DE CONFETI
       ========================================================================== */
    const confettiBtn = document.getElementById('btn-confetti');

    confettiBtn.addEventListener('click', () => {
        // Llamada al método global expuesto por la librería cargada en el HTML
        confetti({
            particleCount: 150,   // Cantidad de papelitos en la explosión
            spread: 80,           // Ángulo de apertura de la explosión en grados
            origin: { y: 0.8 },   // Origen vertical en la pantalla (0 es arriba, 1 es abajo)
            colors: ['#27ae60', '#2ecc71', '#e67e22', '#f1c40f', '#3498db', '#e74c3c'] // Colores personalizados
        });
    });

});