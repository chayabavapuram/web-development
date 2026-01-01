const API_BASE = "http://localhost:5000";

const loginTab = document.getElementById("login-tab");
const signupTab = document.getElementById("signup-tab");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const authMessage = document.getElementById("auth-message");

// Switch tabs (Login / Sign Up)
loginTab.addEventListener("click", () => {
  loginTab.classList.add("active");
  signupTab.classList.remove("active");
  loginForm.classList.remove("hidden");
  signupForm.classList.add("hidden");
  authMessage.textContent = "";
});

signupTab.addEventListener("click", () => {
  signupTab.classList.add("active");
  loginTab.classList.remove("active");
  signupForm.classList.remove("hidden");
  loginForm.classList.add("hidden");
  authMessage.textContent = "";
});

// Handle Login
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value.trim();

  authMessage.textContent = "Logging in...";
  authMessage.style.color = "#333";

  fetch(`${API_BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })
    .then((res) => res.json().then((data) => ({ status: res.status, data })))
    .then(({ status, data }) => {
      if (status !== 200) {
        authMessage.textContent = data.error || "Login failed";
        authMessage.style.color = "red";
        return;
      }

      // Save user in localStorage
      localStorage.setItem("supermarketUser", JSON.stringify(data.user));
      authMessage.textContent = "Login successful! Redirecting...";
      authMessage.style.color = "green";

      setTimeout(() => {
        window.location.href = "index.html";
      }, 800);
    })
    .catch((err) => {
      console.error("Login error:", err);
      authMessage.textContent = "Something went wrong";
      authMessage.style.color = "red";
    });
});

// Handle Sign Up
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim();
  const password = document.getElementById("signup-password").value.trim();

  authMessage.textContent = "Creating account...";
  authMessage.style.color = "#333";

  fetch(`${API_BASE}/api/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  })
    .then((res) => res.json().then((data) => ({ status: res.status, data })))
    .then(({ status, data }) => {
      if (status !== 200) {
        authMessage.textContent = data.error || "Signup failed";
        authMessage.style.color = "red";
        return;
      }

      // Auto login after signup
      localStorage.setItem("supermarketUser", JSON.stringify(data.user));
      authMessage.textContent = "Account created! Redirecting...";
      authMessage.style.color = "green";

      setTimeout(() => {
        window.location.href = "index.html";
      }, 800);
    })
    .catch((err) => {
      console.error("Signup error:", err);
      authMessage.textContent = "Something went wrong";
      authMessage.style.color = "red";
    });
});
