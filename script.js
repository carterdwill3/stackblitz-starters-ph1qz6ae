function subscribeNewsletter() {
    var emailInput = document.querySelector('.email-input');
    var email = emailInput.value.trim();
    
    if (email === '') {
        alert("Please enter your email address");
        return;
    }
    
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address");
        return;
    }
    
    alert("Thank you for subscribing");
    emailInput.value = '';
}

function addToCart(productName, price) {
    var cartItems = JSON.parse(sessionStorage.getItem('cartItems')) || [];
    cartItems.push({
        name: productName,
        price: price
    });
    sessionStorage.setItem('cartItems', JSON.stringify(cartItems));
    alert("Item added to the cart");
}

function viewCart() {
    var modal = document.getElementById('cartModal');
    var itemsContainer = document.getElementById('cartItems');
    var cartItems = JSON.parse(sessionStorage.getItem('cartItems')) || [];
    
    if (cartItems.length == 0) {
        itemsContainer.innerHTML = '<p>Your cart is empty</p>';
    } else {
        var cartDisplay = '<h3>Items in your cart:</h3>';
        var total = 0;
        for (var i = 0; i < cartItems.length; i++) {
            cartDisplay += '<p>' + cartItems[i].name + ' - $' + cartItems[i].price + '</p>';
            total += cartItems[i].price;
        }
        cartDisplay += '<p><strong>Total: $' + total.toFixed(2) + '</strong></p>';
        itemsContainer.innerHTML = cartDisplay;
    }
    
    modal.style.display = 'block';
}

function closeCart() {
    var modal = document.getElementById('cartModal');
    modal.style.display = 'none';
}

function clearCart() {
    var cartItems = JSON.parse(sessionStorage.getItem('cartItems')) || [];
    
    if (cartItems.length == 0) {
        alert("No items to clear");
    } else {
        sessionStorage.removeItem('cartItems');
        alert("Cart cleared");
        closeCart();
    }
}

function processOrder() {
    var cartItems = JSON.parse(sessionStorage.getItem('cartItems')) || [];
    
    if (cartItems.length == 0) {
        alert("Cart is empty");
    } else {
        sessionStorage.removeItem('cartItems');
        alert("Thank you for your order");
        closeCart();
    }
}

function submitForm(e) {
    e.preventDefault();
    
    var name = document.getElementById('name').value;
    var email = document.getElementById('email').value;
    var message = document.getElementById('message').value;
    var customOrder = document.querySelector('input[name="customOrder"]').checked;
    
    var customerData = {
        name: name,
        email: email,
        message: message,
        customOrder: customOrder,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('customerFeedback_' + Date.now(), JSON.stringify(customerData));
    
    alert("Thank you for your message");
    document.getElementById('contactForm').reset();
}

window.onclick = function(event) {
    var modal = document.getElementById('cartModal');
    if (modal && event.target == modal) {
        modal.style.display = 'none';
    }
}