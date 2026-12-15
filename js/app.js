let allProducts = [];
let currentCategory = "All";
let searchText = "";

const grid = document.getElementById("product-grid");
const statusBox = document.getElementById("status");
const resultCount = document.getElementById("result-count");
const searchInput = document.getElementById("search-input");
const filterBox = document.getElementById("filter-buttons");

async function loadProducts() {
    statusBox.textContent = "Loading products…";

    try {
        const response = await fetch("data/products.json");

        if (!response.ok) {
            throw new Error("Failed to load products");
        }

        const products = await response.json();

        if (!Array.isArray(products)) {
            throw new Error("Invalid product data");
        }

        allProducts = products;

        statusBox.textContent = "";

        renderFilterButtons();

        applyFilters();

    } catch (error) {
        statusBox.textContent =
            "Sorry, products could not be loaded. Please refresh.";

        console.error("Product loading error:", error);
    }
}

function renderFilterButtons() {
    const categories = [
        "All",
        "Millets",
        "Oils",
        "Spices",
        "Snacks"
    ];

    filterBox.innerHTML = "";

    categories.forEach(category => {
        const button = document.createElement("button");

        button.type = "button";
        button.textContent = category;
        button.dataset.category = category;

        button.setAttribute(
            "aria-pressed",
            category === currentCategory ? "true" : "false"
        );

        if (category === currentCategory) {
            button.classList.add("active");
        }

        filterBox.appendChild(button);
    });
}

function applyFilters() {
    const filteredProducts = allProducts.filter(product => {
        const categoryMatch =
            currentCategory === "All" ||
            product.category === currentCategory;

        const productName = String(product.name || "").toLowerCase();

        const searchMatch =
            productName.includes(searchText);

        return categoryMatch && searchMatch;
    });

    renderProducts(filteredProducts);

    resultCount.textContent =
        `Showing ${filteredProducts.length} of ${allProducts.length} products`;
}

function renderProducts(list) {
    grid.innerHTML = "";

    if (list.length === 0) {
        const message = document.createElement("p");

        message.className = "empty-message";
        message.textContent = "No products match your search.";

        grid.appendChild(message);

        return;
    }

    list.forEach(product => {
        const article = document.createElement("article");

        article.className = "product-card";

        const image = document.createElement("img");

        image.src =
            `https://placehold.co/300x200?text=${encodeURIComponent(product.id)}`;

        image.alt = product.name;
        image.loading = "lazy";

        image.onerror = function () {
            image.src = "https://placehold.co/300x200?text=Product";
        };

        const name = document.createElement("h3");

        name.textContent = product.name;

        const category = document.createElement("p");

        category.className = "product-category";
        category.textContent = `Category: ${product.category}`;

        const price = document.createElement("p");

        price.className = "product-price";

        price.textContent = Number(product.price).toLocaleString(
            "en-IN",
            {
                style: "currency",
                currency: "INR"
            }
        );

        const button = document.createElement("button");

        button.type = "button";
        button.className = "add-to-cart-btn";
        button.textContent = "Add to cart";

        if (product.inStock === false) {
            const stockLabel = document.createElement("p");

            stockLabel.textContent = "Out of stock";
            stockLabel.className = "out-of-stock";

            button.disabled = true;
            button.textContent = "Unavailable";

            article.appendChild(stockLabel);

        } else {
            button.addEventListener("click", function () {
                addToCart(product);
            });
        }

        article.appendChild(image);
        article.appendChild(name);
        article.appendChild(category);
        article.appendChild(price);
        article.appendChild(button);

        grid.appendChild(article);
    });
}

filterBox.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button || !filterBox.contains(button)) {
        return;
    }

    currentCategory = button.dataset.category;

    const buttons = filterBox.querySelectorAll("button");

    buttons.forEach(button => {
        const isActive =
            button.dataset.category === currentCategory;

        button.setAttribute(
            "aria-pressed",
            isActive ? "true" : "false"
        );

        button.classList.toggle("active", isActive);
    });

    applyFilters();
});

searchInput.addEventListener("input", function () {
    searchText = searchInput.value.trim().toLowerCase();

    applyFilters();
});

loadProducts();