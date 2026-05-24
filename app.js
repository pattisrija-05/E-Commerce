// State Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let isDarkMode = localStorage.getItem('theme') === 'dark';

const fallbackImages = {
    Wearables: 'images/wearables_1779618683010.png',
    Appliances: 'images/computers_1779618715047.png',
    Gaming: 'images/gaming_1779618699333.png',
    Computers: 'images/computers_1779618715047.png',
    Footwear: 'images/footwear_1779618729373.png',
    "Men's Clothing": 'images/mens_clothing_1779618746568.png',
    "Women's Clothing": 'images/womens_clothing_1779618762750.png'
};

// Formatter for Indian Rupees
const formatRupees = (amount) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
};

// Generate Stars
function getStars(rating) {
    const full = Math.floor(rating);
    const empty = 5 - full;
    return '★'.repeat(full) + '☆'.repeat(empty);
}

function formatReviewCount(reviews) {
    if (reviews >= 1000) {
        return `${(reviews / 1000).toFixed(1).replace(/\.0$/, '')}k ratings`;
    }
    return `${reviews} ratings`;
}

function getSizeOptions(category) {
    if (category === 'Footwear') {
        return ['US 6', 'US 7', 'US 8', 'US 9', 'US 10', 'US 11'];
    }
    if (category === "Men's Clothing") {
        return ['S', 'M', 'L', 'XL', 'XXL'];
    }
    return [];
}

function normalizeCartData() {
    cart = cart.map(item => {
        const size = item.size || 'Standard';
        const key = item.key || `${item.id}::${size}`;
        return { ...item, size, key };
    });
}

// Initialize Theme
function initTheme() {
    if (isDarkMode) {
        document.documentElement.setAttribute('data-theme', 'dark');
        updateThemeIcon(true);
    } else {
        document.documentElement.removeAttribute('data-theme');
        updateThemeIcon(false);
    }
}

function toggleTheme() {
    isDarkMode = !isDarkMode;
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    initTheme();
}

function updateThemeIcon(isDark) {
    const icon = document.getElementById('theme-icon');
    if (icon) {
        icon.textContent = isDark ? '☀️' : '🌙';
    }
}

function getUserName() {
    return localStorage.getItem('nexgenUserName') || '';
}

function renderUserStatus() {
    const name = getUserName();
    const authLink = document.getElementById('auth-link');
    const heroWelcome = document.getElementById('hero-welcome');

    if (authLink) {
        if (name) {
            authLink.textContent = 'Sign Out';
            authLink.href = '#';
            authLink.classList.remove('active');
        } else {
            authLink.textContent = 'Sign In';
            authLink.href = 'login.html';
        }
    }

    if (heroWelcome) {
        heroWelcome.textContent = name ? `Welcome back, ${name}! Shop your favorites and top deals.` : 'Elevate your lifestyle with our exclusive, hand-picked collection of premium items.';
    }
}

function isLoggedIn() {
    return Boolean(getUserName());
}

function signOut() {
    localStorage.removeItem('nexgenUserName');
    localStorage.removeItem('nexgenUserEmail');
    localStorage.removeItem('cart');
    localStorage.removeItem('wishlist');
    cart = [];
    wishlist = [];
    updateCartCount();
    updateWishlistCount();
    renderCart();
    renderWishlist();
    renderUserStatus();
    alert('You have been signed out successfully.');
    window.location.href = 'index.html';
}

function handleAuthLinkClick(event) {
    if (isLoggedIn()) {
        event.preventDefault();
        signOut();
    }
}

function handleLogin(event) {
    event.preventDefault();
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');

    if (!nameInput || !emailInput) return;
    if (!nameInput.value.trim() || !emailInput.value.trim()) {
        alert('Please enter your name and email.');
        return;
    }

    localStorage.setItem('nexgenUserName', nameInput.value.trim());
    localStorage.setItem('nexgenUserEmail', emailInput.value.trim());
    alert(`Login successful! Welcome, ${nameInput.value.trim()}.`);
    window.location.href = 'index.html';
}

// Cart Logic
function updateCartCount() {
    const countElement = document.getElementById('cart-count');
    if (countElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        countElement.textContent = totalItems;
    }
}

window.addToCart = function(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const size = document.getElementById(`size-select-${id}`)?.value || 'Standard';
    const key = `${id}::${size}`;
    const existingItem = cart.find(item => item.key === key);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ key, id, name: product.name, price: product.price, quantity: 1, image: product.image, size, category: product.category });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    alert(`${product.name} (${size}) added to cart!`);
}

window.removeFromCart = function(key) {
    cart = cart.filter(item => item.key !== key);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    
    if (!cartItemsContainer) return; 

    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="text-center mt-2 text-muted" style="font-size: 1.25rem;">Your cart is empty.</p>';
        cartTotalElement.textContent = formatRupees(0);
        return;
    }

    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <div class="cart-item-info">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div>
                    <h4 style="font-size: 1.25rem; font-weight: 700;">${item.name}</h4>
                    <p class="text-muted" style="font-size: 1.1rem;">${formatRupees(item.price)} x ${item.quantity}</p>
                    ${item.size ? `<p class="text-muted" style="font-size: 1rem;">Size: ${item.size}</p>` : ''}
                </div>
            </div>
            <div>
                <button class="btn" style="background: rgba(239, 68, 68, 0.1); color: var(--danger); border: 1px solid rgba(239, 68, 68, 0.3);" onclick="removeFromCart('${item.key}')">Remove Item</button>
            </div>
        `;
        cartItemsContainer.appendChild(itemElement);
    });

    cartTotalElement.textContent = formatRupees(total);
}

// Wishlist Logic
function updateWishlistCount() {
    const countElement = document.getElementById('wishlist-count');
    if (countElement) {
        countElement.textContent = wishlist.length;
    }
}

function clearWishlist() {
    wishlist = [];
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
    renderWishlist();
}

window.toggleWishlist = function(id, btnElement) {
    const existingIndex = wishlist.findIndex(item => item === id);
    if (existingIndex >= 0) {
        wishlist.splice(existingIndex, 1);
        if (btnElement) {
            btnElement.classList.remove('active');
            btnElement.innerHTML = '♡';
        }
    } else {
        wishlist.push(id);
        if (btnElement) {
            btnElement.classList.add('active');
            btnElement.innerHTML = '♥';
        }
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
    
    if (document.getElementById('wishlist-items')) {
        renderWishlist();
    }
}

function renderWishlist() {
    const wishlistContainer = document.getElementById('wishlist-items');
    if (!wishlistContainer) return;

    wishlistContainer.innerHTML = '';

    if (wishlist.length === 0) {
        wishlistContainer.innerHTML = '<p class="text-center mt-2 text-muted" style="font-size: 1.25rem;">Your wishlist is empty.</p>';
        return;
    }

    const wishlistProducts = products.filter(p => wishlist.includes(p.id));

    wishlistProducts.forEach(item => {
        wishlistContainer.appendChild(createProductCard(item));
    });
}

// Dynamic Product Rendering
function createProductCard(item) {
    const isWished = wishlist.includes(item.id);
    const imageSrc = item.image || fallbackImages[item.category] || 'images/wearables_1779618683010.png';
    const fallbackSrc = fallbackImages[item.category] || 'images/wearables_1779618683010.png';
    const sizeOptions = getSizeOptions(item.category);
    const sizeSelectHtml = sizeOptions.length ? `
        <div class="product-size">
            <label for="size-select-${item.id}">Size</label>
            <select id="size-select-${item.id}" class="size-select">
                ${sizeOptions.map(size => `<option value="${size}">${size}</option>`).join('')}
            </select>
        </div>` : '';
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-img-wrapper">
            <button class="wishlist-btn ${isWished ? 'active' : ''}" onclick="toggleWishlist('${item.id}', this)">${isWished ? '♥' : '♡'}</button>
            <img src="${imageSrc}" alt="${item.name}" class="product-img" onerror="this.onerror=null; this.src='${fallbackSrc}';">
        </div>
        <div class="product-info">
            <div class="product-category">${item.category}</div>
            <h3 class="product-title">${item.name}</h3>
            <div class="product-reviews">
                <span class="rating-score">${item.rating.toFixed(1)}</span>
                <span class="star">${getStars(item.rating)}</span>
                <span class="review-count">${formatReviewCount(item.reviews)}</span>
            </div>
            <div class="product-price">${formatRupees(item.price)}</div>
            ${sizeSelectHtml}
            <button class="btn btn-primary" style="width: 100%" onclick="addToCart('${item.id}')">Add to Cart</button>
        </div>
    `;
    return card;
}

window.renderProducts = function(containerId, filterCategory = 'All', maxItems = null) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';
    
    // Check if products array exists (from data.js)
    if (typeof products === 'undefined') return;

    let filtered = filterCategory === 'All' 
        ? products 
        : products.filter(p => p.category === filterCategory);

    if (maxItems) {
        // If maxItems is set (like on HomePage), pick a few from different categories
        filtered = filtered.slice(0, maxItems);
    }

    filtered.forEach(item => {
        container.appendChild(createProductCard(item));
    });

    // Re-trigger fade animation
    container.style.animation = 'none';
    container.offsetHeight; /* trigger reflow */
    container.style.animation = null; 
}

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    normalizeCartData();
    updateCartCount();
    updateWishlistCount();
    renderUserStatus();
    
    renderCart();
    renderWishlist();
    
    // Check if we are on a page that needs products rendered
    if (document.getElementById('home-product-grid')) {
        renderProducts('home-product-grid', 'All', 8); // Render 8 random items on home
    }
    
    if (document.getElementById('all-product-grid')) {
        renderProducts('all-product-grid', 'All');
        
        // Setup category filters
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Update active state
                filterBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                
                // Render filtered products
                const category = e.target.getAttribute('data-category');
                renderProducts('all-product-grid', category);
            });
        });
    }

    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    const authLink = document.getElementById('auth-link');
    if (authLink) {
        authLink.addEventListener('click', handleAuthLinkClick);
    }

    if (document.getElementById('checkout-items')) {
        renderCheckout();
        const checkoutForm = document.getElementById('checkout-form');
        if (checkoutForm) {
            checkoutForm.addEventListener('submit', handleCheckoutFormSubmit);
        }
        const orderBtn = document.getElementById('place-order-btn');
        if (orderBtn) {
            orderBtn.addEventListener('click', placeOrder);
        }
    }

    const clearWishlistBtn = document.getElementById('clear-wishlist-btn');
    if (clearWishlistBtn) {
        clearWishlistBtn.addEventListener('click', () => {
            clearWishlist();
            alert('Wishlist has been cleared.');
        });
    }
});

let checkoutValidated = false;

function getCheckoutAmounts() {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal > 0 ? 199 : 0;
    const tax = Math.round(subtotal * 0.05);
    return {
        subtotal,
        shipping,
        tax,
        total: subtotal + shipping + tax
    };
}

function formatDeliveryDate(days = 5) {
    const now = new Date();
    now.setDate(now.getDate() + days);
    return now.toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'short'
    });
}

function renderCheckout() {
    const checkoutContainer = document.getElementById('checkout-items');
    const checkoutTotalElement = document.getElementById('checkout-total');
    const checkoutCountElement = document.getElementById('checkout-item-count');
    const checkoutSubtotalElement = document.getElementById('checkout-subtotal');
    const checkoutShippingElement = document.getElementById('checkout-shipping-fee');
    const checkoutTaxElement = document.getElementById('checkout-tax');
    const placeOrderBtn = document.getElementById('place-order-btn');

    if (!checkoutContainer || !checkoutTotalElement || !checkoutCountElement) return;

    checkoutContainer.innerHTML = '';
    if (cart.length === 0) {
        checkoutContainer.innerHTML = '<p class="text-center mt-2 text-muted" style="font-size: 1.25rem;">Your cart is empty. Add items from the catalog to continue.</p>';
        checkoutTotalElement.textContent = formatRupees(0);
        checkoutSubtotalElement && (checkoutSubtotalElement.textContent = formatRupees(0));
        checkoutShippingElement && (checkoutShippingElement.textContent = formatRupees(0));
        checkoutTaxElement && (checkoutTaxElement.textContent = formatRupees(0));
        checkoutCountElement.textContent = '0';
        if (placeOrderBtn) placeOrderBtn.disabled = true;
        return;
    }

    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
        const row = document.createElement('div');
        row.className = 'checkout-item';
        row.innerHTML = `
            <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null; this.src='${fallbackImages[item.category] || fallbackImages.Wearables}';">
            <div>
                <h4>${item.name}</h4>
                <p class="text-muted">${formatRupees(item.price)} x ${item.quantity}</p>
            </div>
            <div class="text-right"><strong>${formatRupees(item.price * item.quantity)}</strong></div>
        `;
        checkoutContainer.appendChild(row);
    });

    const amounts = getCheckoutAmounts();
    checkoutTotalElement.textContent = formatRupees(amounts.total);
    checkoutSubtotalElement && (checkoutSubtotalElement.textContent = formatRupees(amounts.subtotal));
    checkoutShippingElement && (checkoutShippingElement.textContent = formatRupees(amounts.shipping));
    checkoutTaxElement && (checkoutTaxElement.textContent = formatRupees(amounts.tax));
    checkoutCountElement.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (placeOrderBtn) placeOrderBtn.disabled = true;
}

function handleCheckoutFormSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('checkout-name');
    const email = document.getElementById('checkout-email');
    const address = document.getElementById('checkout-address');
    const city = document.getElementById('checkout-city');
    const postal = document.getElementById('checkout-postal');
    const phone = document.getElementById('checkout-phone');
    const resultElement = document.getElementById('checkout-result');
    const deliveryDateElement = document.getElementById('checkout-delivery-date');
    const placeOrderBtn = document.getElementById('place-order-btn');

    if (!isLoggedIn()) {
        alert('Please sign in before placing an order.');
        window.location.href = 'login.html';
        return;
    }

    if (!name.value || !email.value || !address.value || !city.value || !postal.value || !phone.value) {
        alert('Please fill in all required checkout fields.');
        return;
    }

    const fieldValues = {
        name: name.value || '',
        email: email.value || '',
        address: address.value || '',
        city: city.value || '',
        postal: postal.value || '',
        phone: phone.value || ''
    };

    const validationError = validateCheckoutForm(fieldValues);
    if (validationError) {
        if (resultElement) {
            resultElement.innerHTML = `<p class="text-danger"><strong>Validation error:</strong> ${validationError}</p>`;
        } else {
            alert(validationError);
        }
        if (placeOrderBtn) placeOrderBtn.disabled = true;
        return;
    }

    const amounts = getCheckoutAmounts();
    if (amounts.subtotal === 0) {
        alert('Your cart is empty. Add items before checking out.');
        return;
    }

    const deliveryDate = formatDeliveryDate(5);
    deliveryDateElement && (deliveryDateElement.textContent = deliveryDate);
    resultElement.innerHTML = `
        <p><strong>Order calculated successfully!</strong></p>
        <p>Subtotal: ${formatRupees(amounts.subtotal)}</p>
        <p>Shipping: ${formatRupees(amounts.shipping)}</p>
        <p>Tax: ${formatRupees(amounts.tax)}</p>
        <p><strong>Total: ${formatRupees(amounts.total)}</strong></p>
        <p>Estimated delivery by <strong>${deliveryDate}</strong></p>
    `;
    if (placeOrderBtn) placeOrderBtn.disabled = false;
    checkoutValidated = true;
}

function validateCheckoutForm(values) {
    const namePattern = /^[A-Za-z\s]+$/;
    const cityPattern = /^[A-Za-z\s]+$/;
    const postalPattern = /^\d{6}$/;
    const phonePattern = /^\d{10}$/;
    const addressPattern = /^[A-Za-z0-9\s,\.\-]+$/;

    if (!values.name.trim()) {
        return 'Name is required and should contain only letters.';
    }
    if (!namePattern.test(values.name.trim())) {
        return 'Name should contain only letters and spaces.';
    }
    if (!values.email.trim()) {
        return 'Email is required and should contain an @ symbol.';
    }
    if (!values.email.includes('@')) {
        return 'Email should contain an @ symbol.';
    }
    if (!values.address.trim()) {
        return 'Shipping address is required and may include letters and numbers.';
    }
    if (!addressPattern.test(values.address.trim())) {
        return 'Shipping address may contain only letters, numbers, spaces, commas, dots, and hyphens.';
    }
    if (!values.city.trim()) {
        return 'City is required and should contain only letters.';
    }
    if (!cityPattern.test(values.city.trim())) {
        return 'City should contain only letters and spaces.';
    }
    if (!values.postal.trim()) {
        return 'Postal code is required and should contain exactly 6 numbers.';
    }
    if (!postalPattern.test(values.postal.trim())) {
        return 'Postal code should contain exactly 6 digits.';
    }
    if (!values.phone.trim()) {
        return 'Contact number is required and should contain exactly 10 digits.';
    }
    if (!phonePattern.test(values.phone.trim())) {
        return 'Contact number should contain exactly 10 digits.';
    }

    return '';
}

function placeOrder() {
    if (!isLoggedIn()) {
        alert('Please sign in before placing an order.');
        window.location.href = 'login.html';
        return;
    }
    if (cart.length === 0) {
        alert('Your cart is empty. Add items before placing an order.');
        return;
    }
    if (!checkoutValidated) {
        alert('Please complete the checkout form and calculate your order first.');
        return;
    }
    localStorage.removeItem('cart');
    cart = [];
    updateCartCount();
    renderCheckout();
    const resultElement = document.getElementById('checkout-result');
    if (resultElement) {
        resultElement.innerHTML = '<p><strong>Thank you! Your order has been placed and will be delivered soon.</strong></p>';
    }
    alert('Order placed successfully!');
}
