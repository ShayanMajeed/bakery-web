// State Management
let cart = [];

// DOM Elements
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');
const proceedCheckoutBtn = document.getElementById('proceed-checkout-btn');
const cartFooterActions = document.getElementById('cart-footer-actions');

// Intermediary Modal Elements
const detailsModal = document.getElementById('details-modal');
const btnCustomWhatsapp = document.getElementById('btn-custom-whatsapp');
const btnDirectOrder = document.getElementById('btn-direct-order');
const btnCloseModal = document.getElementById('btn-close-modal');

// Toggle Open/Close Cart View
function toggleCart(isOpen) {
    if (isOpen) {
        cartSidebar.classList.add('active');
        cartOverlay.style.display = 'block';
    } else {
        cartSidebar.classList.remove('active');
        cartOverlay.style.display = 'none';
        resetCartFooterLayout(); // Clean up layout context if exited
    }
}

cartBtn.addEventListener('click', () => toggleCart(true));
closeCartBtn.addEventListener('click', () => toggleCart(false));
cartOverlay.addEventListener('click', () => toggleCart(false));

// Add products to cart structural array logic
addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const id = button.getAttribute('data-id');
        const name = button.getAttribute('data-name');
        const price = parseFloat(button.getAttribute('data-price'));

        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ id, name, price, quantity: 1 });
        }

        updateCartUI();
        toggleCart(true);
    });
});

// Update standard Cart display contents layout blocks
function updateCartUI() {
    cartCount.innerText = cart.reduce((total, item) => total + item.quantity, 0);
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
        cartTotal.innerText = '0.00';
        proceedCheckoutBtn.style.display = 'none';
        return;
    }

    proceedCheckoutBtn.style.display = 'block';
    let totalSum = 0;

    cart.forEach(item => {
        totalSum += item.price * item.quantity;
        const itemRow = document.createElement('div');
        itemRow.classList.add('cart-item');
        itemRow.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <p style="color: #666; font-size:0.85rem;">$${item.price.toFixed(2)} x ${item.quantity}</p>
            </div>
            <span style="font-weight:bold; color:#e67e22;">$${(item.price * item.quantity).toFixed(2)}</span>
        `;
        cartItemsContainer.appendChild(itemRow);
    });

    cartTotal.innerText = totalSum.toFixed(2);
}

// Intermediary Checkout Selection Logic flow execution setup
proceedCheckoutBtn.addEventListener('click', () => {
    if(cart.length === 0) return;
    detailsModal.style.display = 'flex';
});

btnCloseModal.addEventListener('click', () => {
    detailsModal.style.display = 'none';
});

// Reset the sidebar foot to standard pricing context layout 
function resetCartFooterLayout() {
    updateCartUI();
    cartFooterActions.innerHTML = `
        <div class="total-price">Total: $<span id="cart-total">${cart.reduce((sum, i) => sum + (i.price * i.quantity), 0).toFixed(2)}</span></div>
        <button class="checkout-btn" id="proceed-checkout-btn">Proceed to Checkout</button>
    `;
    // Re-attach target initialization execution reference logic pointers
    document.getElementById('proceed-checkout-btn').addEventListener('click', () => {
        if(cart.length === 0) return;
        detailsModal.style.display = 'flex';
    });
}

// Customization Process via WhatsApp Link Routing Generation Handler
btnCustomWhatsapp.addEventListener('click', () => {
    detailsModal.style.display = 'none';
    
    let orderSummary = "Hello Mujtaba Baker's, I would like to order and customize the following:\n\n";
    cart.forEach(item => {
        orderSummary += `- ${item.name} (Qty: ${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}\n`;
    });
    orderSummary += `\n*Total Amount*: $${cart.reduce((sum, i) => sum + (i.price * i.quantity), 0).toFixed(2)}`;
    orderSummary += `\n\nI want to provide custom photo/details for design.`;

    const encodedText = encodeURIComponent(orderSummary);
    // Replace 1234567890 with your real bakery business phone index profile pointer
    const whatsappUrl = `https://wa.me/923102045986?text=${"hi i am shayan how i can help You"}`;
    
    window.open(whatsappUrl, '_blank');
});

// Direct Order Process - Embed Customer Form Fields within Sidebar layout template 
btnDirectOrder.addEventListener('click', () => {
    detailsModal.style.display = 'none';
    
    // Switch Cart Footer interface to gather custom textbox details context values
    cartFooterActions.innerHTML = `
        <div class="checkout-form-container">
            <h4>Contact & Delivery Info</h4>
            <input type="text" id="cust-name" class="checkout-input" placeholder="Your Full Name" required />
            <input type="text" id="cust-phone" class="checkout-input" placeholder="Phone Number" required />
            <textarea id="cust-address" class="checkout-input" rows="2" placeholder="Delivery Address" required></textarea>
            <button class="checkout-btn" id="submit-direct-order-btn" style="background:#27ae60;">Confirm Direct Order</button>
            <button id="cancel-direct-form" style="background:none; border:none; margin-top:10px; color:#c0392b; cursor:pointer; text-decoration:underline; font-size:0.9rem; width:100%;">Back to Cart Summary</button>
        </div>
    `;

    // Process order placement form actions parameters logic target handles
    document.getElementById('submit-direct-order-btn').addEventListener('click', () => {
        const name = document.getElementById('cust-name').value.trim();
        const phone = document.getElementById('cust-phone').value.trim();
        const address = document.getElementById('cust-address').value.trim();

        if(!name || !phone || !address) {
            alert("Please fill out all contact info textboxes to proceed with direct fulfillment execution workflow.");
            return;
        }

        // Display Success / Approval Status within Cart View Box frame context
        cartItemsContainer.innerHTML = `
            <div class="direct-success-msg">
                <i class="fas fa-clock" style="color: #f39c12;"></i>
                <h3>Approval Pending...</h3>
                <p style="margin-top:10px; color:#555; font-size:0.95rem;">
                   Thank you <strong>${name}</strong>! Your direct purchase request for premium goods is logged. Our backend kitchen validation desk is reviewing the queue context details right now.
                </p>
            </div>
        `;
        
        // Wipe local structural cart count management indexes data references safely
        cart = [];
        cartCount.innerText = '0';
        cartFooterActions.innerHTML = ''; // Hide form controls elements
    });

    document.getElementById('cancel-direct-form').addEventListener('click', resetCartFooterLayout);
});

// Initialization display metrics tracking setup variables
updateCartUI();