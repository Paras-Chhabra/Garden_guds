document.addEventListener('DOMContentLoaded', () => {

    // ----------------------------------------------------
    // Shopping Cart Logic
    // ----------------------------------------------------

    let cart = [];

    // Elements
    const cartBtn = document.getElementById('cart-btn');
    const closeCartBtn = document.getElementById('close-cart');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalEl = document.getElementById('cart-total');
    const cartCountEl = document.getElementById('cart-count');

    // Toggle Sidebar Function
    const toggleCart = () => {
        cartSidebar.classList.toggle('open');
        cartOverlay.classList.toggle('show');
    };

    if (cartBtn) cartBtn.addEventListener('click', (e) => { e.preventDefault(); toggleCart(); });
    if (closeCartBtn) closeCartBtn.addEventListener('click', toggleCart);
    if (cartOverlay) cartOverlay.addEventListener('click', toggleCart);

    // Add to Cart
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const btn = e.target;
            const id = btn.getAttribute('data-id');
            const name = btn.getAttribute('data-name');
            const price = parseFloat(btn.getAttribute('data-price'));
            const image = btn.getAttribute('data-image');

            const existingItem = cart.find(item => item.id === id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ id, name, price, image, quantity: 1 });
            }

            updateCartUI();
            toggleCart(); // Automatically open cart upon adding
        });
    });

    // Remove from Cart
    window.removeFromCart = (id) => {
        cart = cart.filter(item => item.id !== String(id));
        updateCartUI();
    };

    // Update UI
    function updateCartUI() {
        cartItemsContainer.innerHTML = '';

        let total = 0;
        let count = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="color: var(--text-light);">Your cart is feeling a bit empty. Add some beautiful plants!</p>';
        } else {
            cart.forEach(item => {
                total += item.price * item.quantity;
                count += item.quantity;

                const el = document.createElement('div');
                el.className = 'cart-item';
                el.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>₹${item.price.toFixed(2)} x ${item.quantity}</p>
                        <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">Remove</button>
                    </div>
                `;
                cartItemsContainer.appendChild(el);
            });
        }

        if (cartTotalEl) cartTotalEl.innerText = `₹${total.toFixed(2)}`;
        if (cartCountEl) cartCountEl.innerText = count;
    }

    // Initialization
    updateCartUI();

});
