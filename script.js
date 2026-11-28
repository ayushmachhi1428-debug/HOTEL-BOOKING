
/* ==========================================
   SHOP EASE ONLINE STORE
   PRACTICAL 4 - JAVASCRIPT
   ========================================== */

// ==========================================
// 1. GET HTML ELEMENTS
// ==========================================

const products = document.querySelectorAll(".product");

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");

const clearCartBtn = document.getElementById("clearCart");
const themeBtn = document.getElementById("themeBtn");
const statusMessage = document.getElementById("statusMessage");

// Shopping cart array
let cart = [];


// ==========================================
// 2. ADD PRODUCTS TO CART
// ==========================================

products.forEach((product) => {

    const addButton = product.querySelector("button");

    addButton.addEventListener("click", function () {

        const productName =
            product.querySelector("h3").textContent;

        const productPrice =
            Number(
                product.querySelector(".price")
                .textContent.replace(/[^\d.]/g, "")
            );

        // Check whether product already exists
        const existingProduct = cart.find(
            item => item.name === productName
        );

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                name: productName,
                price: productPrice,
                quantity: 1
            });

        }

        updateCart();

        showMessage(productName + " added to cart successfully!");

    });

});


// ==========================================
// 3. DISPLAY SHOPPING CART
// ==========================================

function updateCart() {

    cartItems.innerHTML = "";

    let totalItems = 0;
    let total = 0;

    cart.forEach((item, index) => {

        totalItems += item.quantity;

        total += item.price * item.quantity;

        const li = document.createElement("li");

        li.style.padding = "12px";
        li.style.margin = "8px 0";
        li.style.borderBottom = "1px solid #ccc";

        const itemText = document.createElement("span");

        itemText.textContent =
            item.name + " - ₹" + item.price.toLocaleString("en-IN") +
            " × " + item.quantity;

        li.appendChild(itemText);

        // Increase quantity button
        const plusBtn = document.createElement("button");

        plusBtn.textContent = "+";

        plusBtn.addEventListener("click", function () {

            item.quantity++;

            updateCart();

        });

        li.appendChild(plusBtn);

        // Decrease quantity button
        const minusBtn = document.createElement("button");

        minusBtn.textContent = "-";

        minusBtn.addEventListener("click", function () {

            item.quantity--;

            if (item.quantity <= 0) {

                cart.splice(index, 1);

            }

            updateCart();

        });

        li.appendChild(minusBtn);

        // Remove product button
        const removeBtn = document.createElement("button");

        removeBtn.textContent = "Remove";

        removeBtn.addEventListener("click", function () {

            cart.splice(index, 1);

            updateCart();

            showMessage(item.name + " removed from cart.");

        });

        li.appendChild(removeBtn);

        cartItems.appendChild(li);

    });

    // Update total items
    cartCount.textContent =
        "Total Items: " + totalItems;

    // Update total price
    totalPrice.textContent =
        "Total Price: ₹" + total.toLocaleString("en-IN");

}


// ==========================================
// 4. CLEAR SHOPPING CART
// ==========================================

clearCartBtn.addEventListener("click", function () {

    cart = [];

    updateCart();

    showMessage("Shopping cart cleared successfully!");

});


// ==========================================
// 5. DARK MODE / LIGHT MODE
// ==========================================

function updateThemeButton() {

    if (document.body.classList.contains("dark-mode")) {

        themeBtn.textContent = "☀️ Light Mode";

    } else {

        themeBtn.textContent = "🌙 Dark Mode";

    }

}

// Load saved theme
if (localStorage.getItem("shopEaseTheme") === "dark") {

    document.body.classList.add("dark-mode");

}

updateThemeButton();

// Change theme
themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const isDark =
        document.body.classList.contains("dark-mode");

    localStorage.setItem(
        "shopEaseTheme",
        isDark ? "dark" : "light"
    );

    updateThemeButton();

    showMessage(
        isDark
        ? "Dark mode enabled!"
        : "Light mode enabled!"
    );

});


// ==========================================
// 6. DISPLAY STATUS MESSAGES
// ==========================================

function showMessage(message) {

    statusMessage.textContent = message;

    statusMessage.style.color = "#16a34a";

    statusMessage.style.fontWeight = "bold";

}


// ==========================================
// 7. INITIAL CART DISPLAY
// ==========================================

updateCart();

