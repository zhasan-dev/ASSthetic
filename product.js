document.addEventListener("DOMContentLoaded", () => {

  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");

  if (!productId) {
    alert("Product not found");
    return;
  }

  /* =========================
     FETCH PRODUCT BY ID
  ========================== */

  fetch(`http://localhost:5000/api/products/${productId}`)
    .then(res => {
      if (!res.ok) throw new Error("Product not found");
      return res.json();
    })
    .then(product => {
      document.getElementById("product-name").textContent = product.name;
      document.getElementById("product-category").textContent = product.category;
      document.getElementById("product-price").textContent = `₹${product.price}`;

      // image fallback-safe
      const img = document.getElementById("product-image");
      img.src = product.image || "https://via.placeholder.com/400";
      img.alt = product.name;
    })
    .catch(err => {
      console.error("❌ Product load error:", err);
      alert("Failed to load product");
    });

  /* =========================
     ADD TO CART (LOGIN CHECK)
  ========================== */

  const addToCartBtn = document.getElementById("add-to-cart");
  addToCartBtn?.addEventListener("click", () => {
    if (!localStorage.getItem("user")) {
      alert("Please login first");
      return;
    }

    console.log("✅ Added to cart:", productId);
    // later: POST /api/cart
  });

});
