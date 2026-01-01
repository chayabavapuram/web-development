const API_BASE = "http://localhost:5000";

let products = [];
let filteredProducts = [];
let cart = [];
let currentUser = null;
let currentCategory = "all";
let currentSearch = "";

// Run when page loads
document.addEventListener("DOMContentLoaded", () => {
  checkLoggedInUser();
  attachLogout();
  fetchProducts();
  setupCategorySidebar();
  setupSearch();
  setupCheckoutButton();
  setupAddressSaving();
  setupOrderTracking();
  loadSavedAddresses();
});

// Check if user is logged in (from localStorage)
function checkLoggedInUser() {
  const userJson = localStorage.getItem("supermarketUser");
  if (!userJson) {
    window.location.href = "login.html";
    return;
  }

  currentUser = JSON.parse(userJson);
  const nameSpan = document.getElementById("user-name");
  const nameInput = document.getElementById("cust-name");

  if (currentUser && currentUser.name) {
    nameSpan.textContent = currentUser.name;
    if (nameInput) nameInput.value = currentUser.name;
  }
}

// Logout
function attachLogout() {
  const logoutBtn = document.getElementById("logout-btn");
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("supermarketUser");
    window.location.href = "login.html";
  });
}

function fetchProducts() {
  fetch(`${API_BASE}/api/products`)
    .then((res) => res.json())
    .then((data) => {
      products = data;
      applyFilters();
    })
    .catch((err) => {
      console.error("Error fetching products:", err);
      document.getElementById("products-container").innerText =
        "Failed to load products. Is backend running?";
    });
}

// ---------- CATEGORY SIDEBAR ----------
function setupCategorySidebar() {
  const categoryList = document.getElementById("category-list");
  categoryList.addEventListener("click", (e) => {
    if (e.target && e.target.tagName === "LI") {
      const category = e.target.getAttribute("data-category");
      currentCategory = category;

      // highlight active
      Array.from(categoryList.children).forEach((li) =>
        li.classList.remove("active")
      );
      e.target.classList.add("active");

      applyFilters();
    }
  });
}

// ---------- SEARCH ----------
function setupSearch() {
  const searchInput = document.getElementById("search-input");
  const searchBtn = document.getElementById("search-btn");
  const clearBtn = document.getElementById("clear-search-btn");

  searchBtn.addEventListener("click", () => {
    currentSearch = searchInput.value.trim().toLowerCase();
    applyFilters();
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    currentSearch = "";
    applyFilters();
  });

  // Enter key triggers search
  searchInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
      currentSearch = searchInput.value.trim().toLowerCase();
      applyFilters();
    }
  });
}

// ---------- FILTERING ----------
function applyFilters() {
  filteredProducts = products.filter((p) => {
    const matchCategory =
      currentCategory === "all" || p.category === currentCategory;

    const matchSearch =
      !currentSearch ||
      p.name.toLowerCase().includes(currentSearch) ||
      (p.brand && p.brand.toLowerCase().includes(currentSearch));

    return matchCategory && matchSearch;
  });

  renderProducts();
}

// ---------- RENDER PRODUCTS ----------
function renderProducts() {
  const container = document.getElementById("products-container");
  container.innerHTML = "";

  filteredProducts.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
        <div class="product-badge">${product.category}</div>
        <img src="${product.imageUrl}" alt="${product.name}" class="product-image" />
        <h3>${product.name}</h3>
        <p class="brand">${product.brand}</p>
        <p class="price">₹${product.price}</p>
        <button onclick="addToCart('${product._id}')" class="primary-btn small">
            Add to Cart
        </button>
    `;

    container.appendChild(card);
  });
}

// ---------- CART ----------
function addToCart(productId) {
  const product = products.find((p) => p._id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.product._id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ product, quantity: 1 });
  }

  renderCart();
}

function renderCart() {
  const list = document.getElementById("cart-items");
  const countSpan = document.getElementById("cart-count");
  const totalSpan = document.getElementById("cart-total");

  list.innerHTML = "";
  let total = 0;
  let totalItems = 0;

  cart.forEach((item) => {
    const li = document.createElement("li");
    const itemTotal = item.product.price * item.quantity;
    total += itemTotal;
    totalItems += item.quantity;

    li.innerHTML = `
        <div>
            <strong>${item.product.name}</strong>
            <div class="cart-qty">
                Qty: 
                <button class="qty-btn" onclick="changeQty('${item.product._id}', -1)">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="changeQty('${item.product._id}', 1)">+</button>
            </div>
        </div>
        <span>₹${itemTotal}</span>
    `;

    list.appendChild(li);
  });

  countSpan.textContent = totalItems;
  totalSpan.textContent = total;
}

function changeQty(productId, delta) {
  const item = cart.find((c) => c.product._id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter((c) => c.product._id !== productId);
  }

  renderCart();
}

// ---------- ADDRESS SAVING ----------
function setupAddressSaving() {
  const addBtn = document.getElementById("add-address-btn");
  const addressInput = document.getElementById("cust-address");

  addBtn.addEventListener("click", () => {
    const addr = addressInput.value.trim();
    if (!addr) return;

    let saved = JSON.parse(localStorage.getItem("supermarketAddresses") || "[]");
    saved.push(addr);
    localStorage.setItem("supermarketAddresses", JSON.stringify(saved));

    addressInput.value = "";
    loadSavedAddresses();
    alert("Address saved!");
  });
}

function loadSavedAddresses() {
  const select = document.getElementById("address-select");
  const addressInput = document.getElementById("cust-address");
  select.innerHTML = `<option value="">-- Select saved address --</option>`;

  let saved = JSON.parse(localStorage.getItem("supermarketAddresses") || "[]");
  saved.forEach((addr, index) => {
    const opt = document.createElement("option");
    opt.value = addr;
    opt.textContent = `Address ${index + 1}`;
    select.appendChild(opt);
  });

  select.addEventListener("change", () => {
    if (select.value) {
      addressInput.value = select.value;
    }
  });
}

// ---------- CHECKOUT / PAYMENT ----------
function setupCheckoutButton() {
  const btn = document.getElementById("checkout-btn");
  const message = document.getElementById("message");

  btn.addEventListener("click", () => {
    if (cart.length === 0) {
      message.style.color = "red";
      message.textContent = "Your cart is empty!";
      return;
    }

    const name = document.getElementById("cust-name").value.trim();
    const address = document.getElementById("cust-address").value.trim();
    const paymentMode = document.getElementById("payment-method").value;

    if (!name) {
      message.style.color = "red";
      message.textContent = "Please enter your name.";
      return;
    }

    if (!address) {
      message.style.color = "red";
      message.textContent = "Please enter your delivery address.";
      return;
    }

    if (!paymentMode) {
      message.style.color = "red";
      message.textContent = "Please select a payment method.";
      return;
    }

    const order = {
      items: cart.map((c) => ({
        productId: c.product._id,
        quantity: c.quantity,
      })),
      user: {
        name: name,
        email: currentUser.email,
      },
      address,
      paymentMode,
    };

    message.style.color = "#333";
    message.textContent = "Placing your order...";

    fetch(`${API_BASE}/api/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(order),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          message.style.color = "red";
          message.textContent = data.error;
          return;
        }

        message.style.color = "green";
        message.textContent =
          "Order placed successfully! Order ID: " +
          data.orderId +
          " • Payment: " +
          paymentMode;
        cart = [];
        renderCart();
      })
      .catch((err) => {
        console.error("Error placing order:", err);
        message.style.color = "red";
        message.textContent = "Failed to place order.";
      });
  });
}

// ---------- ORDER TRACKING ----------
function setupOrderTracking() {
  const btn = document.getElementById("load-orders-btn");
  const listDiv = document.getElementById("orders-list");

  btn.addEventListener("click", () => {
    listDiv.innerHTML = "Loading your orders...";
    fetch(`${API_BASE}/api/orders?email=${encodeURIComponent(currentUser.email)}`)
      .then((res) => res.json())
      .then((orders) => {
        if (!orders.length) {
          listDiv.innerHTML = "<p>No orders found yet.</p>";
          return;
        }

        const html = orders
          .map((o) => {
            const date = new Date(o.createdAt);
            const itemsText = o.items
              .map((it) => {
                const prod = products.find((p) => p._id === it.productId);
                return `${prod ? prod.name : "Item"} x ${it.quantity}`;
              })
              .join(", ");

            return `
              <div class="order-card">
                <p><strong>Order ID:</strong> ${o.orderId}</p>
                <p><strong>Status:</strong> ${o.status}</p>
                <p><strong>Payment:</strong> ${o.paymentMode}</p>
                <p><strong>Total:</strong> ₹${o.totalAmount}</p>
                <p><strong>Date:</strong> ${date.toLocaleString()}</p>
                <p><strong>Items:</strong> ${itemsText}</p>
              </div>
            `;
          })
          .join("");

        listDiv.innerHTML = html;
      })
      .catch((err) => {
        console.error("Error loading orders:", err);
        listDiv.innerHTML = "<p>Failed to load orders.</p>";
      });
  });
}
