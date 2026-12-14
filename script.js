const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2299,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1899,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Backpack",
        price: 999,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },
    {
        id: 5,
        name: "Camera",
        price: 4999,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    },
    {
        id: 6,
        name: "Sunglasses",
        price: 799,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 7,
        name: "Travel Bottle",
        price: 499,
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500"
    },
    {
        id: 8,
        name: "Laptop",
        price: 54999,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
    }
];

// Cart Array
let cart = [];

// HTML Elements
const productContainer =
    document.getElementById("productContainer");

const cartContainer =
    document.getElementById("cartContainer");

const cartCount =
    document.getElementById("cartCount");

const cartItems =
    document.getElementById("cartItems");

const subtotal =
    document.getElementById("subtotal");

const delivery =
    document.getElementById("delivery");

const total =
    document.getElementById("total");

const checkoutBtn =
    document.getElementById("checkoutBtn");

// Format Price
function formatPrice(price) {
    return "₹" + price.toLocaleString("en-IN");
}

// Display Products
function displayProducts() {

    productContainer.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">
            </div>

            <div class="product-info">
                <h3>${product.name}</h3>

                <p>${formatPrice(product.price)}</p>

                <button class="add-btn"
                    onclick="addToCart(${product.id})">
                    + Add to Cart
                </button>
            </div>
        `;

        productContainer.appendChild(card);

    });

}

// Add to Cart
function addToCart(productId) {

    const product = products.find(
        item => item.id === productId
    );

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    displayCart();

}

// Display Cart
function displayCart() {

    cartContainer.innerHTML = "";

    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div class="empty-cart">
                <div>🛒</div>
                <h3>Your cart is empty!</h3>
                <p>Add some products to get started.</p>
            </div>
        `;

    }

    cart.forEach(item => {

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">
                <h3>${item.name}</h3>

                <p>${formatPrice(item.price)}</p>

                <div class="quantity">

                    <button onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                </div>
            </div>

            <button class="remove-btn"
                onclick="removeItem(${item.id})">
                Remove
            </button>
        `;

        cartContainer.appendChild(cartItem);

    });

    updateSummary();

}

// Change Quantity
function changeQuantity(productId, change) {

    const item = cart.find(
        product => product.id === productId
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeItem(productId);
    } else {
        displayCart();
    }

}

// Remove Item
function removeItem(productId) {

    cart = cart.filter(
        item => item.id !== productId
    );

    displayCart();

}

// Update Cart Summary
function updateSummary() {

    const itemCount = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const subTotalAmount = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const deliveryCharge =
        subTotalAmount === 0 ? 0 :
        subTotalAmount >= 2000 ? 0 : 50;

    const totalAmount =
        subTotalAmount + deliveryCharge;

    cartCount.textContent = itemCount;

    cartItems.textContent =
        `${itemCount} Items`;

    subtotal.textContent =
        formatPrice(subTotalAmount);

    delivery.textContent =
        deliveryCharge === 0 && subTotalAmount > 0
            ? "FREE"
            : formatPrice(deliveryCharge);

    total.textContent =
        formatPrice(totalAmount);

}

// Checkout
checkoutBtn.addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty! Please add products.");
        return;
    }

    alert(
        "Order placed successfully! 🎉\n" +
        "Total Amount: " + total.textContent
    );

    cart = [];

    displayCart();

});

// Start Website
displayProducts();
displayCart();
