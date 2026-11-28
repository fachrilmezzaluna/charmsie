
// ============================================
// DATA KATALOG CHARMSIE
// Setiap kategori memiliki 50 slot produk.
// Foto yang sudah tersedia digunakan sesuai urutan.
// Slot yang belum memiliki foto menggunakan foto pertama.
// ============================================

const categorySettings = {
    bracelet: {
        name: "Bracelet",
        description: "A lovely bracelet from CHARMSIE collection.",
        images: [
            "images/bracelet/bracelet-001.jpeg",
            "images/bracelet/bracelet-002.jpeg",
            "images/bracelet/bracelet-003.jpeg",
            "images/bracelet/bracelet-004.jpeg"
        ]
    },

    necklace: {
        name: "Necklace",
        description: "A beautiful necklace from CHARMSIE collection.",
        images: [
            "images/necklace/necklace-001.jpeg",
            "images/necklace/necklace-002.jpeg",
            "images/necklace/necklace-003.jpeg",
            "images/necklace/necklace-004.jpeg",
            "images/necklace/necklace-005.jpeg",
            "images/necklace/necklace-006.jpeg",
            "images/necklace/necklace-007.jpeg"
        ]
    },

    "charm-bag": {
        name: "Charm Bag",
        description: "A cute charm bag from CHARMSIE collection.",
        images: [
            "images/charm-bag/charmbag-001.jpeg",
            "images/charm-bag/charmbag-002.jpeg",
            "images/charm-bag/charmbag-003.jpeg",
            "images/charm-bag/charmbag-004.jpeg",
            "images/charm-bag/charmbag-005.jpeg",
            "images/charm-bag/charmbag-006.jpeg",
            "images/charm-bag/charmbag-007.jpeg",
            "images/charm-bag/charmbag-008.jpeg",
            "images/charm-bag/charmbag-010.jpeg",
            "images/charm-bag/charmbag-011.jpeg",
            "images/charm-bag/charmbag-012.jpeg",
            "images/charm-bag/charmbag-013.jpeg",
            "images/charm-bag/charmbag-014.jpeg",
            "images/charm-bag/charmbag-015.jpeg"
        ]
    }
};


// ============================================
// MEMBUAT 50 PRODUK UNTUK SETIAP KATEGORI
// ============================================

const products = [];

const categoryOrder = ["bracelet", "necklace", "charm-bag"];

categoryOrder.forEach(function(category, categoryIndex) {

    const settings = categorySettings[category];

    for (let number = 1; number <= 50; number++) {

        const productId = categoryIndex * 50 + number;

        const formattedNumber = String(number).padStart(2, "0");

        // Gunakan foto yang tersedia.
        // Jika belum ada, gunakan foto pertama kategori.
        const image = settings.images[number - 1] || settings.images[0];

        products.push({
            id: productId,
            name: `${settings.name} Collection ${formattedNumber}`,
            category: category,
            price: null,
            description: settings.description,
            image: image,
            featured: number === 1
        });
    }
});


// ============================================
// MENGAMBIL ELEMEN HTML
// ============================================

const productContainer = document.getElementById("product-container");
const detailContainer = document.getElementById("detail-container");


// ============================================
// MEMBUAT GAMBAR PRODUK
// ============================================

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


// ============================================
// FORMAT HARGA
// ============================================

function formatPrice(price) {

    if (price === null || price === undefined) {
        return "Price coming soon";
    }

    return "Rp " + price.toLocaleString("id-ID");
}


// ============================================
// MEMBUAT CARD PRODUK
// ============================================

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


// ============================================
// MENAMPILKAN PRODUK
// ============================================

function displayProducts() {

    if (!productContainer) return;

    const category = productContainer.dataset.category;

    let filteredProducts;

    if (category) {

        // Halaman kategori
        filteredProducts = products.filter(function(product) {
            return product.category === category;
        });

    } else {

        // Homepage: hanya produk featured
        filteredProducts = products.filter(function(product) {
            return product.featured === true;
        });

    }

    productContainer.innerHTML = filteredProducts
        .map(createProductCard)
        .join("");
}


// ============================================
// LINK KEMBALI KE KATEGORI
// ============================================

function getCategoryLink(category) {

    const categoryPages = {
        bracelet: "bracelet.html",
        necklace: "necklace.html",
        "charm-bag": "charm-bag.html"
    };

    return categoryPages[category] || "index.html";
}


// ============================================
// MENAMPILKAN DETAIL PRODUK
// ============================================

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

                <a href="index.html" class="detail-back-button">
                    Back to Home
                </a>

            </div>
        `;

        return;
    }

    detailContainer.innerHTML = `

        <div class="detail-image">
            ${createImage(product.image, product.name)}
        </div>

        <div class="detail-info">

            <p class="detail-category">
                ${product.category.replace("-", " ")}
            </p>

            <h1>${product.name}</h1>

            <p class="detail-price">
                ${formatPrice(product.price)}
            </p>

            <p class="detail-description">
                ${product.description}
            </p>

            <a href="${getCategoryLink(product.category)}" class="detail-back-button">
                Back to Collection
            </a>

        </div>
    `;
}


// ============================================
// JALANKAN FUNGSI
// ============================================

displayProducts();
displayProductDetail();
