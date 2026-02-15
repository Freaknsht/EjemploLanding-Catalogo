document.addEventListener('DOMContentLoaded', () => {
    // --- Scroll Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Animate only once
            }
        });
    }, observerOptions);

    // Target elements to animate
    const animateSelectors = [
        '.animate-on-scroll',
        'section',
        '.product-card',
        'h1', 'h2', 'p',
        '.hero-content > *',
        '.group' // Many cards are .group
    ];

    const animatedElements = document.querySelectorAll(animateSelectors.join(', '));
    animatedElements.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });

    // --- Cart Logic Placeholder ---
    // Find buttons that look like "Add to Cart" or have cart icon
    const buttons = document.querySelectorAll('button');
    buttons.forEach(btn => {
        const icon = btn.querySelector('.material-icons, .material-icons-outlined');
        if (icon && (icon.textContent.includes('shopping_bag') || icon.textContent.includes('shopping_cart'))) {
            // It's a cart button
            // Avoid adding listener if it already has one (though this runs once)
            btn.addEventListener('click', (e) => {
                // Check if it is the nav cart button (view cart) vs add to cart
                if (btn.id === 'cartBtn') {
                    e.preventDefault();
                    alert('Tu carrito está vacío (Funcionalidad en construcción).');
                } else {
                    e.preventDefault();
                    alert('Producto añadido al carrito (Simulación).');
                }
            });
        }
    });

    // Contact Form
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Mensaje enviado. En breve te contactaremos.');
            form.reset();
        });
    });

    console.log('Alo Gafas scripts loaded v2.');
});
