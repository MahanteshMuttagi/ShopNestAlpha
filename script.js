let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart count on load
document.addEventListener("DOMContentLoaded", () => {
    let count = document.getElementById("cart-count");
    if (count) {
        count.innerText = cart.length;
    }
});

// Add to cart
function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    document.getElementById("cart-count").innerText = cart.length;
}

// Toggle description
function toggleDescription(id) {
    let desc = document.getElementById(id);

    if (desc.classList.contains("hidden")) {
        desc.classList.remove("hidden");
    } else {
        desc.classList.add("hidden");
    }
}