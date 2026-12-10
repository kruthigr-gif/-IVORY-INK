// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update cart count in navbar
function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartIcon = document.querySelector('.fa-shopping-cart');
    if (cartIcon) {
        // Remove existing count if any
        const existingCount = cartIcon.parentElement.querySelector('.cart-count');
        if (existingCount) existingCount.remove();

        if (cartCount > 0) {
            const countElement = document.createElement('span');
            countElement.className = 'cart-count';
            countElement.textContent = cartCount;
            countElement.style.cssText = `
                position: absolute;
                top: -8px;
                right: -8px;
                background: #b49b66;
                color: white;
                border-radius: 50%;
                width: 18px;
                height: 18px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
            `;
            cartIcon.parentElement.style.position = 'relative';
            cartIcon.parentElement.appendChild(countElement);
        }
    }
}

// Add item to cart
function addToCart(productName, price, imageSrc) {
    const existingItem = cart.find(item => item.name === productName);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: parseFloat(price.replace('₹', '').replace(',', '')),
            image: imageSrc,
            quantity: 1
        });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${productName} added to cart!`);
}

// Buy now functionality
function buyNow(productName, price, imageSrc) {
    // For buy now, we'll create a single-item cart and go to checkout
    const buyCart = [{
        name: productName,
        price: parseFloat(price.replace('₹', '').replace(',', '')),
        image: imageSrc,
        quantity: 1
    }];
    localStorage.setItem('checkoutCart', JSON.stringify(buyCart));
    window.location.href = 'checkout.html';
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #b49b66;
        color: white;
        padding: 12px 20px;
        border-radius: 4px;
        z-index: 3000;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add event listeners to buttons
document.addEventListener('DOMContentLoaded', function() {
    // Add to cart buttons
    document.querySelectorAll('.btn-cart').forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            const productName = modal.querySelector('.modal-details h2').textContent;
            const price = modal.querySelector('.modal-price').textContent;
            const imageSrc = modal.querySelector('.modal-image img').src;

            addToCart(productName, price, imageSrc);
            // Close the modal after adding to cart
            window.location.hash = '';
        });
    });

    // Buy now buttons
    document.querySelectorAll('.btn-buy').forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            const productName = modal.querySelector('.modal-details h2').textContent;
            const price = modal.querySelector('.modal-price').textContent;
            const imageSrc = modal.querySelector('.modal-image img').src;

            buyNow(productName, price, imageSrc);
        });
    });

    // Modal close buttons
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.hash = '';
        });
    });

    // Close modal when clicking outside
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            window.location.hash = '';
        }
    });

    // Cart icon click
    const cartLink = document.querySelector('a .fa-shopping-cart')?.parentElement;
    if (cartLink) {
        cartLink.addEventListener('click', function(e) {
            e.preventDefault();
            showCartModal();
        });
    }

    updateCartCount();
});

// Show cart modal
function showCartModal() {
    // Remove existing cart modal if any
    const existingModal = document.querySelector('.cart-modal');
    if (existingModal) existingModal.remove();

    const modal = document.createElement('div');
    modal.className = 'cart-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.75);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 3000;
    `;

    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        padding: 30px;
        border-radius: 8px;
        max-width: 500px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
    `;

    if (cart.length === 0) {
        modalContent.innerHTML = `
            <div style="position: relative;">
                <button onclick="this.closest('.cart-modal').remove()" style="position: absolute; top: 10px; right: 10px; background: none; border: none; font-size: 24px; cursor: pointer; color: #666;">&times;</button>
                <h2>Your Cart</h2>
                <p>Your cart is empty.</p>
                <button onclick="this.closest('.cart-modal').remove()" style="margin-top: 20px; padding: 10px 20px; background: #b49b66; color: white; border: none; border-radius: 4px; cursor: pointer;">Continue Shopping</button>
            </div>
        `;
    } else {
        let cartHTML = `
            <div style="position: relative;">
                <button onclick="this.closest('.cart-modal').remove()" style="position: absolute; top: 10px; right: 10px; background: none; border: none; font-size: 24px; cursor: pointer; color: #666;">&times;</button>
                <h2>Your Cart</h2>
        `;
        let total = 0;

        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            cartHTML += `
                <div style="display: flex; align-items: center; margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #eee;">
                    <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; margin-right: 15px; border-radius: 4px;">
                    <div style="flex: 1;">
                        <h4 style="margin: 0; font-size: 16px;">${item.name}</h4>
                        <p style="margin: 5px 0; color: #b49b66; font-weight: bold;">₹${item.price}</p>
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <button onclick="updateQuantity(${index}, ${item.quantity - 1})" style="padding: 2px 8px; border: 1px solid #ddd; background: white; cursor: pointer;">-</button>
                            <span>Qty: ${item.quantity}</span>
                            <button onclick="updateQuantity(${index}, ${item.quantity + 1})" style="padding: 2px 8px; border: 1px solid #ddd; background: white; cursor: pointer;">+</button>
                        </div>
                    </div>
                    <button onclick="removeFromCart(${index})" style="background: #dc3545; color: white; border: none; padding: 5px 10px; border-radius: 3px; cursor: pointer;">Remove</button>
                </div>
            `;
        });

        cartHTML += `
            <div style="border-top: 2px solid #eee; padding-top: 15px; margin-top: 15px;">
                <h3>Total: ₹${total.toFixed(2)}</h3>
                <div style="display: flex; gap: 10px; margin-top: 20px;">
                    <button onclick="this.closest('.cart-modal').remove()" style="flex: 1; padding: 12px; background: #6c757d; color: white; border: none; border-radius: 4px; cursor: pointer;">Continue Shopping</button>
                    <button onclick="checkout()" style="flex: 1; padding: 12px; background: #b49b66; color: white; border: none; border-radius: 4px; cursor: pointer;">Checkout</button>
                </div>
            </div>
        </div>
        `;

        modalContent.innerHTML = cartHTML;
    }

    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Update quantity
function updateQuantity(index, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(index);
        return;
    }
    cart[index].quantity = newQuantity;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showCartModal(); // Refresh modal
}

// Remove from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showCartModal(); // Refresh modal
}

// Checkout
function checkout() {
    localStorage.setItem('checkoutCart', JSON.stringify(cart));
    window.location.href = 'checkout.html';
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);