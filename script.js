let cart = [];
const CartPanel = document.getElementById("CartPanel");
document.querySelectorAll(".food-card:not(.demo-card)").forEach(card => {
    const addButton = card.querySelector(".add-to-cart");
    const nameElement = card.querySelector("h3");
    const priceElement = card.querySelector("h4");
    const quantityDisplay = card.querySelector(".quantity");

    const plusButton = card.querySelector(".plus");
    const minusButton = card.querySelector(".minus");
    plusButton.addEventListener("click", () => {
        let quantity = 
        Number(quantityDisplay.textContent);
        quantityDisplay.textContent= quantity + 1;
    });
    minusButton.addEventListener("click", () => {
        let quantity = 
        Number(quantityDisplay.textContent);
        if(quantity > 1){
            quantityDisplay.textContent = quantity + 1
        }
    });
    addButton.addEventListener("click", () => {
        const foodName = nameElement.textContent.trim();
        const foodPrice = Number(
            priceElement.textContent.replace(/[^\d]/g, "")
        );
        const foodImage = card.querySelector("img").src;
        const selectedQuantity = Number(
            quantityDisplay.textContent
        );
        const existingItem = cart.find(
            item => item.name === foodName
        );
        if (existingItem) {
            existingItem.quantity += selectedQuantity;
        } else {
            cart.push({
                name: foodName,
                price: foodPrice,
                quantity: selectedQuantity,
                image:foodImage
            });
        }
        quantityDisplay.textContent = 1;
        console.log(cart);
        displayCart();
        CartPanel.classList.add("active");
    });
});
function displayCart() {
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        cartItems.innerHTML += `
    <div class="cart-item">
        <div class="cart-product">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-product-info">
                <h4>${item.name}</h4>
                <p>₦${item.price.toLocaleString()}</p>
            </div>
        </div>
        <div class="cart-actions">
            <div class="cart-quantity">
                <button onclick="changeCartQuantity(${index}, -1)">−</button>
                <span>${item.quantity}</span>
                <button onclick="changeCartQuantity(${index}, 1)">+</button>
            </div>
            <button class="remove-btn"
                onclick="removeCartItem(${index})">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    </div>`;
   });
    cartTotal.textContent = total.toLocaleString();
    updateCreamyPastaDemo();
    document.getElementById("floatingCartCount").textContent =
    cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cartCount").textContent =
    cart.reduce((sum, item,) => sum + item.quantity, 0)
    document.getElementById("floatingCartTotal").textContent =
     total.toLocaleString();
}
    document.getElementById("cartIcon").
    addEventListener("click", () => {
        CartPanel.classList.add("active")
    });
function updateCreamyPastaDemo() {
    const creamyPastaInCart = cart.some(
        item => item.name.toLowerCase() === "creamy pasta"
    );
    const notification = document.querySelector(
        ".demo-card .added-notification"
    );
    const demoButton = document.querySelector(
        ".demo-card .added-button"
    );
    if (!notification || !demoButton) return;
    if (creamyPastaInCart) {
        notification.style.display = "inline-flex";
        demoButton.innerHTML =
            '<i class="fa-solid fa-check"></i> Added';
    } else {
        notification.style.display = "none";
        demoButton.textContent = "Add to Cart";
    }
}
function changeCartQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    displayCart();
}
function removeCartItem(index) {
    cart.splice(index, 1);
    displayCart();
}
const CloseCartButton = document.getElementById("CloseCart");
if (CloseCartButton) {
    CloseCartButton.addEventListener("click", () => {
        CartPanel.classList.remove("active");
    });
}
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutSection = document.getElementById("checkoutSection");
checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    CartPanel.classList.remove("active");
    checkoutSection.style.display = "block";
});
const placeOrderBtn = document.getElementById("placeOrderBtn");
placeOrderBtn.addEventListener("click", () => {
    const customerName = document.getElementById("customerName").value.trim();
    const customerPhone = document.getElementById("customerPhone").value.trim();
    const customerAddress = document.getElementById("customerAddress").value.trim();
    if (!customerName || !customerPhone || !customerAddress) {
        alert("Please fill in all your details.");
        return;
    }
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    let orderMessage = `NEW FRESH BITES ORDER
Customer Name: ${customerName}
Phone Number: ${customerPhone}
Delivery Address: ${customerAddress}
ORDER DETAILS:
`;
    let total = 0;
    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        orderMessage += `
${item.name}
Quantity: ${item.quantity}
Price: ₦${item.price.toLocaleString()}
Subtotal: ₦${subtotal.toLocaleString()}
`;
    });
    orderMessage += `
TOTAL: ₦${total.toLocaleString()}
Thank you for choosing Fresh Bites!`;
    const whatsappNumber = "2348148293829";
    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(orderMessage)}`;

    window.open(whatsappURL, "_blank");
    document.getElementById("confirmOrderBtn").style.display = "block"
});
const confirmOrderBtn = document.getElementById("confirmOrderBtn");
confirmOrderBtn.addEventListener("click", () => {
    cart = [];
    displayCart();
    document.querySelectorAll(".food-card .quantity").forEach(quantity => {
        quantity.textContent = 1;
    });
    document.getElementById("customerName").value = "";
    document.getElementById("customerPhone").value = "";
    document.getElementById("customerAddress").value = "";

    checkoutSection.style.display = "none";
    document.getElementById("checkoutBackdrop").style.display ="none";
    confirmOrderBtn.style.display = "none";
    alert("Thank you! Your order details have been cleared. Fresh Bites is ready for a new order.");
});
const closeCheckout = document.getElementById("closeCheckout");
const checkoutBackdrop = document.getElementById("checkoutBackdrop");

closeCheckout.addEventListener("click", () => {
    checkoutSection.style.display = "none";
    checkoutBackdrop.style.display = "none";
});
const menuToggle = document.getElementById("menuToggle");
const navbarLink = document.querySelector(".navbar-link");

menuToggle.addEventListener("click", () => {
    navbarLink.classList.toggle("active");

    if (navbarLink.classList.contains("active")) {
        menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
});
navbarLink.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navbarLink.classList.remove("active");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});