// Sample image data
const images = [
    {
        id: 1,
        src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
        title: "Mountain Vista",
        category: "nature",
        description: "Breathtaking mountain landscape at sunrise"
    },
    {
        id: 2,
        src: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=600&h=400&fit=crop",
        title: "Modern Architecture",
        category: "architecture",
        description: "Contemporary building with geometric design"
    },
    {
        id: 3,
        src: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=400&fit=crop",
        title: "Abstract Colors",
        category: "abstract",
        description: "Vibrant abstract composition"
    },
    {
        id: 4,
        src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
        title: "Portrait Study",
        category: "portrait",
        description: "Artistic portrait photography"
    },
    {
        id: 5,
        src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop",
        title: "Forest Path",
        category: "nature",
        description: "Serene forest trail in autumn"
    },
    {
        id: 6,
        src: "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=600&h=400&fit=crop",
        title: "City Skyline",
        category: "architecture",
        description: "Urban skyline at twilight"
    },
    {
        id: 7,
        src: "https://images.unsplash.com/photo-1557683316-973673baf926?w=600&h=400&fit=crop",
        title: "Gradient Flow",
        category: "abstract",
        description: "Smooth gradient transitions"
    },
    {
        id: 8,
        src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=400&fit=crop",
        title: "Natural Portrait",
        category: "portrait",
        description: "Elegant natural light portrait"
    },
    {
        id: 9,
        src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
        title: "Ocean Waves",
        category: "nature",
        description: "Powerful ocean waves crashing"
    },
    {
        id: 10,
        src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop",
        title: "Glass Building",
        category: "architecture",
        description: "Reflective glass architecture"
    },
    {
        id: 11,
        src: "https://images.unsplash.com/photo-1549490349-8643362247b5?w=600&h=400&fit=crop",
        title: "Color Explosion",
        category: "abstract",
        description: "Dynamic color composition"
    },
    {
        id: 12,
        src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=400&fit=crop",
        title: "Classic Portrait",
        category: "portrait",
        description: "Timeless portrait style"
    }
];

// Gallery state
let currentFilter = 'all';
let currentPage = 0;
let itemsPerPage = 6;
let currentLightboxIndex = 0;
let filteredImages = images;

// DOM elements
const galleryGrid = document.getElementById('galleryGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const prevPageBtn = document.getElementById('prevPage');
const nextPageBtn = document.getElementById('nextPage');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCategory = document.getElementById('lightboxCategory');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

// Initialize gallery
function initGallery() {
    renderGallery();
    setupEventListeners();
}

// Render gallery items
function renderGallery() {
    galleryGrid.innerHTML = '';
    
    const startIndex = currentPage * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageImages = filteredImages.slice(startIndex, endIndex);

    pageImages.forEach((image, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `
            <img src="${image.src}" alt="${image.title}" loading="lazy">
            <div class="item-overlay">
                <div class="item-title">${image.title}</div>
                <div class="item-category">${image.category}</div>
            </div>
        `;
        
        item.addEventListener('click', () => openLightbox(startIndex + index));
        galleryGrid.appendChild(item);
    });

    updateNavButtons();
}

// Filter images
function filterImages(category) {
    currentFilter = category;
    currentPage = 0;
    
    if (category === 'all') {
        filteredImages = images;
    } else {
        filteredImages = images.filter(img => img.category === category);
    }
    
    renderGallery();
}

// Update navigation buttons
function updateNavButtons() {
    const totalPages = Math.ceil(filteredImages.length / itemsPerPage);
    prevPageBtn.disabled = currentPage === 0;
    nextPageBtn.disabled = currentPage >= totalPages - 1;
}

// Open lightbox
function openLightbox(index) {
    currentLightboxIndex = index;
    const image = filteredImages[index];
    
    lightboxImg.src = image.src;
    lightboxTitle.textContent = image.title;
    lightboxCategory.textContent = image.category;
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close lightbox
function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Navigate lightbox
function navigateLightbox(direction) {
    if (direction === 'prev') {
        currentLightboxIndex = currentLightboxIndex > 0 ? currentLightboxIndex - 1 : filteredImages.length - 1;
    } else {
        currentLightboxIndex = currentLightboxIndex < filteredImages.length - 1 ? currentLightboxIndex + 1 : 0;
    }
    
    const image = filteredImages[currentLightboxIndex];
    lightboxImg.src = image.src;
    lightboxTitle.textContent = image.title;
    lightboxCategory.textContent = image.category;
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterImages(btn.dataset.filter);
        });
    });

    // Navigation buttons
    prevPageBtn.addEventListener('click', () => {
        if (currentPage > 0) {
            currentPage--;
            renderGallery();
        }
    });

    nextPageBtn.addEventListener('click', () => {
        const totalPages = Math.ceil(filteredImages.length / itemsPerPage);
        if (currentPage < totalPages - 1) {
            currentPage++;
            renderGallery();
        }
    });

    // Lightbox controls
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => navigateLightbox('prev'));
    lightboxNext.addEventListener('click', () => navigateLightbox('next'));

    // Close lightbox on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('active')) {
            switch(e.key) {
                case 'Escape':
                    closeLightbox();
                    break;
                case 'ArrowLeft':
                    navigateLightbox('prev');
                    break;
                case 'ArrowRight':
                    navigateLightbox('next');
                    break;
            }
        }
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initGallery);