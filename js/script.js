// Mengambil elemen HTML yang tersedia di halaman saat ini.
const productContainer = document.getElementById("product-container");
const detailContainer = document.getElementById("detail-container");

// Menampilkan placeholder jika foto belum tersedia atau gagal dimuat.
function createImage(image, name) {
    if (!image) {
        return `
            <div class="product-placeholder">
                <span class="placeholder-heart">♡</span>
                <span>Photo coming soon</span>
            </div>
        `;
    }

    return `
        <img
            src="${image}"
            alt="${name}"
            loading="lazy"
            onerror="this.outerHTML='<div class=&quot;product-placeholder&quot;><span class=&quot;placeholder-heart&quot;>♡</span><span>Photo coming soon</span></div>'"
        >
    `;
}

// Format harga.
function formatPrice(price) {
    if (price === null || price === undefined) {
        return "Price coming soon";
    }

    return "Rp " + price.toLocaleString("id-ID");
}

// Membuat satu kartu produk.
function createProductCard(product) {
    return `
        <a href="product-detail.html?id=${product.id}" class="product-link">
            <article class="product-card">
                <div class="product-image-wrap">
                    ${createImage(product.image, product.name)}
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${formatPrice(product.price)}</p>
                </div>
            </article>
        </a>
    `;
}

// Menampilkan produk pada Home atau halaman kategori.
function displayProducts() {
    if (!productContainer) return;

    const category = productContainer.dataset.category;
    let filteredProducts;

    if (category) {
        filteredProducts = products.filter(function(product) {
            return product.category === category;
        });
    } else {
        filteredProducts = products.filter(function(product) {
            return product.featured === true;
        });
    }

    productContainer.innerHTML = filteredProducts.map(createProductCard).join("");
}

// Link kembali sesuai kategori.
function getCategoryLink(category) {
    const categoryPages = {
        bracelet: "bracelet.html",
        necklace: "necklace.html",
        "charm-bag": "charm-bag.html"
    };

    return categoryPages[category] || "index.html";
}

// Menampilkan halaman detail.
function displayProductDetail() {
    if (!detailContainer) return;

    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get("id"));

    const product = products.find(function(item) {
        return item.id === productId;
    });

    if (!product) {
        detailContainer.innerHTML = `
            <div class="detail-not-found">
                <h2>Product not found</h2>
                <p>The product you're looking for is unavailable.</p>
                <a href="index.html" class="detail-back-button">Back to Home</a>
            </div>
        `;
        return;
    }

    detailContainer.innerHTML = `
        <div class="detail-image">
            ${createImage(product.image, product.name)}
        </div>

        <div class="detail-info">
            <p class="detail-category">${product.category.replace("-", " ")}</p>
            <h1>${product.name}</h1>
            <p class="detail-price">${formatPrice(product.price)}</p>
            <p class="detail-description">${product.description}</p>
            <a href="${getCategoryLink(product.category)}" class="detail-back-button">
                Back to Collection
            </a>
        </div>
    `;
}

displayProducts();
displayProductDetail();
