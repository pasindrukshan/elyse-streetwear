// ========== MOBILE NAVIGATION ==========

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
        menuToggle.classList.toggle("active");

        const isOpen = menuToggle.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    const navigationItems = document.querySelectorAll(".nav-links a");
    navigationItems.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        });
    });
}


// ========== CURRENT YEAR IN FOOTER ==========

const currentYear = document.getElementById("current-year");
if (currentYear) {
    currentYear.textContent = `${new Date().getFullYear()} `;
}


// =========================================
// CART HELPERS & GLOBAL BADGE SYNC
// =========================================

const CART_STORAGE_KEY = "elyseCart";

function getCart() {
    try {
        const parsed = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => {
        return sum + (Number(item.quantity) || 0);
    }, 0);

    document.querySelectorAll(".cart-count").forEach((badge) => {
        badge.textContent = totalItems;
    });
}

function formatPrice(price) {
    return `Rs. ${Number(price).toLocaleString("en-US")}`;
}

function showToast(message, actionHref = "", actionLabel = "") {
    const existingToast = document.getElementById("elyse-toast");
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement("div");
    toast.id = "elyse-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");

    Object.assign(toast.style, {
        position: "fixed",
        bottom: "24px",
        right: "24px",
        zIndex: "9999",
        display: "flex",
        alignItems: "center",
        gap: "16px",
        padding: "14px 20px",
        backgroundColor: "#171616",
        color: "#F3EBDD",
        border: "1px solid #D7C5AA",
        fontFamily: "var(--body-font, 'DM Sans', sans-serif)",
        fontSize: "12px",
        letterSpacing: "0.8px",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.25)",
        opacity: "0",
        transform: "translateY(10px)",
        transition: "opacity 0.25s ease, transform 0.25s ease"
    });

    const text = document.createElement("span");
    text.textContent = message;
    toast.appendChild(text);

    if (actionHref && actionLabel) {
        const link = document.createElement("a");
        link.href = actionHref;
        link.textContent = actionLabel;
        Object.assign(link.style, {
            color: "#D7C5AA",
            fontWeight: "600",
            fontSize: "11px",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            borderBottom: "1px solid #D7C5AA",
            paddingBottom: "2px",
            whiteSpace: "nowrap"
        });
        toast.appendChild(link);
    }

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.style.opacity = "1";
        toast.style.transform = "translateY(0)";
    });

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(10px)";
        setTimeout(() => toast.remove(), 250);
    }, 3500);
}

// Sync cart count on initial load and across browser tabs
updateCartCount();
window.addEventListener("storage", (event) => {
    if (event.key === CART_STORAGE_KEY) {
        updateCartCount();
    }
});


/* =================================
   SHOP CATEGORY FILTERING
================================= */

const categoryButtons = document.querySelectorAll(".category-btn");
const shopProducts = document.querySelectorAll(".shop-product-card");

categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedCategory = button.dataset.filter;

        categoryButtons.forEach((btn) => {
            btn.classList.remove("active");
        });
        button.classList.add("active");

        shopProducts.forEach((product) => {
            const productCategory = product.dataset.category;
            if (
                selectedCategory === "all" ||
                selectedCategory === productCategory
            ) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }
        });
    });
});


/* =================================
   SHOP PRODUCT SORTING
================================= */

const sortSelect = document.querySelector("#sort-products");
const shopProductGrid = document.querySelector(".shop-product-grid");

if (sortSelect && shopProductGrid) {
    const originalProducts = [...shopProductGrid.children];

    sortSelect.addEventListener("change", () => {
        const sortValue = sortSelect.value;
        const products = [...shopProductGrid.children];

        if (sortValue === "featured") {
            originalProducts.forEach((product) => {
                shopProductGrid.appendChild(product);
            });
        } else if (sortValue === "low-high") {
            products.sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price));
        } else if (sortValue === "high-low") {
            products.sort((a, b) => Number(b.dataset.price) - Number(a.dataset.price));
        }

        if (sortValue !== "featured") {
            products.forEach((product) => {
                shopProductGrid.appendChild(product);
            });
        }
    });
}


/* =================================
   MEN'S COLLECTION FILTERS & SORT
================================= */

function updateCollectionCount(products, countSelector) {
    const countNumber = document.querySelector(`${countSelector} span`);
    const countLabel = document.querySelector(`${countSelector} p`);
    if (!countNumber) return;

    const visibleCount = [...products].filter(
        (product) => product.style.display !== "none"
    ).length;

    countNumber.textContent = String(visibleCount).padStart(2, "0");

    if (countLabel) {
        countLabel.textContent = visibleCount === 1 ? "PRODUCT" : "PRODUCTS";
    }
}

const menFilterButtons = document.querySelectorAll(".men-filter-btn");
const menProducts = document.querySelectorAll(".men-product-card");

updateCollectionCount(menProducts, ".men-product-count");

menFilterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedCategory = button.dataset.filter;

        menFilterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });
        button.classList.add("active");

        menProducts.forEach((product) => {
            const productCategory = product.dataset.category;
            if (
                selectedCategory === "all" ||
                selectedCategory === productCategory
            ) {
                product.style.display = "";
            } else {
                product.style.display = "none";
            }
        });

        updateCollectionCount(menProducts, ".men-product-count");
    });
});

const menSortSelect = document.querySelector("#men-sort-products");
const menProductGrid = document.querySelector(".men-product-grid");

if (menSortSelect && menProductGrid) {
    const originalMenProducts = [...menProductGrid.children];

    menSortSelect.addEventListener("change", () => {
        const sortValue = menSortSelect.value;
        const products = [...menProductGrid.children];

        if (sortValue === "featured") {
            originalMenProducts.forEach((product) => {
                menProductGrid.appendChild(product);
            });
        } else if (sortValue === "low-high") {
            products.sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price));
        } else if (sortValue === "high-low") {
            products.sort((a, b) => Number(b.dataset.price) - Number(a.dataset.price));
        }

        if (sortValue !== "featured") {
            products.forEach((product) => {
                menProductGrid.appendChild(product);
            });
        }
    });
}


/* =================================
   WOMEN'S COLLECTION FILTERS & SORT
================================= */

const womenFilterButtons = document.querySelectorAll(".women-filter-btn");
const womenProducts = document.querySelectorAll(".women-product-card");

updateCollectionCount(womenProducts, ".women-product-count");

womenFilterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedCategory = button.dataset.filter;

        womenFilterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });
        button.classList.add("active");

        womenProducts.forEach((product) => {
            const productCategory = product.dataset.category;
            if (
                selectedCategory === "all" ||
                selectedCategory === productCategory
            ) {
                product.style.display = "";
            } else {
                product.style.display = "none";
            }
        });

        updateCollectionCount(womenProducts, ".women-product-count");
    });
});

const womenSortSelect = document.querySelector("#women-sort-products");
const womenProductGrid = document.querySelector(".women-product-grid");

if (womenSortSelect && womenProductGrid) {
    const originalWomenProducts = [...womenProductGrid.children];

    womenSortSelect.addEventListener("change", () => {
        const sortValue = womenSortSelect.value;
        const products = [...womenProductGrid.children];

        if (sortValue === "featured") {
            originalWomenProducts.forEach((product) => {
                womenProductGrid.appendChild(product);
            });
        } else if (sortValue === "low-high") {
            products.sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price));
        } else if (sortValue === "high-low") {
            products.sort((a, b) => Number(b.dataset.price) - Number(a.dataset.price));
        }

        if (sortValue !== "featured") {
            products.forEach((product) => {
                womenProductGrid.appendChild(product);
            });
        }
    });
}


// =========================================
// ELYSE PRODUCT DATABASE
// =========================================

const elyseProducts = {
    "fitted-tee": {
        name: "Essential Fitted Tee",
        category: "MEN / T-SHIRTS",
        price: 3490,
        description: "A timeless everyday essential featuring a fitted silhouette, clean details and comfortable premium fabric.",
        images: ["images/products/fitted-tee.jpg"],
        colors: [
            { name: "Navy Blue", hex: "#1E2A3A" },
            { name: "Black", hex: "#171615" },
            { name: "White", hex: "#FFFFFF" },
            { name: "Beige", hex: "#D7C5AA" }
        ],
        sizes: ["S", "M", "L", "XL"],
        material: "Premium cotton blend",
        fit: "Fitted"
    },

    "boxy-tee": {
        name: "Heavyweight Boxy Tee",
        category: "MEN / T-SHIRTS",
        price: 3990,
        description: "A heavyweight everyday tee with a relaxed boxy silhouette and a modern streetwear look.",
        images: ["images/products/boxy-tee.jpg"],
        colors: [
            { name: "Black", hex: "#171615" },
            { name: "Cream", hex: "#F3EBDD" }
        ],
        sizes: ["S", "M", "L", "XL"],
        material: "Heavyweight cotton",
        fit: "Oversized boxy fit"
    },

    "graphic-tee": {
        name: "Washed Graphic Tee",
        category: "MEN / T-SHIRTS",
        price: 4490,
        description: "A contemporary graphic tee featuring a relaxed fit and a distinctive washed finish.",
        images: ["images/products/graphic-tee.jpg"],
        colors: [
            { name: "Black", hex: "#171615" },
            { name: "Grey", hex: "#A49D94" }
        ],
        sizes: ["S", "M", "L", "XL"],
        material: "Cotton",
        fit: "Relaxed fit"
    },

    "cargo-pants-men": {
        name: "Relaxed Cargo Pants",
        category: "MEN / BOTTOMS",
        price: 6990,
        description: "Utility-inspired cargo pants designed with a relaxed silhouette and functional detailing.",
        images: ["images/products/cargo-pants-men.jpg"],
        colors: [
            { name: "Black", hex: "#171615" },
            { name: "Beige", hex: "#D7C5AA" }
        ],
        sizes: ["S", "M", "L", "XL"],
        material: "Cotton twill",
        fit: "Relaxed fit"
    },

    "oversized-hoodie": {
        name: "Signature Oversized Hoodie",
        category: "MEN / HOODIES",
        price: 7990,
        description: "A comfortable oversized hoodie with a minimal design, perfect for everyday streetwear styling.",
        images: ["images/products/oversized-hoodie.jpg"],
        colors: [
            { name: "Beige", hex: "#D7C5AA" },
            { name: "Black", hex: "#171615" },
            { name: "Cream", hex: "#F3EBDD" }
        ],
        sizes: ["S", "M", "L", "XL"],
        material: "Cotton fleece",
        fit: "Oversized fit"
    },

    "washed-denim": {
        name: "Wide Leg Washed Denim",
        category: "MEN / BOTTOMS",
        price: 7990,
        description: "Wide-leg denim with a lived-in washed finish, built for relaxed everyday movement.",
        images: ["images/products/washed-denim.jpg"],
        colors: [
            { name: "Black", hex: "#171615" },
            { name: "Washed Grey", hex: "#6F6B66" }
        ],
        sizes: ["S", "M", "L", "XL"],
        material: "100% cotton denim",
        fit: "Wide leg"
    },

    "sweatpants-men": {
        name: "Relaxed Sweatpants",
        category: "MEN / BOTTOMS",
        price: 6990,
        description: "Heavyweight fleece sweatpants cut in a relaxed straight silhouette for all-day comfort.",
        images: ["images/products/sweatpants-men.jpg"],
        colors: [
            { name: "Grey", hex: "#A49D94" },
            { name: "Black", hex: "#171615" }
        ],
        sizes: ["S", "M", "L", "XL"],
        material: "Cotton fleece",
        fit: "Relaxed fit"
    },

    "crop-top": {
        name: "Essential Crop Top",
        category: "WOMEN / TOPS",
        price: 2990,
        description: "A minimal crop top designed for effortless everyday styling and a clean contemporary look.",
        images: ["images/products/crop-top.jpg"],
        colors: [
            { name: "Beige", hex: "#D7C5AA" },
            { name: "Black", hex: "#171615" },
            { name: "White", hex: "#FFFFFF" }
        ],
        sizes: ["XS", "S", "M", "L"],
        material: "Soft cotton blend",
        fit: "Fitted crop"
    },

    "baby-tee": {
        name: "Essential Baby Tee",
        category: "WOMEN / T-SHIRTS",
        price: 3490,
        description: "A versatile baby tee with a flattering silhouette and a simple, understated design.",
        images: ["images/products/baby-tee.jpg"],
        colors: [
            { name: "White", hex: "#FFFFFF" },
            { name: "Black", hex: "#171615" }
        ],
        sizes: ["XS", "S", "M", "L"],
        material: "Cotton",
        fit: "Slim fit"
    },

    "long-sleeve-crop": {
        name: "Long Sleeve Crop Top",
        category: "WOMEN / TOPS",
        price: 3990,
        description: "A modern long sleeve crop top that combines everyday comfort with a refined silhouette.",
        images: ["images/products/long-sleeve-crop.jpg"],
        colors: [
            { name: "Beige", hex: "#D7C5AA" },
            { name: "Black", hex: "#171615" },
            { name: "Cream", hex: "#F3EBDD" }
        ],
        sizes: ["XS", "S", "M", "L"],
        material: "Cotton blend",
        fit: "Slim crop fit"
    },

    "string-strap-top": {
        name: "Cotton String Strap Top",
        category: "WOMEN / TOPS",
        price: 2290,
        description: "A minimal string strap top designed for effortless styling, featuring a clean silhouette and a contemporary look.",
        images: ["images/products/string-strap-top2.jpg"],
        colors: [
            { name: "White", hex: "#FFFFFF" },
            { name: "Black", hex: "#171615" },
            { name: "Beige", hex: "#D7C5AA" }
        ],
        sizes: ["XS", "S", "M", "L"],
        material: "Soft cotton blend",
        fit: "Slim fit"
    },

    "sweatpants": {
        name: "Relaxed Sweatpants",
        category: "WOMEN / BOTTOMS",
        price: 5990,
        description: "Relaxed everyday sweatpants designed for comfort, versatility and effortless styling.",
        images: ["images/products/sweatpants-women.jpg"],
        colors: [
            { name: "Grey", hex: "#A49D94" },
            { name: "Black", hex: "#171615" }
        ],
        sizes: ["XS", "S", "M", "L"],
        material: "Cotton fleece",
        fit: "Relaxed fit"
    },

    "cargo-pants-women": {
        name: "Wide Leg Cargo Pants",
        category: "WOMEN / BOTTOMS",
        price: 7990,
        description: "Wide-leg utility cargo pants tailored for an effortless drape and everyday versatility.",
        images: ["images/products/cargo-pants-women.jpg"],
        colors: [
            { name: "Black", hex: "#171615" },
            { name: "Beige", hex: "#D7C5AA" }
        ],
        sizes: ["XS", "S", "M", "L"],
        material: "Cotton twill",
        fit: "Wide relaxed fit"
    },

    "wide-denim": {
        name: "Wide Leg Denim",
        category: "WOMEN / BOTTOMS",
        price: 7990,
        description: "High-waisted wide-leg denim with a structured silhouette and clean everyday wash.",
        images: ["images/products/wide-denim.jpg"],
        colors: [
            { name: "Blue", hex: "#4A668C" },
            { name: "Black", hex: "#171615" }
        ],
        sizes: ["XS", "S", "M", "L"],
        material: "100% cotton denim",
        fit: "Wide leg"
    },

    "wide-tailored-trouser": {
        name: "Wide Tailored Trouser",
        category: "WOMEN / BOTTOMS",
        price: 7990,
        description: "Refined wide-leg tailored trousers designed to bridge structured tailoring and relaxed streetwear.",
        images: ["images/products/wide-tailored-trouser.jpg"],
        colors: [
            { name: "Black", hex: "#171615" },
            { name: "Beige", hex: "#D7C5AA" }
        ],
        sizes: ["XS", "S", "M", "L"],
        material: "Poly-viscose suiting",
        fit: "Tailored wide fit"
    },

    "wide-tigerskin-trouser": {
        name: "Wide Tigerskin Trouser",
        category: "WOMEN / BOTTOMS",
        price: 8990,
        description: "Statement wide-leg trousers with a subtle textured finish and fluid drape.",
        images: ["images/products/wide-tigerskin-trouser.jpg"],
        colors: [
            { name: "Natural", hex: "#C8B69E" },
            { name: "Black", hex: "#171615" }
        ],
        sizes: ["XS", "S", "M", "L"],
        material: "Textured cotton blend",
        fit: "Wide leg"
    },

    "lace-blouse": {
        name: "Aesthetic Lace Blouse",
        category: "WOMEN / TOPS",
        price: 3290,
        description: "Delicate lace blouse finished with front tie ribbons for layered everyday styling.",
        images: ["images/products/lace-blouse3.jpg"],
        colors: [
            { name: "Black", hex: "#171615" },
            { name: "Cream", hex: "#F3EBDD" }
        ],
        sizes: ["XS", "S", "M", "L"],
        material: "Lace cotton blend",
        fit: "Regular fit"
    },

    "long-sleeve-shirt": {
        name: "Essential Long Sleeve Shirt",
        category: "WOMEN / TOPS",
        price: 2490,
        description: "A crisp long-sleeve button-down crafted for effortless layering and everyday wear.",
        images: ["images/products/long-sleeve-shirt.jpg"],
        colors: [
            { name: "Red", hex: "#8B2635" },
            { name: "White", hex: "#FFFFFF" }
        ],
        sizes: ["XS", "S", "M", "L"],
        material: "Cotton poplin",
        fit: "Relaxed fit"
    },

    "oxford-shirt": {
        name: "Oxford Shirt",
        category: "WOMEN / TOPS",
        price: 4290,
        description: "Classic Oxford cotton shirt reimagined in a relaxed contemporary cut.",
        images: ["images/products/oxford-shirt.jpg"],
        colors: [
            { name: "Blue", hex: "#6B8BAE" },
            { name: "White", hex: "#FFFFFF" }
        ],
        sizes: ["XS", "S", "M", "L"],
        material: "100% cotton Oxford",
        fit: "Relaxed fit"
    },

    "scarf-collar-blouse": {
        name: "Scarf Collar Blouse",
        category: "WOMEN / TOPS",
        price: 5290,
        description: "An elevated blouse featuring an integrated scarf collar detail for statement styling.",
        images: ["images/products/scarf-collar-blouse2.jpg"],
        colors: [
            { name: "Red", hex: "#8B2635" },
            { name: "Black", hex: "#171615" }
        ],
        sizes: ["XS", "S", "M", "L"],
        material: "Soft woven viscose",
        fit: "Relaxed fit"
    },

    "viscose-blend-top": {
        name: "Viscose Blend Top",
        category: "WOMEN / TOPS",
        price: 3490,
        description: "A lightweight viscose-blend top with a smooth drape and clean neckline.",
        images: ["images/products/viscose-blend-top.jpg"],
        colors: [
            { name: "Black", hex: "#171615" },
            { name: "Beige", hex: "#D7C5AA" }
        ],
        sizes: ["XS", "S", "M", "L"],
        material: "Viscose blend",
        fit: "Slim fit"
    },

    "cropped-hoodie": {
        name: "Cropped Hoodie",
        category: "WOMEN / TOPS",
        price: 5490,
        description: "A cropped heavyweight hoodie designed for layered streetwear silhouettes.",
        images: ["images/products/cropped-hoodie.jpg"],
        colors: [
            { name: "Black", hex: "#171615" },
            { name: "Cream", hex: "#F3EBDD" }
        ],
        sizes: ["XS", "S", "M", "L"],
        material: "Cotton fleece",
        fit: "Cropped relaxed fit"
    },

    "oversized-tee": {
        name: "Classic Oversized Tee",
        category: "UNISEX / T-SHIRTS",
        price: 3990,
        description: "A versatile oversized tee with a relaxed silhouette, designed for effortless everyday streetwear.",
        images: ["images/products/oversized-tee.jpg"],
        colors: [
            { name: "Cream", hex: "#F3EBDD" },
            { name: "Beige", hex: "#D7C5AA" },
            { name: "Black", hex: "#171615" }
        ],
        sizes: ["S", "M", "L", "XL"],
        material: "Premium cotton",
        fit: "Oversized fit"
    },

    "crew-neck-unisex": {
        name: "Crew Neck Unisex",
        category: "UNISEX / SWEATSHIRTS",
        price: 4590,
        description: "A heavyweight unisex crewneck sweatshirt with a clean boxy drape.",
        images: ["images/products/crew-neck-unisex.jpg"],
        colors: [
            { name: "Beige", hex: "#D7C5AA" },
            { name: "Black", hex: "#171615" }
        ],
        sizes: ["S", "M", "L", "XL"],
        material: "Cotton fleece",
        fit: "Relaxed unisex fit"
    },

    "hoodie-unisex": {
        name: "Hoodie Unisex",
        category: "UNISEX / HOODIES",
        price: 4690,
        description: "An everyday unisex hoodie built with soft brushed fleece and dropped shoulders.",
        images: ["images/products/hoodie-unisex.jpg"],
        colors: [
            { name: "Beige", hex: "#D7C5AA" },
            { name: "Black", hex: "#171615" }
        ],
        sizes: ["S", "M", "L", "XL"],
        material: "Cotton fleece",
        fit: "Relaxed unisex fit"
    }
};


// =========================================
// PRODUCT DETAILS PAGE
// =========================================

const productDetailsSection = document.querySelector(".product-details-section");

if (productDetailsSection) {
    const urlParams = new URLSearchParams(window.location.search);
    const rawProductId = urlParams.get("id") || "";
    const productId = rawProductId.trim().toLowerCase().replace(/\s+/g, "-");
    const selectedProduct = elyseProducts[productId];

    if (selectedProduct) {
        document.title = `${selectedProduct.name} | ELYSÉ`;

        const breadcrumbName = document.querySelector("#breadcrumb-product-name");
        const categoryEl = document.querySelector("#product-category");
        const nameEl = document.querySelector("#product-name");
        const priceEl = document.querySelector("#product-price");
        const descriptionEl = document.querySelector("#product-description");
        const mainProductImage = document.querySelector("#main-product-image");
        const materialEl = document.querySelector("#product-material");
        const fitEl = document.querySelector("#product-fit");

        if (breadcrumbName) breadcrumbName.textContent = selectedProduct.name;
        if (categoryEl) categoryEl.textContent = selectedProduct.category;
        if (nameEl) nameEl.textContent = selectedProduct.name;
        if (priceEl) priceEl.textContent = formatPrice(selectedProduct.price);
        if (descriptionEl) descriptionEl.textContent = selectedProduct.description;
        if (mainProductImage) {
            mainProductImage.src = selectedProduct.images[0];
            mainProductImage.alt = selectedProduct.name;
        }
        if (materialEl) materialEl.textContent = selectedProduct.material;
        if (fitEl) fitEl.textContent = selectedProduct.fit;

        // Colour options
        const productColors = document.querySelector("#product-colors");
        if (productColors) {
            productColors.innerHTML = "";
            selectedProduct.colors.forEach((color, index) => {
                const colorButton = document.createElement("button");
                colorButton.type = "button";
                colorButton.classList.add("product-color");
                colorButton.style.backgroundColor = color.hex;
                colorButton.title = color.name;
                colorButton.setAttribute("aria-label", color.name);

                if (index === 0) {
                    colorButton.classList.add("active");
                }

                colorButton.addEventListener("click", () => {
                    document.querySelectorAll(".product-color").forEach((btn) => {
                        btn.classList.remove("active");
                    });
                    colorButton.classList.add("active");
                });

                productColors.appendChild(colorButton);
            });
        }

        // Size options
        const productSizes = document.querySelector("#product-sizes");
        if (productSizes) {
            productSizes.innerHTML = "";
            selectedProduct.sizes.forEach((size, index) => {
                const sizeButton = document.createElement("button");
                sizeButton.type = "button";
                sizeButton.classList.add("product-size");
                sizeButton.textContent = size;

                if (index === 0) {
                    sizeButton.classList.add("active");
                }

                sizeButton.addEventListener("click", () => {
                    document.querySelectorAll(".product-size").forEach((btn) => {
                        btn.classList.remove("active");
                    });
                    sizeButton.classList.add("active");
                });

                productSizes.appendChild(sizeButton);
            });
        }

        // Thumbnails
        const thumbnailsContainer = document.querySelector("#product-thumbnails");
        if (thumbnailsContainer && mainProductImage) {
            thumbnailsContainer.innerHTML = "";
            selectedProduct.images.forEach((image, index) => {
                const thumbnail = document.createElement("img");
                thumbnail.src = image;
                thumbnail.alt = `${selectedProduct.name} image ${index + 1}`;
                thumbnail.classList.add("product-thumbnail");

                if (index === 0) {
                    thumbnail.classList.add("active");
                }

                thumbnail.addEventListener("click", () => {
                    mainProductImage.src = image;
                    document.querySelectorAll(".product-thumbnail").forEach((item) => {
                        item.classList.remove("active");
                    });
                    thumbnail.classList.add("active");
                });

                thumbnailsContainer.appendChild(thumbnail);
            });
        }

        // Quantity controls
        const decreaseButton = document.querySelector("#decrease-quantity");
        const increaseButton = document.querySelector("#increase-quantity");
        const quantityDisplay = document.querySelector("#product-quantity");
        let quantity = 1;

        if (decreaseButton && increaseButton && quantityDisplay) {
            decreaseButton.addEventListener("click", () => {
                if (quantity > 1) {
                    quantity--;
                    quantityDisplay.textContent = quantity;
                }
            });

            increaseButton.addEventListener("click", () => {
                quantity++;
                quantityDisplay.textContent = quantity;
            });
        }

        // Add to cart
        const addToCartButton = document.querySelector("#add-to-cart-btn");
        if (addToCartButton) {
            addToCartButton.addEventListener("click", () => {
                const activeColor = document.querySelector(".product-color.active");
                const activeSize = document.querySelector(".product-size.active");
                const selectedQty = Number(
                    quantityDisplay ? quantityDisplay.textContent : 1
                );

                if (!activeColor || !activeSize) {
                    showToast("Please select a colour and size.");
                    return;
                }

                const color = activeColor.title;
                const size = activeSize.textContent;
                const cart = getCart();

                const existingItem = cart.find(
                    (item) =>
                        item.id === productId &&
                        item.color === color &&
                        item.size === size
                );

                if (existingItem) {
                    existingItem.quantity += selectedQty;
                } else {
                    cart.push({
                        id: productId,
                        name: selectedProduct.name,
                        price: selectedProduct.price,
                        image: selectedProduct.images[0],
                        color: color,
                        size: size,
                        quantity: selectedQty
                    });
                }

                saveCart(cart);
                showToast(
                    `${selectedProduct.name} added to your bag`,
                    "cart.html",
                    "View Bag"
                );
            });
        }
    } else {
        productDetailsSection.innerHTML = `
            <div style="text-align: center; padding: 100px 20px;">
                <h2 style="font-family: var(--heading-font); margin-bottom: 14px;">PRODUCT NOT FOUND</h2>
                <p style="color: var(--grey); margin-bottom: 24px;">Sorry, this product is currently unavailable.</p>
                <a href="shop.html" style="display: inline-block; padding: 14px 28px; background: var(--black); color: var(--white); font-size: 11px; letter-spacing: 1.5px;">EXPLORE SHOP</a>
            </div>
        `;
    }
}


// =========================================
// CART PAGE FUNCTIONALITY
// =========================================

const cartItemsContainer = document.querySelector("#cart-items");

if (cartItemsContainer) {
    const cartItemsHeading = document.querySelector(".cart-items-heading");
    const subtotalElement = document.querySelector("#cart-subtotal");
    const shippingElement = document.querySelector("#cart-shipping");
    const totalElement = document.querySelector("#cart-total");
    const checkoutButton = document.querySelector("#checkout-btn");

    const FREE_SHIPPING_THRESHOLD = 10000;

    function renderCart() {
        const cart = getCart();
        cartItemsContainer.innerHTML = "";

        if (cart.length === 0) {
            if (cartItemsHeading) cartItemsHeading.style.display = "none";

            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <h2>YOUR BAG IS EMPTY</h2>
                    <p>You haven't added anything to your bag yet.</p>
                    <a href="men.html">EXPLORE COLLECTION</a>
                </div>
            `;

            if (subtotalElement) subtotalElement.textContent = "Rs. 0";
            if (shippingElement) shippingElement.textContent = "Calculated later";
            if (totalElement) totalElement.textContent = "Rs. 0";
            if (checkoutButton) {
                checkoutButton.disabled = true;
                checkoutButton.style.opacity = "0.5";
                checkoutButton.style.cursor = "not-allowed";
            }

            updateCartCount();
            return;
        }

        if (cartItemsHeading) cartItemsHeading.style.display = "";
        if (checkoutButton) {
            checkoutButton.disabled = false;
            checkoutButton.style.opacity = "1";
            checkoutButton.style.cursor = "pointer";
        }

        let subtotal = 0;

        cart.forEach((item, index) => {
            const itemQuantity = Number(item.quantity) || 1;
            const itemPrice = Number(item.price) || 0;
            const itemSubtotal = itemPrice * itemQuantity;
            subtotal += itemSubtotal;

            const productUrl = item.id ? `product.html?id=${encodeURIComponent(item.id)}` : "#";

            const cartItem = document.createElement("div");
            cartItem.classList.add("cart-item");

            cartItem.innerHTML = `
                <div class="cart-product">
                    <a href="${productUrl}">
                        <img
                            src="${item.image}"
                            alt="${item.name}"
                            class="cart-product-image"
                        >
                    </a>

                    <div class="cart-product-info">
                        <h3><a href="${productUrl}">${item.name}</a></h3>
                        <p>Colour: ${item.color}</p>
                        <p>Size: ${item.size}</p>
                        <p>${formatPrice(itemPrice)}</p>

                        <button
                            type="button"
                            class="remove-cart-item"
                            data-action="remove"
                            data-index="${index}"
                        >
                            REMOVE
                        </button>
                    </div>
                </div>

                <div class="cart-quantity">
                    <button
                        type="button"
                        aria-label="Decrease quantity"
                        data-action="decrease"
                        data-index="${index}"
                    >−</button>

                    <span>${itemQuantity}</span>

                    <button
                        type="button"
                        aria-label="Increase quantity"
                        data-action="increase"
                        data-index="${index}"
                    >+</button>
                </div>

                <div class="cart-item-subtotal">
                    ${formatPrice(itemSubtotal)}
                </div>
            `;

            cartItemsContainer.appendChild(cartItem);
        });

        if (subtotalElement) subtotalElement.textContent = formatPrice(subtotal);
        if (shippingElement) {
            shippingElement.textContent =
                subtotal >= FREE_SHIPPING_THRESHOLD ? "Complimentary" : "Calculated later";
        }
        if (totalElement) totalElement.textContent = formatPrice(subtotal);

        updateCartCount();
    }

    cartItemsContainer.addEventListener("click", function (event) {
        const button = event.target.closest("button");
        if (!button) return;

        const action = button.dataset.action;
        const index = Number(button.dataset.index);
        const cart = getCart();

        if (!Number.isInteger(index) || !cart[index]) return;

        if (action === "increase") {
            cart[index].quantity++;
        } else if (action === "decrease") {
            cart[index].quantity--;
            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }
        } else if (action === "remove") {
            cart.splice(index, 1);
        }

        saveCart(cart);
        renderCart();
    });

    if (checkoutButton) {
        checkoutButton.addEventListener("click", function () {
            const cart = getCart();
            if (cart.length === 0) return;
            showToast("Checkout will be connected in the next step.");
        });
    }

    window.addEventListener("storage", (event) => {
        if (event.key === CART_STORAGE_KEY) {
            renderCart();
        }
    });

    renderCart();
}

// ========== HERO SLIDESHOW ==========

const heroSlides = document.querySelectorAll(".hero-slide");
const heroSlideCounter = document.getElementById("hero-slide-counter");

if (heroSlides.length > 1) {
    let currentSlide = 0;
    const totalSlides = String(heroSlides.length).padStart(2, "0");

    setInterval(() => {
        heroSlides[currentSlide].classList.remove("active");
        currentSlide = (currentSlide + 1) % heroSlides.length;
        heroSlides[currentSlide].classList.add("active");

        if (heroSlideCounter) {
            const currentNumber = String(currentSlide + 1).padStart(2, "0");
            heroSlideCounter.textContent = `${currentNumber} — ${totalSlides}`;
        }
    }, 5000);
}

// ========== SCROLL REVEAL ANIMATIONS ==========

const revealTargets = document.querySelectorAll(
    ".intro-section, .collection-card, .product-card, .campaign-banner, .statement-section, " +
    ".men-intro, .men-product-card, .men-campaign, " +
    ".women-intro, .women-product-card, .women-campaign-banner, " +
    ".shop-product-card, .about-story, .about-value, .contact-layout"
);

if (revealTargets.length > 0 && "IntersectionObserver" in window) {
    revealTargets.forEach((el, index) => {
        el.classList.add("reveal");

        // Subtle stagger for grid cards (4 per row)
        if (
            el.matches(
                ".collection-card, .product-card, .men-product-card, .women-product-card, .shop-product-card, .about-value"
            )
        ) {
            el.style.transitionDelay = `${(index % 4) * 80}ms`;
        }
    });

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
}

// ========== ACTIVE NAV LINK ==========

const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".nav-links a").forEach((link) => {
    const linkPage = link.getAttribute("href");
    link.classList.toggle("active", linkPage === currentPage);
});