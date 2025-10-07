// Checkout Page JavaScript

// Initialize checkout page
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('checkout-form')) {
        displayCheckoutItems();
        setupPaymentMethodToggle();
        setupFormValidation();
    }
});

// Display items in checkout
function displayCheckoutItems() {
    const checkoutItems = document.getElementById('checkout-items');
    
    if (cart.length === 0) {
        checkoutItems.innerHTML = `
            <div class="empty-checkout">
                <div class="empty-checkout-icon">🛒</div>
                <h2>Your cart is empty</h2>
                <p>Add some delicious food to your cart first!</p>
                <a href="index.html" class="shop-btn">
                    <i class="fas fa-utensils"></i> Start Shopping
                </a>
            </div>
        `;
        
        // Update totals to zero
        updateOrderTotals(0);
        return;
    }

    let subtotal = 0;
    const itemsHTML = cart.map(item => {
        const itemTotal = item.price * (item.quantity || 1);
        subtotal += itemTotal;
        
        return `
            <div class="checkout-item">
                <img src="${item.image}" alt="${item.name}" class="checkout-item-image">
                <div class="checkout-item-details">
                    <h4>${item.name}</h4>
                    <div class="checkout-item-quantity">Quantity: ${item.quantity || 1}</div>
                </div>
                <div class="checkout-item-price">RM ${itemTotal.toFixed(2)}</div>
            </div>
        `;
    }).join('');

    checkoutItems.innerHTML = itemsHTML;
    updateOrderTotals(subtotal);
}

// Update order totals
function updateOrderTotals(subtotal) {
    const deliveryFee = 5.00;
    const taxRate = 0.06;
    const tax = subtotal * taxRate;
    const total = subtotal + deliveryFee + tax;

    document.getElementById('subtotal').textContent = `RM ${subtotal.toFixed(2)}`;
    document.getElementById('delivery-fee').textContent = `RM ${deliveryFee.toFixed(2)}`;
    document.getElementById('tax').textContent = `RM ${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `RM ${total.toFixed(2)}`;
}

// Toggle card details based on payment method
function setupPaymentMethodToggle() {
    const paymentMethods = document.querySelectorAll('input[name="payment"]');
    const cardDetails = document.getElementById('card-details');

    paymentMethods.forEach(method => {
        method.addEventListener('change', function() {
            if (this.value === 'card') {
                cardDetails.style.display = 'block';
                
                // Make card fields required
                document.getElementById('card-number').required = true;
                document.getElementById('expiry').required = true;
                document.getElementById('cvv').required = true;
                document.getElementById('card-name').required = true;
            } else {
                cardDetails.style.display = 'none';
                
                // Remove required attribute from card fields
                document.getElementById('card-number').required = false;
                document.getElementById('expiry').required = false;
                document.getElementById('cvv').required = false;
                document.getElementById('card-name').required = false;
            }
        });
    });
}

// Form validation and submission
function setupFormValidation() {
    const form = document.getElementById('checkout-form');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate form
        if (validateForm()) {
            // Process order
            processOrder();
        }
    });
}

// Validate form fields
function validateForm() {
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value.trim();
    const postcode = document.getElementById('postcode').value.trim();
    
    // Basic validation
    if (!name) {
        showError('Please enter your full name');
        return false;
    }
    
    if (!phone || !/^\d{10,}$/.test(phone.replace(/\D/g, ''))) {
        showError('Please enter a valid phone number');
        return false;
    }
    
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
        showError('Please enter a valid email address');
        return false;
    }
    
    if (!address) {
        showError('Please enter your delivery address');
        return false;
    }
    
    if (!city) {
        showError('Please enter your city');
        return false;
    }
    
    if (!postcode) {
        showError('Please enter your postcode');
        return false;
    }
    
    // If card payment is selected, validate card details
    if (document.getElementById('card').checked) {
        const cardNumber = document.getElementById('card-number').value.replace(/\s/g, '');
        const expiry = document.getElementById('expiry').value;
        const cvv = document.getElementById('cvv').value;
        const cardName = document.getElementById('card-name').value.trim();
        
        if (!cardNumber || cardNumber.length < 16) {
            showError('Please enter a valid card number');
            return false;
        }
        
        if (!expiry || !/^\d{2}\/\d{2}$/.test(expiry)) {
            showError('Please enter a valid expiry date (MM/YY)');
            return false;
        }
        
        if (!cvv || cvv.length < 3) {
            showError('Please enter a valid CVV');
            return false;
        }
        
        if (!cardName) {
            showError('Please enter the name on your card');
            return false;
        }
    }
    
    return true;
}

// Process order
function processOrder() {
    if (cart.length === 0) {
        showError('Your cart is empty. Please add items before placing an order.');
        return;
    }
    
    // Show loading state
    const submitBtn = document.querySelector('.place-order-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Create order object
        const order = {
            customer: {
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                address: document.getElementById('address').value,
                city: document.getElementById('city').value,
                postcode: document.getElementById('postcode').value,
                instructions: document.getElementById('instructions').value
            },
            payment: document.querySelector('input[name="payment"]:checked').value,
            items: cart,
            subtotal: parseFloat(document.getElementById('subtotal').textContent.replace('RM ', '')),
            deliveryFee: parseFloat(document.getElementById('delivery-fee').textContent.replace('RM ', '')),
            tax: parseFloat(document.getElementById('tax').textContent.replace('RM ', '')),
            total: parseFloat(document.getElementById('total').textContent.replace('RM ', '')),
            orderDate: new Date().toISOString(),
            orderId: 'FE' + Date.now()
        };
        
        // Save order to localStorage (simulating database)
        localStorage.setItem('currentOrder', JSON.stringify(order));
        
        // Clear cart
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        
        // Redirect to confirmation page
        window.location.href = 'order-confirmation.html';
        
    }, 2000);
}

// Show error message
function showError(message) {
    // Remove existing error messages
    const existingError = document.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Create error element
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        <span>${message}</span>
    `;
    
    // Style error message
    errorDiv.style.cssText = `
        background: #f8d7da;
        color: #721c24;
        padding: 12px 15px;
        border-radius: 5px;
        margin-bottom: 20px;
        display: flex;
        align-items: center;
        gap: 10px;
        border-left: 4px solid #f5c6cb;
    `;
    
    // Insert before form
    const form = document.getElementById('checkout-form');
    form.insertBefore(errorDiv, form.firstChild);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (errorDiv.parentNode) {
            errorDiv.remove();
        }
    }, 5000);
}