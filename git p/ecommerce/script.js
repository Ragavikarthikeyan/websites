// ========= GLOBAL CART HANDLER =========
let cart = JSON.parse(localStorage.getItem("cart") || "[]");

// Update Cart Count Badge
function updateCartCount() {
    let count = cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById("cart-count");
    if (badge) badge.innerText = count;
}
updateCartCount();

// Add to cart
function addToCart(id, name, price, img) {
    const existing = cart.find(p => p.id === id);
    if (existing) existing.qty++;
    else cart.push({ id, name, price, img, qty: 1 });

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Added to Cart!");
}

// Remove from cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
    updateCartCount();
}

// Load cart page items
function loadCart() {
    const box = document.getElementById("cart-items");
    if (!box) return;

    if (cart.length === 0) {
        box.innerHTML = "<p>No items in cart.</p>";
        return;
    }

    box.innerHTML = "";
    cart.forEach(item => {
        box.innerHTML += `
        <div class="cart-item">
            <img src="${item.img}">
            <div style="flex:1;">
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price}</p>
                <p>Qty: ${item.qty}</p>
            </div>
            <button style="background:#222;" onclick="removeFromCart(${item.id})">
                Remove
            </button>
        </div>`;
    });
}

// Calculate total
function calcTotal() {
    const totalBox = document.getElementById("total-price");
    if (!totalBox) return;

    let total = 0;
    cart.forEach(p => total += p.price * p.qty);

    totalBox.innerText = "₹" + total;
    localStorage.setItem("total", total);
}
