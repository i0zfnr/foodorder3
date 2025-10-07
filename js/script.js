// Cart management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Add to cart functionality
function addToCart(name, price, image = '') {
    // Check if item already exists in cart
    const existingItemIndex = cart.findIndex(item => item.name === name);
    
    if (existingItemIndex !== -1) {
        // Item exists, update quantity
        cart[existingItemIndex].quantity = (cart[existingItemIndex].quantity || 1) + 1;
    } else {
        // Item doesn't exist, add new item
        cart.push({
            name: name,
            price: parseFloat(price),
            quantity: 1,
            image: image || getDefaultImage(name)
        });
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
    
    // Show confirmation
    showAddToCartConfirmation(name);
}

function getDefaultImage(itemName) {
    // Return appropriate default image based on item name
    if (itemName.includes('Burger')) {
        return 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80';
    } else if (itemName.includes('Pizza')) {
        return 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80';
    } else if (itemName.includes('Fries')) {
        return 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80';
    } else if (itemName.includes('Salad')) {
        return 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80';
    } else if (itemName.includes('Spaghetti')) {
        return 'https://images.unsplash.com/photo-1559715745-e1b33a271c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80';
    } else if (itemName.includes('Milkshake')) {
        return 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80';
    } else {
        return 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80';
    }
}

function showAddToCartConfirmation(itemName) { 
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'add-to-cart-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <span>${itemName} added to cart!</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function updateCartCount() {
    const cartCountElements = document.querySelectorAll('#cart-count, #cart-badge');
    const totalItems = cart.reduce((total, item) => total + (item.quantity || 1), 0);
    
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
}

function removeItem(index) {
    if (index >= 0 && index < cart.length) {
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
        updateCartCount();
    }
}

// Cart page specific functions
function displayCart() {
    const cartContent = document.getElementById('cart-content');
    
    if (!cartContent) return;
    
    if (cart.length === 0) {
        cartContent.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added any items to your cart yet.</p>
                <a href="index.html" class="shop-btn">
                    <i class="fas fa-utensils"></i> Start Shopping
                </a>
            </div>
        `;
        return;
    }

    let subtotal = 0;
    let deliveryFee = 5.00;
    let taxRate = 0.06;

    // Calculate subtotal and create cart items
    const cartItemsHTML = cart.map((item, index) => {
        subtotal += item.price * (item.quantity || 1);
        return `
            <div class="cart-item">
                <img src="${item.image}" 
                     alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p>Fresh and delicious</p>
                </div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">-</button>
                    <span class="quantity">${item.quantity || 1}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">+</button>
                </div>
                <div class="item-price">RM ${(item.price * (item.quantity || 1)).toFixed(2)}</div>
                <button class="remove-btn" onclick="removeItem(${index})">
                    <i class="fas fa-trash"></i> Remove
                </button>
            </div>
        `;
    }).join('');

    const tax = subtotal * taxRate;
    const total = subtotal + deliveryFee + tax;

    cartContent.innerHTML = `
        <div class="cart-content">
            <div class="cart-items-section">
                <div class="cart-actions">
                    <button class="clear-cart" onclick="clearCart()">
                        <i class="fas fa-trash-alt"></i> Clear Cart
                    </button>
                </div>
                ${cartItemsHTML}
            </div>
            
            <div class="order-summary">
                <h2>Order Summary</h2>
                <div class="summary-row">
                    <span>Subtotal (${cart.reduce((acc, item) => acc + (item.quantity || 1), 0)} items)</span>
                    <span>RM ${subtotal.toFixed(2)}</span>
                </div>
                <div class="summary-row">
                    <span>Delivery Fee</span>
                    <span>RM ${deliveryFee.toFixed(2)}</span>
                </div>
                <div class="summary-row">
                    <span>Tax (6%)</span>
                    <span>RM ${tax.toFixed(2)}</span>
                </div>
                <div class="summary-row total">
                    <span>Total</span>
                    <span>RM ${total.toFixed(2)}</span>
                </div>
                
                <div class="delivery-info">
                    <i class="fas fa-shipping-fast"></i> 
                    Estimated delivery: 30-45 minutes
                </div>
                
                <div class="checkout-btn" onclick="proceedToCheckout()">
                    <a href="checkout.html">
                    <i class="fas fa-lock"></i> Proceed to Checkout
                </div>
                
                <div class="continue-shopping">
                    <a href="index.html">   
                        <i class="fas fa-arrow-left"></i> Continue Shopping
                    </a>
                </div>
            </div>
        </div>
    `;
}

function updateQuantity(index, change) {
    if (!cart[index].quantity) {
        cart[index].quantity = 1;
    }
    
    cart[index].quantity += change;
    
    if (cart[index].quantity < 1) {
        cart[index].quantity = 1;
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
    updateCartCount();
}

function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
        updateCartCount();
    }
}

function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    alert('Checkout functionality would go here!');
    // window.location.href = 'checkout.html';
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners to "Add to Cart" buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const name = this.getAttribute('data-name');
            const price = this.getAttribute('data-price');
            const image = this.closest('.product-card').querySelector('.product-image').src;
            
            addToCart(name, price, image);
        });
    });
    
    // Initialize cart display if on cart page
    if (document.getElementById('cart-content')) {
        displayCart();
    }
    
    // Update cart count
    updateCartCount();
});

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .add-to-cart-notification .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .add-to-cart-notification .fa-check-circle {
        font-size: 1.2em;
    }
`;
document.head.appendChild(style);