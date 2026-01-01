const LOCAL_IMAGE_SRC = 'image/bg.png';

const products = [
    {
        id: 1,
        Image:'image/bg.png',
        name: 'Wireless Headphones',
        price: 79.99,
        emoji: '🎧',
        description: 'High-quality sound'
    },
    {
        id: 2,
        Image: 'image/bg.png',
        name: 'Smart Watch',
        price: 199.99,
        emoji: '⌚',
        description: 'Track your fitness'
    },
    {
        id: 3,
        Image: 'image/bg.png',
        name: 'USB-C Cable',
        price: 12.99,
        emoji: '🔌',
        description: 'Fast charging'
    },
    {
        id: 4,
        Image: 'image/bg.png',
        name: 'Portable Speaker',
        price: 49.99,
        emoji: '🔊',
        description: 'Waterproof design'
    },
    {
        id: 5,
        Image: 'image/bg.png',
        name: 'Phone Case',
        price: 19.99,
        emoji: '📱',
        description: 'Durable protection'
    },
    {
        id: 6,
        Image: 'image/bg.png',
        name: 'Power Bank',
        price: 34.99,
        emoji: '🔋',
        description: '20000mAh capacity'
    },
    {
        id: 7,
        Image: 'image/bg.png',
        name: 'Screen Protector',
        price: 9.99,
        emoji: '🛡️',
        description: 'Tempered glass'
    },
    {
        id: 8,
        Image: src='image/bg.png',
        name: 'Webcam',
        price: 59.99,
        emoji: '📷',
        description: '1080p HD quality'
    }
];

let cart = [];

const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const checkoutBtn = document.getElementById('checkoutBtn');

function renderProducts() {
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-title">${product.name}</div>
                <div class="product-description">${product.description}</div>
                <div class="product-footer">
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add</button>
                </div>
            </div>
        </div>
    `).join('');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

function updateCart() {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    renderCartItems();
    updateCartSummary();
}

function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.emoji} ${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `).join('');
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

function openCart() {
    cartModal.classList.add('active');
}

function closeCartModal() {
    cartModal.classList.remove('active');
}

cartBtn.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartModal);

cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        closeCartModal();
    }
});

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.1;
    alert(`Thank you for your order! Total: $${total.toFixed(2)}`);
    cart = [];
    updateCart();
    closeCartModal();
});

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCart();
});


let count = 0;

function increment() {
    count++;

document.getElementById('count').textContent = count;
}

function decrement() {
    if(count > 0){}
        count--;
    document.getElementById('count').textContent = count;
}