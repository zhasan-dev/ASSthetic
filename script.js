document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     NAVIGATION SMOOTH SCROLL
  ========================== */

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      target?.scrollIntoView({ behavior: "smooth" });
    });
  });

  document.querySelector(".hero-content button")
    ?.addEventListener("click", e => {
      e.preventDefault();
      document.querySelector("#collection")
        ?.scrollIntoView({ behavior: "smooth" });
    });

  /* =========================
     HERO ANIMATION + TYPEWRITER
  ========================== */

  const heroTitle = document.querySelector(".hero-content h1");
  const heroText = document.querySelector(".hero-content p");
  const heroBtn = document.querySelector(".hero-content button");

  if (heroTitle && heroText && heroBtn) {
    heroTitle.style.opacity = "0";
    heroText.style.opacity = "0";
    heroBtn.style.opacity = "0";

    setTimeout(() => {
      heroTitle.style.transition = "opacity 1.2s ease";
      heroTitle.style.opacity = "1";
    }, 300);

    const fullText = heroText.textContent;
    heroText.textContent = "";
    heroText.style.opacity = "1";

    let i = 0;
    function typeWriter() {
      if (i < fullText.length) {
        heroText.textContent += fullText.charAt(i);
        i++;
        setTimeout(typeWriter, 40);
      }
    }

    setTimeout(typeWriter, 900);

    setTimeout(() => {
      heroBtn.style.transition = "opacity 1s ease, transform 0.3s ease";
      heroBtn.style.opacity = "1";
    }, 2000);
  }

  /* =========================
   AUTH MESSAGE HELPER
========================= */
const authMessage = document.getElementById("auth-message");

function showMessage(msg, isError = false) {
  if (!authMessage) return;
  authMessage.textContent = msg;
  authMessage.style.color = isError ? "red" : "green";
}

/* =========================
   LOGIN
========================= */
const loginForm = document.getElementById("login-form");

loginForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = loginForm.email.value;
  const password = loginForm.password.value;

  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      showMessage(data.message || "Login failed", true);
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    showMessage("Login successful 🎉");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);

  } catch (err) {
    showMessage("Server error. Try again.", true);
  }
});

/* =========================
   SIGN UP
========================= */
const signupForm = document.getElementById("signup-form");

signupForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const { name, email, phone, password, confirmPassword } = signupForm;

  if (password.value !== confirmPassword.value) {
    showMessage("Passwords do not match", true);
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name.value,
        email: email.value,
        phone: phone.value,
        password: password.value
      })
    });

    const data = await res.json();

    if (!res.ok) {
      showMessage(data.message || "Signup failed", true);
      return;
    }

    showMessage("Account created. Please login 🙌");
    signupForm.reset();

  } catch (err) {
    showMessage("Server error. Try again.", true);
  }
});


  /* =========================
     AUTH STATE (SAFE CHECK)
  ========================== */

const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user"));

if (token && user) {
  console.log("✅ User logged in:", user.email);

  if (user.role === "admin") {
    console.log("👑 Admin logged in");
    // later: show admin UI
  }
}


  /* =========================
     FETCH PRODUCTS (HOMEPAGE)
  ========================== */

  const productGrid = document.querySelector(".product-grid");
  if (!productGrid) return;

  fetch("http://localhost:5000/api/products")
    .then(res => res.json())
    .then(products => {
      productGrid.innerHTML = "";

      products.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
          <div class="product-image">
            <img src="${product.image || 'https://via.placeholder.com/300'}" 
                 alt="${product.name}">
          </div>
          <h3>${product.name}</h3>
          <p>₹${product.price}</p>
          <button class="view-details">View Details</button>
        `;

        card.querySelector(".view-details")
          .addEventListener("click", () => {
            window.location.href = 
              `product.html?id=${product._id}`;
          });

        productGrid.appendChild(card);
      });
    })
    .catch(err => console.error("❌ Product fetch failed:", err));

});
