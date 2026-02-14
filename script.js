document.addEventListener('DOMContentLoaded', () => {
    // --- Data ---
    const products = [
        { id: 1, name: "Aviador Clásico", price: 45000, category: "sol", image: "images/hero_visual.svg", featured: true },
        { id: 2, name: "Wayfarer Moderno", price: 38000, category: "hombre", image: "images/hero_visual.svg", featured: true },
        { id: 3, name: "Cat Eye Elegante", price: 42000, category: "mujer", image: "images/hero_visual.svg", featured: true },
        { id: 4, name: "Redondo Vintage", price: 35000, category: "sol", image: "images/hero_visual.svg", featured: true },
        { id: 5, name: "Rectangular Titanio", price: 55000, category: "hombre", image: "images/hero_visual.svg" },
        { id: 6, name: "Oversized Acetato", price: 48000, category: "mujer", image: "images/hero_visual.svg", featured: true },
        { id: 7, name: "Deportivo Polarizado", price: 50000, category: "sol", image: "images/hero_visual.svg" },
        { id: 8, name: "Minimalista Rimless", price: 60000, category: "hombre", image: "images/hero_visual.svg", featured: true },
        { id: 9, name: "Clubmaster Retro", price: 41000, category: "hombre", image: "images/hero_visual.svg" },
        { id: 10, name: "Hexagonal Gold", price: 46000, category: "mujer", image: "images/hero_visual.svg" },
    ];

    let cart = JSON.parse(localStorage.getItem('aloGafasCart')) || [];

    // --- Global Elements ---
    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    const closeCart = document.getElementById('closeCart');
    const overlay = document.getElementById('overlay');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartCountBadge = document.getElementById('cartCount');
    const cartTotalElement = document.getElementById('cartTotal');
    const sendWhatsappBtn = document.getElementById('sendWhatsapp');

    // --- Page Specific Elements ---
    const productGrid = document.getElementById('productGrid');
    const featuredSlider = document.getElementById('featuredSlider');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // --- Functions ---

    function createProductCard(product) {
        return `
            <div class="product-image-container" style="background: var(--bg-tertiary); padding: 24px; display: flex; align-items: center; justify-content: center; height: 200px;">
                <img src="${product.image}" alt="${product.name}" style="max-width: 100%; max-height: 100%; object-fit: contain;">
            </div>
            <div class="product-info" style="padding: 20px;">
                <h3 style="font-size: 1.1rem; margin-bottom: 8px;">${product.name}</h3>
                <p class="product-price" style="color: var(--primary-500); font-weight: 700; font-size: 1.1rem; margin-bottom: 16px;">$${product.price.toLocaleString()}</p>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})" style="width: 100%; padding: 10px; background: var(--text-primary); color: white; border: none; border-radius: 8px; cursor: pointer; transition: background 0.2s;">
                    Agregar
                </button>
            </div>
        `;
    }

    // Render Full Catalog (Grid)
    function renderCatalog(filter = 'all') {
        if (!productGrid) return;

        productGrid.innerHTML = '';
        const filteredProducts = filter === 'all'
            ? products
            : products.filter(p => p.category === filter);

        filteredProducts.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = createProductCard(product);
            productGrid.appendChild(card);
        });
    }

    // Render Featured Slider
    function renderFeatured() {
        if (!featuredSlider) return;

        const featured = products.filter(p => p.featured);

        featured.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = createProductCard(product);
            featuredSlider.appendChild(card);
        });

        // Slider Controls
        const prevBtn = document.getElementById('sliderPrev');
        const nextBtn = document.getElementById('sliderNext');

        if (prevBtn && nextBtn) {
            nextBtn.addEventListener('click', () => {
                featuredSlider.scrollBy({ left: 320, behavior: 'smooth' });
            });
            prevBtn.addEventListener('click', () => {
                featuredSlider.scrollBy({ left: -320, behavior: 'smooth' });
            });
        }
    }

    // --- Cart Logic (Global) ---

    window.addToCart = (id) => {
        const product = products.find(p => p.id === id);
        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        updateCartUI();
        saveCart();
        openCart();
    };

    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        updateCartUI();
        saveCart();
    }

    function updateCartUI() {
        if (!cartItemsContainer) return;

        cartItemsContainer.innerHTML = '';
        let total = 0;
        let count = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="text-align: center; color: var(--text-secondary); margin-top: 20px;">Tu carrito está vacío.</p>';
        } else {
            cart.forEach(item => {
                total += item.price * item.quantity;
                count += item.quantity;

                const itemEl = document.createElement('div');
                itemEl.className = 'cart-item';
                itemEl.innerHTML = `
                    <div style="width: 60px; height: 60px; background: var(--bg-tertiary); border-radius: 8px; display: flex; align-items: center; justify-content: center;">
                        <img src="${item.image}" alt="${item.name}" style="width: 40px; height: 40px; object-fit: contain;">
                    </div>
                    <div style="flex: 1;">
                        <h4 style="font-size: 0.9rem;">${item.name}</h4>
                        <p style="font-size: 0.8rem; color: var(--text-secondary);">$${item.price.toLocaleString()} x ${item.quantity}</p>
                    </div>
                    <button class="btn-outline" style="border:none; padding: 4px; color: var(--text-tertiary);" onclick="removeFromCart(${item.id})">✕</button>
                `;
                cartItemsContainer.appendChild(itemEl);
            });
        }

        if (cartCountBadge) cartCountBadge.textContent = count;
        if (cartTotalElement) cartTotalElement.textContent = `$${total.toLocaleString()}`;

        window.removeFromCart = removeFromCart;
    }

    function saveCart() {
        localStorage.setItem('aloGafasCart', JSON.stringify(cart));
    }

    function openCart() {
        cartModal.classList.add('open');
        overlay.classList.add('open');
    }

    function closeCartModal() {
        cartModal.classList.remove('open');
        overlay.classList.remove('open');
    }

    function sendToWhatsapp() {
        if (cart.length === 0) return alert('El carrito está vacío');

        const phoneNumber = "5491112345678";
        let message = "Hola! Quiero consultar por los siguientes lentes:%0A%0A";

        cart.forEach(item => {
            message += `- ${item.name} (x${item.quantity}): $${(item.price * item.quantity).toLocaleString()}%0A`;
        });

        const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        message += `%0ATotal Estimado: $${total.toLocaleString()}`;

        window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
    }

    // --- Event Listeners ---

    // Filters (Only if on catalog page)
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.getAttribute('data-filter');
                renderCatalog(filter);
            });
        });
    }

    // Cart Events
    if (cartBtn) cartBtn.addEventListener('click', openCart);
    if (closeCart) closeCart.addEventListener('click', closeCartModal);
    if (overlay) overlay.addEventListener('click', closeCartModal);
    if (sendWhatsappBtn) sendWhatsappBtn.addEventListener('click', sendToWhatsapp);

    // Initial Render
    renderCatalog();
    renderFeatured();
    updateCartUI();
});
