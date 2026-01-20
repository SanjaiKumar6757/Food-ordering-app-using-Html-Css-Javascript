// Menu Data
const menuItems = [
    {
        id: 1,
        name: "Steaming Idly",
        price: 40,
        description: "Three fluffy rice cakes served with coconut chutney and sambar.",
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 2,
        name: "Crispy Masala Dosa",
        price: 80,
        description: "Golden crepe filled with spiced potato masala, served with chutneys.",
        image: "https://images.unsplash.com/photo-1630384060421-cb20d0e06497?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 3,
        name: "Ven Pongal",
        price: 60,
        description: "Buttery rice and lentil dish seasoned with black pepper, cashews, and ghee.",
        image: "https://images.unsplash.com/photo-1626500155702-23f4c6e91f11?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 4,
        name: "Poori Masala",
        price: 70,
        description: "Two fluffy deep-fried wheat breads served with potato masala.",
        image: "https://images.unsplash.com/photo-1630403332039-49dd1cb465ad?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 5,
        name: "Traditional Full Meals",
        price: 150,
        description: "Unlimited rice, sambar, rasam, kootu, poriyal, curd, and papad on a banana leaf.",
        image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 6,
        name: "Chettinad Biriyani",
        price: 180,
        description: "Aromatic seeraga samba rice cooked with spices and tender vegetables.",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 7,
        name: "Filter Coffee",
        price: 30,
        description: "Authentic Kumbakonam degree coffee served in a brass davara tumbler.",
        image: "https://images.unsplash.com/photo-1596594247262-520e7225c5d0?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 8,
        name: "Chappanthi Kurma",
        price: 60,
        description: "Soft whole wheat flatbreads served with vegetable kurma.",
        image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=500&q=60"
    }
];

// Cart State
let cart = [];

// DOM Elements
const menuContainer = document.getElementById('menu-container');
const cartCountElem = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElem = document.getElementById('cart-total');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const toast = document.getElementById('toast');
const mobileMenuIcon = document.getElementById('mobile-menu-icon');
const mobileNav = document.getElementById('mobile-nav');
const closeMobileNav = document.getElementById('close-mobile-nav');

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
});

// Render Menu Function
function renderMenu() {
    menuContainer.innerHTML = menuItems.map(item => `
        <div class="food-card">
            <div class="food-img-container">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
            </div>
            <div class="food-info">
                <h4>${item.name}</h4>
                <p>${item.description}</p>
                <div class="price-row">
                    <span class="price">₹${item.price}</span>
                    <button class="add-btn" onclick="addToCart(${item.id})">Add to Leaf</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Add Item to Cart
function addToCart(id) {
    const itemToAdd = menuItems.find(item => item.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...itemToAdd, quantity: 1 });
    }

    updateCartUI();
    showToast(`Added ${itemToAdd.name} to leaf!`);
}

// Remove Item logic (for internal use or extended UI)
function changeQuantity(id, delta) {
    const cartItem = cart.find(item => item.id === id);
    if (!cartItem) return;

    cartItem.quantity += delta;

    if (cartItem.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    updateCartUI();
}

// Update Cart UI (Count, Total, and Modal Content)
function updateCartUI() {
    // Update Count Badge
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElem.innerText = totalCount;

    // Calculate Total Price
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElem.innerText = totalPrice;

    // Render Cart Items in Modal
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your leaf is empty! Start adding some delicious food.</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <span class="price">₹${item.price} x ${item.quantity}</span>
                </div>
                <div class="item-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
        `).join('');
    }
}

// Modal Toggle Logic
cartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    cartModal.style.display = 'block';
});

closeCartBtn.addEventListener('click', () => {
    cartModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.style.display = 'none';
    }
});

// Mobile Menu Logic
mobileMenuIcon.addEventListener('click', () => {
    mobileNav.style.width = "100%";
});

closeMobileNav.addEventListener('click', () => {
    mobileNav.style.width = "0";
});

// Close mobile nav when a link is clicked
document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileNav.style.width = "0";
    });
});

// Checkout Logic
function checkout() {
    if (cart.length === 0) {
        alert("Your leaf is empty! Please add items before ordering.");
        return;
    }
    
    // In a real app, this would send data to a backend
    const total = cartTotalElem.innerText;
    alert(`Order Placed Successfully!\n\nTotal Amount: ₹${total}\n\nYour food will be served shortly on a fresh banana leaf!`);
    
    // Clear Cart
    cart = [];
    updateCartUI();
    cartModal.style.display = 'none';
}

// Toast Notification
function showToast(message) {
    toast.innerText = message;
    toast.className = "show";
    setTimeout(() => { 
        toast.className = toast.className.replace("show", ""); 
    }, 3000);
}
