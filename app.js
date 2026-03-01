// Z&Z Mart - Interactive Elements

document.addEventListener('DOMContentLoaded', () => {

    // 1. Navigation Scroll Effect (Glassmorphism triggered on scroll)
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu-overlay');
    const closeMenu = document.querySelector('.close-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

    hamburger.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
    });

    const closeMobileMenu = () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    };

    closeMenu.addEventListener('click', closeMobileMenu);

    // Close menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // 3. Interactive Cart Counter (Using Event Delegation for Dynamically Added Products)
    const cartCountElement = document.querySelector('.cart-count');
    let currentCount = 0;

    document.body.addEventListener('click', function (e) {
        const btn = e.target.closest('.add-to-cart-btn');
        if (btn) {
            e.preventDefault();

            // Increment count
            currentCount++;
            cartCountElement.textContent = currentCount;

            // Add a small bounce animation to the cart icon
            const cartIcon = document.querySelector('.cart-icon');
            cartIcon.style.transform = 'scale(1.2)';
            setTimeout(() => {
                cartIcon.style.transform = 'scale(1)';
            }, 200);

            // Change button temporarily to show success
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i>';
            btn.style.background = 'var(--primary-color)';
            btn.style.color = 'white';

            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.style.background = '';
                btn.style.color = '';
            }, 1000);
        }
    });

    // 4. Generate 100 Products Dynamically
    const allProductsGrid = document.getElementById('all-products-grid');
    if (allProductsGrid) {
        const productCategories = ['Electronics', 'Clothing', 'Fresh Produce', 'Household', 'Beauty', 'Sports'];
        const productAdjectives = ['Premium', 'Organic', 'Advanced', 'Classic', 'Modern', 'Eco-friendly', 'Smart', 'Luxury', 'Pro', 'Ultra'];
        const productNouns = ['Watch', 'Shoes', 'Avocados', 'Mug', 'Headphones', 'Jacket', 'Apples', 'Blender', 'Laptop', 'T-Shirt', 'Camera', 'Backpack'];

        let productsHTML = '';
        for (let i = 1; i <= 100; i++) {
            const randomCategory = productCategories[Math.floor(Math.random() * productCategories.length)];
            const randomAdjective = productAdjectives[Math.floor(Math.random() * productAdjectives.length)];
            const randomNoun = productNouns[Math.floor(Math.random() * productNouns.length)];
            const price = (Math.random() * 100 + 5).toFixed(2);
            // Use picsum for varied real images
            const imageUrl = `https://picsum.photos/seed/${i + 50}/600/600`;
            const ratingQty = Math.floor(Math.random() * 500) + 10;

            // Randomly assign a badge
            let badgeHtml = '';
            const randomBadge = Math.random();
            if (randomBadge > 0.85) {
                badgeHtml = `<div class="product-badge">Sale</div>`;
            } else if (randomBadge > 0.7) {
                badgeHtml = `<div class="product-badge new-badge">New</div>`;
            }

            productsHTML += `
            <div class="product-card">
                ${badgeHtml}
                <div class="product-img-container">
                    <img src="${imageUrl}" alt="${randomAdjective} ${randomNoun}" loading="lazy">
                    <div class="product-actions">
                        <button class="action-btn"><i class="far fa-heart"></i></button>
                        <button class="action-btn"><i class="fas fa-eye"></i></button>
                    </div>
                </div>
                <div class="product-info">
                    <span class="product-category">${randomCategory}</span>
                    <h4 class="product-title">${randomAdjective} ${randomNoun}</h4>
                    <div class="product-rating">
                        <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star-half-alt"></i>
                        <span>(${ratingQty})</span>
                    </div>
                    <div class="product-bottom">
                        <div class="product-price">
                            <span class="current-price">$${price}</span>
                        </div>
                        <button class="add-to-cart-btn"><i class="fas fa-cart-plus"></i></button>
                    </div>
                </div>
            </div>`;
        }
        allProductsGrid.innerHTML = productsHTML;
    }

    // 5. Smooth Scrolling for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = document.querySelector('header').offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

});
