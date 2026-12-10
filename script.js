/* =========================================================
   GENTLEMAN - LUXURY MENSWEAR E-COMMERCE LOGIC
   30 Premium Products, Carousel, Filters, Search,
   Wishlist, Cart (localStorage), and Checkout System
   ========================================================= */

// 1. 30 TA PREMIUM MAHSULOTLAR BAZASI
const products = [
    // KLASSIK KOSTYUMLAR (5 ta)
    {
        id: 1,
        name: "Milano Imperial Qora Kostyum",
        category: "Klassik kostyumlar",
        price: 3850000,
        oldPrice: 4600000,
        discount: 16,
        rating: 5.0,
        featured: true,
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 2,
        name: "Brioni Royal To‘q Ko‘k Uchlik Kostyum",
        category: "Klassik kostyumlar",
        price: 4400000,
        oldPrice: 5200000,
        discount: 15,
        rating: 4.9,
        featured: true,
        sizes: ["M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 3,
        name: "Sartoria Grafit Kulrang Kostyum",
        category: "Klassik kostyumlar",
        price: 3490000,
        oldPrice: 4100000,
        discount: 15,
        rating: 4.8,
        featured: false,
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 4,
        name: "Venetian Velvet Smoking Kostyum",
        category: "Klassik kostyumlar",
        price: 5100000,
        oldPrice: 6000000,
        discount: 15,
        rating: 5.0,
        featured: true,
        sizes: ["M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1555069519-127aadedf1ee?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 5,
        name: "Oxford Slim-Fit Katakli Kostyum",
        category: "Klassik kostyumlar",
        price: 3290000,
        oldPrice: 3900000,
        discount: 16,
        rating: 4.7,
        featured: false,
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1598808503746-f34c53b9323e?auto=format&fit=crop&w=700&q=80"
    },

    // KUNDALIK KIYIMLAR (4 ta)
    {
        id: 6,
        name: "Cashmere Smart-Casual Blazer",
        category: "Kundalik kiyimlar",
        price: 2150000,
        oldPrice: 2650000,
        discount: 19,
        rating: 4.9,
        featured: true,
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 7,
        name: "Merino Wool Qora Kardigan",
        category: "Kundalik kiyimlar",
        price: 1180000,
        oldPrice: 1450000,
        discount: 19,
        rating: 4.8,
        featured: false,
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1614251055880-ee96e4803393?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 8,
        name: "Loro Style Turtleneck Vodolazka",
        category: "Kundalik kiyimlar",
        price: 890000,
        oldPrice: 1150000,
        discount: 23,
        rating: 4.9,
        featured: false,
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1608063615781-e2ef8c73d114?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 9,
        name: "Monaco Premium Sport Kostyum",
        category: "Kundalik kiyimlar",
        price: 1650000,
        oldPrice: 2050000,
        discount: 20,
        rating: 4.7,
        featured: false,
        sizes: ["M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=700&q=80"
    },

    // FUTBOLKALAR (3 ta)
    {
        id: 10,
        name: "Supima Cotton Qora Polo Futbolka",
        category: "Futbolkalar",
        price: 540000,
        oldPrice: 690000,
        discount: 22,
        rating: 4.8,
        featured: false,
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 11,
        name: "Gentleman Gold Edition Oq Futbolka",
        category: "Futbolkalar",
        price: 450000,
        oldPrice: 580000,
        discount: 22,
        rating: 4.9,
        featured: false,
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 12,
        name: "Riviera Trikotaj Polo",
        category: "Futbolkalar",
        price: 620000,
        oldPrice: 780000,
        discount: 21,
        rating: 4.7,
        featured: false,
        sizes: ["M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=700&q=80"
    },

    // KO‘YLAKLAR (4 ta)
    {
        id: 13,
        name: "Egyptian Cotton Oq Klassik Ko‘ylak",
        category: "Ko‘ylaklar",
        price: 780000,
        oldPrice: 980000,
        discount: 20,
        rating: 5.0,
        featured: true,
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 14,
        name: "Noir Satin Slim-Fit Ko‘ylak",
        category: "Ko‘ylaklar",
        price: 840000,
        oldPrice: 1050000,
        discount: 20,
        rating: 4.9,
        featured: false,
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 15,
        name: "Capri Zig‘ir (Linen) Yozgi Ko‘ylak",
        category: "Ko‘ylaklar",
        price: 720000,
        oldPrice: 900000,
        discount: 20,
        rating: 4.8,
        featured: false,
        sizes: ["M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 16,
        name: "Moviy Oxford Button-Down Ko‘ylak",
        category: "Ko‘ylaklar",
        price: 750000,
        oldPrice: 920000,
        discount: 18,
        rating: 4.7,
        featured: false,
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=80"
    },

    // SHIMLAR (4 ta)
    {
        id: 17,
        name: "Sartorial Qora Klassik Shim",
        category: "Shimlar",
        price: 960000,
        oldPrice: 1200000,
        discount: 20,
        rating: 4.9,
        featured: false,
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 18,
        name: "Milano Chino Bej Shim",
        category: "Shimlar",
        price: 850000,
        oldPrice: 1080000,
        discount: 21,
        rating: 4.8,
        featured: false,
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 19,
        name: "Selvedge Dark Indigo Jinsi Shim",
        category: "Shimlar",
        price: 920000,
        oldPrice: 1150000,
        discount: 20,
        rating: 4.8,
        featured: false,
        sizes: ["M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 20,
        name: "Gurkha Aristokrat Kulrang Shim",
        category: "Shimlar",
        price: 1120000,
        oldPrice: 1400000,
        discount: 20,
        rating: 5.0,
        featured: false,
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=700&q=80"
    },

    // KURTKALAR (3 ta)
    {
        id: 21,
        name: "Nappa Tabiiy Charm Biker Kurtka",
        category: "Kurtkalar",
        price: 3650000,
        oldPrice: 4400000,
        discount: 17,
        rating: 5.0,
        featured: true,
        sizes: ["M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 22,
        name: "Cashmere & Wool Qora Palto",
        category: "Kurtkalar",
        price: 3950000,
        oldPrice: 4800000,
        discount: 18,
        rating: 4.9,
        featured: false,
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 23,
        name: "Suede Zamsh Bomber Kurtka",
        category: "Kurtkalar",
        price: 2790000,
        oldPrice: 3350000,
        discount: 17,
        rating: 4.8,
        featured: false,
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80"
    },

    // OYOQ KIYIMLAR (4 ta)
    {
        id: 24,
        name: "Goodyear Welted Qora Oxford Tufli",
        category: "Oyoq kiyimlar",
        price: 2250000,
        oldPrice: 2750000,
        discount: 18,
        rating: 5.0,
        featured: true,
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 25,
        name: "Florentine Zamsh Loafer",
        category: "Oyoq kiyimlar",
        price: 1890000,
        oldPrice: 2300000,
        discount: 18,
        rating: 4.9,
        featured: false,
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 26,
        name: "Chelsea Tabiiy Charm Botinka",
        category: "Oyoq kiyimlar",
        price: 2450000,
        oldPrice: 2950000,
        discount: 17,
        rating: 4.8,
        featured: false,
        sizes: ["M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 27,
        name: "Minimalist Oq Charm Krossovka",
        category: "Oyoq kiyimlar",
        price: 1590000,
        oldPrice: 1950000,
        discount: 18,
        rating: 4.8,
        featured: false,
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80"
    },

    // SOATLAR VA AKSESSUARLAR (3 ta)
    {
        id: 28,
        name: "Geneva Gold Skeleton Mexanik Soat",
        category: "Soatlar va aksessuarlar",
        price: 4950000,
        oldPrice: 5900000,
        discount: 16,
        rating: 5.0,
        featured: true,
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 29,
        name: "Saffiano Charm Portfel & Kamar To‘plami",
        category: "Soatlar va aksessuarlar",
        price: 1290000,
        oldPrice: 1600000,
        discount: 19,
        rating: 4.9,
        featured: false,
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 30,
        name: "Titan Aviator Quyosh Ko‘zoynagi",
        category: "Soatlar va aksessuarlar",
        price: 1150000,
        oldPrice: 1450000,
        discount: 21,
        rating: 4.8,
        featured: false,
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=80"
    }
];

// 2. STATE & LOCALSTORAGE
let cart = JSON.parse(localStorage.getItem('gentleman_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('gentleman_wishlist')) || [];
let selectedSizes = {}; // Har bir mahsulot kartasi uchun tanlangan o'lcham
let carouselIndex = 0;

// Narxni chiroyli formatlash (masalan: 3 850 000 so‘m)
function formatPrice(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
}

// Yulduzli reyting HTML
function generateStars(rating) {
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            starsHtml += '<i class="fa-solid fa-star"></i>';
        } else {
            starsHtml += '<i class="fa-solid fa-star-half-stroke"></i>';
        }
    }
    return starsHtml;
}

// Toast bildirishnoma
function showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-crown"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// 3. MAHSULOT KARTASINI YARATISH
function createProductCard(product) {
    const isWishlisted = wishlist.includes(product.id);
    const activeSize = selectedSizes[product.id] || 'L';

    const sizesHtml = ['S', 'M', 'L', 'XL', 'XXL'].map(size => `
        <button 
            type="button"
            class="size-btn ${activeSize === size ? 'selected' : ''}" 
            onclick="selectProductSize(${product.id}, '${size}', this)">
            ${size}
        </button>
    `).join('');

    return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-img-wrap">
                <span class="discount-badge">-${product.discount}%</span>
                <button class="wishlist-card-btn ${isWishlisted ? 'active' : ''}" 
                        onclick="toggleWishlist(${product.id})" 
                        title="Sevimlilarga qo‘shish">
                    <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                </button>
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-body">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span>(${product.rating.toFixed(1)})</span>
                </div>
                <div class="product-prices">
                    <span class="current-price">${formatPrice(product.price)}</span>
                    <span class="old-price">${formatPrice(product.oldPrice)}</span>
                </div>
                <div class="size-selector" data-product-id="${product.id}">
                    ${sizesHtml}
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fa-solid fa-bag-shopping"></i> Savatchaga qo‘shish
                </button>
            </div>
        </div>
    `;
}

// O'lcham tanlash
function selectProductSize(productId, size, btnElement) {
    selectedSizes[productId] = size;
    // Bir xil mahsulot barcha joyda (carousel va grid) yangilanishi uchun:
    document.querySelectorAll(`.size-selector[data-product-id="${productId}"]`).forEach(container => {
        container.querySelectorAll('.size-btn').forEach(btn => {
            btn.classList.toggle('selected', btn.textContent.trim() === size);
        });
    });
}

// 4. CAROUSEL RENDER VA BOSHQARUV
function renderCarousel() {
    const track = document.getElementById('carouselTrack');
    const featuredProducts = products.filter(p => p.featured);
    track.innerHTML = featuredProducts.map(createProductCard).join('');
}

function updateCarouselPosition() {
    const track = document.getElementById('carouselTrack');
    const cards = track.querySelectorAll('.product-card');
    if (!cards.length) return;

    const cardWidth = cards[0].offsetWidth + 24; // card + gap
    const visibleCards = window.innerWidth <= 580 ? 1 : window.innerWidth <= 920 ? 2 : window.innerWidth <= 1180 ? 3 : 4;
    const maxIndex = Math.max(0, cards.length - visibleCards);

    if (carouselIndex > maxIndex) carouselIndex = 0;
    if (carouselIndex < 0) carouselIndex = maxIndex;

    track.style.transform = `translateX(-${carouselIndex * cardWidth}px)`;
}

document.getElementById('nextSlide').addEventListener('click', () => {
    carouselIndex++;
    updateCarouselPosition();
});

document.getElementById('prevSlide').addEventListener('click', () => {
    carouselIndex--;
    updateCarouselPosition();
});

// Avtomatik carousel
let autoSlideInterval = setInterval(() => {
    carouselIndex++;
    updateCarouselPosition();
}, 4500);

const carouselWrapper = document.querySelector('.carousel-wrapper');
carouselWrapper.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
carouselWrapper.addEventListener('mouseleave', () => {
    autoSlideInterval = setInterval(() => {
        carouselIndex++;
        updateCarouselPosition();
    }, 4500);
});

window.addEventListener('resize', updateCarouselPosition);

// 5. FILTER, QIDIRUV VA KATALOGNI CHIZISH
function applyFiltersAndRender() {
    const searchVal = document.getElementById('catalogSearchInput').value.toLowerCase().trim();
    const categoryVal = document.getElementById('categoryFilter').value;
    const sizeVal = document.getElementById('sizeFilter').value;
    const sortVal = document.getElementById('priceSort').value;

    let filtered = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchVal) || 
                              product.category.toLowerCase().includes(searchVal);
        const matchesCategory = categoryVal === 'all' || product.category === categoryVal;
        const matchesSize = sizeVal === 'all' || product.sizes.includes(sizeVal);
        return matchesSearch && matchesCategory && matchesSize;
    });

    if (sortVal === 'asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === 'desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortVal === 'discount') {
        filtered.sort((a, b) => b.discount - a.discount);
    }

    const grid = document.getElementById('productsGrid');
    const countText = document.getElementById('resultsCountText');

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 50px; color: var(--text-gray);">
                <i class="fa-solid fa-magnifying-glass" style="font-size: 40px; color: var(--gold-primary); margin-bottom: 15px;"></i>
                <h3>Hech qanday mahsulot topilmadi</h3>
                <p>Boshqa kalit so‘z yoki filtrlardan foydalanib ko‘ring.</p>
            </div>
        `;
    } else {
        grid.innerHTML = filtered.map(createProductCard).join('');
    }

    countText.textContent = `Jami ${filtered.length} ta mahsulot ko‘rsatilmoqda`;
}

// Event Listeners for Filter & Search
document.getElementById('catalogSearchInput').addEventListener('input', applyFiltersAndRender);
document.getElementById('categoryFilter').addEventListener('change', applyFiltersAndRender);
document.getElementById('sizeFilter').addEventListener('change', applyFiltersAndRender);
document.getElementById('priceSort').addEventListener('change', applyFiltersAndRender);

document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    document.getElementById('catalogSearchInput').value = '';
    document.getElementById('quickSearchInput').value = '';
    document.getElementById('categoryFilter').value = 'all';
    document.getElementById('sizeFilter').value = 'all';
    document.getElementById('priceSort').value = 'default';
    applyFiltersAndRender();
});

// Kategoriya kartalari va Header navigatsiya bosilganda filtrlash
function filterByCategory(category) {
    document.getElementById('categoryFilter').value = category;
    applyFiltersAndRender();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
}

document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const cat = card.getAttribute('data-category');
        filterByCategory(cat);
    });
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        document.getElementById('navbar').classList.remove('open');

        const cat = link.getAttribute('data-cat');
        if (cat) {
            document.getElementById('categoryFilter').value = cat;
            applyFiltersAndRender();
        }
    });
});

// Header Quick Search
const searchToggleBtn = document.getElementById('searchToggleBtn');
const headerSearchBar = document.getElementById('headerSearchBar');
const quickSearchInput = document.getElementById('quickSearchInput');

searchToggleBtn.addEventListener('click', () => {
    headerSearchBar.classList.toggle('open');
    if (headerSearchBar.classList.contains('open')) {
        quickSearchInput.focus();
    }
});

document.getElementById('closeSearchBtn').addEventListener('click', () => {
    headerSearchBar.classList.remove('open');
});

quickSearchInput.addEventListener('input', (e) => {
    document.getElementById('catalogSearchInput').value = e.target.value;
    applyFiltersAndRender();
});

quickSearchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        headerSearchBar.classList.remove('open');
    }
});

// 6. SAVATCHA (CART) FUNKSIYALARI
function saveCart() {
    localStorage.setItem('gentleman_cart', JSON.stringify(cart));
    updateCartUI();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const size = selectedSizes[productId] || 'L';

    const existingItem = cart.find(item => item.id === productId && item.size === size);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size: size,
            quantity: 1
        });
    }

    saveCart();
    showToast(`"${product.name}" (${size}) savatchaga qo‘shildi!`);
}

function changeCartQuantity(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    saveCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    showToast("Mahsulot savatchadan o‘chirildi");
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalCount;
    document.getElementById('drawerCartCount').textContent = totalCount;

    const container = document.getElementById('cartItemsContainer');
    const footer = document.getElementById('cartFooter');

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-bag-shopping"></i>
                <h4>Savatchangiz bo‘sh</h4>
                <p>Premium kolleksiyadan o‘zingizga mos kiyimlarni tanlang.</p>
            </div>
        `;
        footer.style.display = 'none';
    } else {
        footer.style.display = 'block';
        container.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-meta">O‘lcham: <strong>${item.size}</strong></div>
                    <div class="cart-item-price">${formatPrice(item.price * item.quantity)}</div>
                    <div class="cart-qty-controls">
                        <div class="qty-box">
                            <button onclick="changeCartQuantity(${index}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button onclick="changeCartQuantity(${index}, 1)">+</button>
                        </div>
                        <button class="remove-item-btn" onclick="removeFromCart(${index})" title="O‘chirish">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    document.getElementById('cartTotalPrice').textContent = formatPrice(getCartTotal());
}

// 7. SEVIMLILAR (WISHLIST) FUNKSIYALARI
function saveWishlist() {
    localStorage.setItem('gentleman_wishlist', JSON.stringify(wishlist));
    updateWishlistUI();
    renderCarousel();
    applyFiltersAndRender();
}

function toggleWishlist(productId) {
    const idx = wishlist.indexOf(productId);
    const product = products.find(p => p.id === productId);

    if (idx === -1) {
        wishlist.push(productId);
        showToast(`"${product.name}" sevimlilarga qo‘shildi`);
    } else {
        wishlist.splice(idx, 1);
        showToast(`"${product.name}" sevimlilardan olib tashlandi`);
    }
    saveWishlist();
}

function updateWishlistUI() {
    document.getElementById('wishlistCount').textContent = wishlist.length;
    document.getElementById('drawerWishlistCount').textContent = wishlist.length;

    const container = document.getElementById('wishlistItemsContainer');
    if (wishlist.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-regular fa-heart"></i>
                <h4>Sevimlilar ro‘yxati bo‘sh</h4>
                <p>Yoqtirgan mahsulotlaringizni yurakcha belgisini bosib saqlang.</p>
            </div>
        `;
        return;
    }

    const likedProducts = products.filter(p => wishlist.includes(p.id));
    container.innerHTML = likedProducts.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-price">${formatPrice(item.price)}</div>
                <div style="display:flex; gap:8px; margin-top:8px;">
                    <button class="btn btn-gold" style="padding: 7px 12px; font-size: 11px;" onclick="addToCart(${item.id})">
                        Savatchaga
                    </button>
                    <button class="btn btn-outline" style="padding: 7px 10px; font-size: 11px;" onclick="toggleWishlist(${item.id})">
                        O‘chirish
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// 8. DRAWER & MODAL BOSHQARUVI
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const wishlistDrawer = document.getElementById('wishlistDrawer');
const wishlistOverlay = document.getElementById('wishlistOverlay');

document.getElementById('cartOpenBtn').addEventListener('click', () => {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('active');
});

function closeCart() {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('active');
}
document.getElementById('closeCartBtn').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

document.getElementById('wishlistOpenBtn').addEventListener('click', () => {
    wishlistDrawer.classList.add('open');
    wishlistOverlay.classList.add('active');
});

function closeWishlist() {
    wishlistDrawer.classList.remove('open');
    wishlistOverlay.classList.remove('active');
}
document.getElementById('closeWishlistBtn').addEventListener('click', closeWishlist);
wishlistOverlay.addEventListener('click', closeWishlist);

// Mobile menu
document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('navbar').classList.toggle('open');
});

// 9. BUYURTMA BERISH (CHECKOUT)
const checkoutModal = document.getElementById('checkoutModal');
const successModal = document.getElementById('successModal');

document.getElementById('openCheckoutBtn').addEventListener('click', () => {
    if (cart.length === 0) return;
    closeCart();

    const summaryBox = document.getElementById('orderSummaryBox');
    summaryBox.innerHTML = cart.map(item => `
        <div class="summary-line">
            <span>${item.name} (<strong>${item.size}</strong>) x ${item.quantity}</span>
            <span>${formatPrice(item.price * item.quantity)}</span>
        </div>
    `).join('');

    document.getElementById('checkoutTotalAmount').textContent = formatPrice(getCartTotal());
    checkoutModal.classList.add('active');
});

document.getElementById('closeCheckoutModal').addEventListener('click', () => {
    checkoutModal.classList.remove('active');
});

document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const address = document.getElementById('customerAddress').value.trim();
    const total = formatPrice(getCartTotal());

    // Buyurtma yuborildi
    checkoutModal.classList.remove('active');
    document.getElementById('successMessageText').innerHTML = `
        Hurmatli <strong>${name}</strong>, sizning <strong>${total}</strong> qiymatidagi buyurtmangiz muvaffaqiyatli qabul qilindi!<br><br>
        Yetkazib berish manzili: <em>${address}</em>.<br>
        Tez orada <strong>${phone}</strong> raqamiga operatorimiz qo‘ng‘iroq qiladi.
    `;
    successModal.classList.add('active');

    // Savatchani tozalash
    cart = [];
    saveCart();
    e.target.reset();
});

document.getElementById('closeSuccessModal').addEventListener('click', () => {
    successModal.classList.remove('active');
});

// 10. HERO PARTICLES & HEADER SCROLL EFFECT
function createHeroParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 22; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 4 + 2;
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.left = `${Math.random() * 100}%`;
        p.style.animationDuration = `${Math.random() * 10 + 8}s`;
        p.style.animationDelay = `${Math.random() * 5}s`;
        container.appendChild(p);
    }
}

window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    header.classList.toggle('scrolled', window.scrollY > 40);
});

// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    createHeroParticles();
    renderCarousel();
    applyFiltersAndRender();
    updateCartUI();
    updateWishlistUI();
});