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

  const seeCollectionBtn = document.querySelector(".hero-content button");
  seeCollectionBtn?.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector("#collection")?.scrollIntoView({ behavior: "smooth" });
  });

  /* =========================
     HERO ANIMATION (FIXED)
  ========================== */

  const heroTitle = document.querySelector(".hero-content h1");
  const heroText = document.querySelector(".hero-content p");
  const heroBtn = document.querySelector(".hero-content button");

  if (heroTitle && heroText) {
    heroTitle.style.opacity = "0";
    heroText.style.opacity = "0";
    heroBtn.style.opacity = "0";

    setTimeout(() => {
      heroTitle.style.transition = "opacity 1.2s ease";
      heroTitle.style.opacity = "1";
    }, 300);

    // Typewriter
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
     FETCH PRODUCTS (HOMEPAGE ONLY)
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
            <img src="https://via.placeholder.com/300" alt="${product.name}">
          </div>
          <h3>${product.name}</h3>
          <p>₹${product.price}</p>
          <button class="view-details">View Details</button>
        `;

        card.querySelector(".view-details").addEventListener("click", () => {
          window.location.href = `product.html?id=${product._id}`;
        });

        productGrid.appendChild(card);
      });
    })
    .catch(err => console.error("❌ Product fetch failed:", err));

});
