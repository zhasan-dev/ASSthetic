// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
// Hero Section JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Smooth scrolling for "See Collection" button
    const seeCollectionBtn = document.querySelector('.hero-content button');
    seeCollectionBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const collectionSection = document.querySelector('#collection');
        collectionSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });

    // 2. Typewriter animation for tagline
    const tagline = document.querySelector('.hero-content p');
    const originalText = tagline.textContent;
    tagline.textContent = '';
    
    let i = 0;
    function typeWriter() {
        if (i < originalText.length) {
            tagline.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 50); // Speed of typing
        }
    }
    
    // Start typewriter after 1 second
    setTimeout(typeWriter, 1000);

    // 3. Fade-in animation for hero content
    const heroTitle = document.querySelector('.hero-content h1');
    const heroButton = document.querySelector('.hero-content button');
    
    // Initially hide elements
    heroTitle.style.opacity = '0';
    tagline.style.opacity = '0';
    heroButton.style.opacity = '0';
    
    // Fade in title immediately
    setTimeout(() => {
        heroTitle.style.transition = 'opacity 1s ease';
        heroTitle.style.opacity = '1';
    }, 500);
    
    // Fade in tagline after typewriter starts
    setTimeout(() => {
        tagline.style.transition = 'opacity 0.5s ease';
        tagline.style.opacity = '1';
    }, 1000);
    
    // Fade in button last
    setTimeout(() => {
        heroButton.style.transition = 'opacity 1s ease, transform 0.3s ease';
        heroButton.style.opacity = '1';
    }, 3000);

    // 4. Button hover effects with JavaScript
    seeCollectionBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-6px) scale(1.08)';
        this.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.5)';
    });
    
    seeCollectionBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(-4px) scale(1.05)';
        this.style.boxShadow = '0 10px 28px rgba(0, 0, 0, 0.4)';
    });
});
// Select elements
const popup = document.getElementById("product-popup");
const popupImg = document.getElementById("popup-image");
const popupTitle = document.getElementById("popup-title");
const popupDesc = document.getElementById("popup-description");
const popupPrice = document.getElementById("popup-price");
const closeBtn = document.querySelector(".close");

// Open popup with product data
document.querySelectorAll(".view-details").forEach(btn => {
  btn.addEventListener("click", () => {
    popupImg.src = btn.dataset.image;
    popupTitle.textContent = btn.dataset.title;
    popupDesc.textContent = btn.dataset.description;
    popupPrice.textContent = btn.dataset.price;
    popup.style.display = "block";
  });
});

// Close popup
closeBtn.onclick = () => popup.style.display = "none";
window.onclick = (e) => { if (e.target === popup) popup.style.display = "none"; }

// Add to cart (frontend only for now)
document.getElementById("add-to-cart").addEventListener("click", () => {
  alert("Login required to add items to cart!");
});
