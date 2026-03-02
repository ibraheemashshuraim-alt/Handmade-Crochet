// Product Data Array (Mapped to User's Uploaded Images)
const products = [
    { id: 1, name: 'سفید اور جامنی سوٹ (اسٹائل 1)', price: 3500, category: 'سویٹر', image: 'sweter 1 jpg.jpeg' },
    { id: 2, name: 'سفید اور جامنی سوٹ (اسٹائل 2)', price: 3800, category: 'سویٹر', image: 'sweter 2 jpg.jpeg' },
    { id: 3, name: 'سفید اور جامنی سوٹ (اسٹائل 3)', price: 4000, category: 'سویٹر', image: 'sweter 3 jpg.jpeg' },
    { id: 4, name: 'سفید اور جامنی سوٹ (اسٹائل 4)', price: 3600, category: 'سویٹر', image: 'sweter 4 jpg.jpeg' },
    { id: 5, name: 'سفید اور جامنی سوٹ (اسٹائل 5)', price: 4200, category: 'سویٹر', image: 'sweter 5 jpg.jpeg' },
    { id: 6, name: 'براؤن کروشیہ واسکٹ', price: 3400, category: 'سویٹر', image: 'sweter 6 jpg.jpeg' },
    { id: 7, name: 'نیلا اور میرون دھاری دار سوٹ', price: 3500, category: 'سویٹر', image: 'sweter 7 jpg.jpeg' },
    { id: 8, name: 'سرخ اور نیلا دھاری دار سویٹر', price: 3900, category: 'سویٹر', image: 'sweter 8 jpg.jpeg' },
    { id: 9, name: 'پنک اور سفید دھاری دار سوٹ', price: 3700, category: 'سویٹر', image: 'sweter jpg.jpeg' },
    { id: 10, name: 'سفید اور جامنی ٹوپی', price: 1200, category: 'ٹوپیاں', image: 'topi 1 jpg.jpeg' },
    { id: 11, name: 'جامنی اور سفید جوتے', price: 800, category: 'جوتے', image: 'shose 1 jpg.jpeg' },
    { id: 12, name: 'پنک اور سفید جوتے (اسٹائل 1)', price: 850, category: 'جوتے', image: 'shose 2 jpg.jpeg' },
    { id: 13, name: 'پنک اور سفید جوتے (اسٹائل 2)', price: 900, category: 'جوتے', image: 'shose 3 jpg.jpeg' },
    { id: 14, name: 'براؤن اور سفید جوتے', price: 750, category: 'جوتے', image: 'shose 4 jpg.jpeg' },
    { id: 15, name: 'سفید اور پنک جوتے', price: 700, category: 'جوتے', image: 'shose 5 jpg.jpeg' },
    { id: 16, name: 'نیلا اور سفید پرس (سرخ پھول)', price: 2500, category: 'پرس', image: 'pars jpg.jpeg' },
    { id: 17, name: 'سیاہ اور سفید پرس', price: 2800, category: 'پرس', image: 'pars 2 jpg.jpeg' },
    { id: 18, name: 'براؤن پرس (سفید پھول)', price: 2600, category: 'پرس', image: 'pars 3 jpg.jpeg' },
    { id: 19, name: 'ملٹی کلر دھاری دار کور', price: 600, category: 'موبائل کور', image: 'mobile cover jpg.jpeg' },
    { id: 20, name: 'لائٹ بلیو موبائل کور', price: 650, category: 'موبائل کور', image: 'mobile cover 1 jpg.jpeg' },
    { id: 21, name: 'پنک اسٹرابیری موبائل کور', price: 700, category: 'موبائل کور', image: 'mobile cover 2 jpg.jpeg' }
];

// Cart State
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartIcon = document.getElementById('cart-icon');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');
const cartBadge = document.getElementById('cart-badge');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');

const checkoutBtn = document.getElementById('checkout-btn');
const checkoutModal = document.getElementById('checkout-modal');
const closeModal = document.getElementById('close-modal');
const checkoutForm = document.getElementById('checkout-form');

const themeToggle = document.getElementById('theme-toggle');
const searchInput = document.getElementById('search-input');

const mainContainer = document.querySelector('header').nextElementSibling.nextElementSibling; // main
const headerContainer = document.querySelector('header');
const heroContainer = document.querySelector('.hero');
const footerContainer = document.querySelector('footer');

const invoiceContainer = document.getElementById('invoice-container');
const btnBackHome = document.getElementById('btn-back-home');

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
    updateCartUI();

    // Check for saved theme
    if (localStorage.getItem('dark-theme') === 'true') {
        document.body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
});

// Theme Toggle Logic
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('dark-theme', isDark);

    if (isDark) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
});

// Render Products
function renderProducts(category, searchTerm = '') {
    productsGrid.innerHTML = '';

    let filteredProducts = category === 'all'
        ? products
        : products.filter(p => p.category === category);

    if (searchTerm) {
        filteredProducts = filteredProducts.filter(p => p.name.includes(searchTerm));
    }

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<p style="text-align:center; width:100%; grid-column:1/-1;">اس کیٹیگری میں فی الحال کوئی پروڈکٹ نہیں ہے۔</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img-wrapper" onclick="openProductModal(${product.id})">
                <img src="assets/${product.image}" alt="${product.name}" class="product-img" onerror="this.src='https://via.placeholder.com/280x280?text=No+Image'">
                <div class="view-details-overlay"><span>تفصیلات دیکھیں</span></div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">Rs. ${product.price}</p>
                <button class="btn-add-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> کارٹ میں شامل کریں
                </button>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

// Filtering
let currentCategory = 'all';

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.filter;
        renderProducts(currentCategory, searchInput.value);
    });
});

// Search functionality
searchInput.addEventListener('input', (e) => {
    renderProducts(currentCategory, e.target.value);
});

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCartUI();

    // Quick notification effect
    cartIcon.style.transform = "scale(1.2)";
    setTimeout(() => cartIcon.style.transform = "scale(1)", 200);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function changeQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    // Update Badge
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartBadge.textContent = totalItems;

    // Render Items
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; margin-top:50px;">آپ کا کارٹ خالی ہے۔ خریدای شروع کریں!</p>';
        cartTotalPrice.textContent = 'Rs. 0';
        return;
    }

    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;

        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="assets/${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.src='https://via.placeholder.com/70?text=img'">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">Rs. ${item.price} x ${item.qty} = Rs. ${itemTotal}</div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
        `;
        cartItemsContainer.appendChild(div);
    });

    cartTotalPrice.textContent = 'Rs. ' + total.toLocaleString();
}

// UI Toggles (Cart & Modals)
cartIcon.addEventListener('click', () => {
    cartSidebar.classList.add('open');
    overlay.classList.add('show');
});

closeCart.addEventListener('click', closeOverlays);
overlay.addEventListener('click', closeOverlays);

function closeOverlays() {
    cartSidebar.classList.remove('open');
    checkoutModal.classList.remove('open');
    productModal.classList.remove('open');
    overlay.classList.remove('show');
}

// Product Details Modal
const productModal = document.getElementById('product-modal');
const closeProductModal = document.getElementById('close-product-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalPrice = document.getElementById('modal-price');
const modalAddCartBtn = document.getElementById('modal-add-cart');
let currentModalProductId = null;

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        modalImg.src = `assets/${product.image}`;
        modalTitle.textContent = product.name;
        modalPrice.textContent = `Rs. ${product.price}`;
        currentModalProductId = productId;

        productModal.classList.add('open');
        overlay.classList.add('show');
    }
}

closeProductModal.addEventListener('click', closeOverlays);

modalAddCartBtn.addEventListener('click', () => {
    if (currentModalProductId) {
        addToCart(currentModalProductId);
        closeOverlays();
        cartSidebar.classList.add('open');
        overlay.classList.add('show');
    }
});

// Scroll Animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.fade-in').forEach(element => {
        observer.observe(element);
    });
});

// Checkout Flow
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('پہلے کارٹ میں کچھ شامل کریں!');
        return;
    }
    cartSidebar.classList.remove('open');
    checkoutModal.classList.add('open');
});

closeModal.addEventListener('click', closeOverlays);

// Order Processing & Invoice
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const cName = document.getElementById('c-name').value;
    const cPhone = document.getElementById('c-phone').value;
    const cAddress = document.getElementById('c-address').value;

    generateInvoice(cName, cPhone, cAddress);

    // Suggest WhatsApp Order Sending
    setTimeout(() => {
        if (confirm('کیا آپ آرڈر کی تفصیلات براہ راست واٹس ایپ پر دکاندار کو بھیجنا چاہتے ہیں؟ \n(Send to WhatsApp)')) {
            sendWhatsAppOrder(cName, cPhone, cAddress);
        }
    }, 500);

    // Hide everything else and show invoice
    closeOverlays();
    headerContainer.style.display = 'none';
    heroContainer.style.display = 'none';
    mainContainer.style.display = 'none';
    footerContainer.style.display = 'none';

    invoiceContainer.style.display = 'block';
    window.scrollTo(0, 0);
});

function sendWhatsAppOrder(name, phone, address) {
    let message = `*نئی خریداری (Order)*\n\n`;
    message += `*کسٹمر.* ${name}\n`;
    message += `*نمبر.* ${phone}\n`;
    message += `*پتہ.* ${address}\n\n`;
    message += `*تفصیلات:*\n`;

    let grandTotal = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        grandTotal += itemTotal;
        message += `- ${item.name} (${item.qty} x ${item.price}) = Rs. ${itemTotal}\n`;
    });

    message += `\n*ٹوٹل بل:* Rs. ${grandTotal.toLocaleString()}`;

    // Using actual shop number
    let shopNumber = "923363535179";

    const waUrl = `https://wa.me/${shopNumber}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
}

function generateInvoice(name, phone, address) {
    const today = new Date();
    const dateString = today.toLocaleDateString('ur-PK') + ' ' + today.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const invNumber = 'INV-' + Math.floor(Math.random() * 1000000);

    // Set Meta
    document.getElementById('inv-date').textContent = dateString;
    document.getElementById('inv-number').textContent = invNumber;

    // Set Customer Info
    document.getElementById('inv-customer-info').innerHTML = `
        <h3>کسٹمر کی تفصیلات</h3>
        <p><strong>نام:</strong> ${name}</p>
        <p><strong>فون نمبر:</strong> ${phone}</p>
        <p><strong>پتہ:</strong> ${address}</p>
    `;

    // Render Items
    const tbody = document.getElementById('inv-items-body');
    tbody.innerHTML = '';

    let grandTotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        grandTotal += itemTotal;

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${item.name}</td>
            <td>Rs. ${item.price}</td>
            <td>${item.qty}</td>
            <td>Rs. ${itemTotal}</td>
        `;
        tbody.appendChild(tr);
    });

    document.getElementById('inv-grand-total').textContent = 'Rs. ' + grandTotal.toLocaleString();
}

// Back to Home
btnBackHome.addEventListener('click', () => {
    // Reset Data
    cart = [];
    updateCartUI();
    checkoutForm.reset();

    // Toggle Visibility back
    invoiceContainer.style.display = 'none';
    headerContainer.style.display = 'block';
    heroContainer.style.display = 'block';
    mainContainer.style.display = 'block';
    footerContainer.style.display = 'block';

    window.scrollTo(0, 0);
});
