// API Configuration
const API_BASE_URL = 'https://admin.bayadder.com/api';

// API Helper Functions
class BayadderAPI {
    constructor() {
        this.baseURL = API_BASE_URL;
    }

    // Generic fetch method with error handling
    async fetchData(endpoint, options = {}) {
        try {
            const response = await fetch(`${this.baseURL}${endpoint}`, options);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    // Get all products
    async getProducts() {
        return this.fetchData('/products');
    }

    // Get products by category
    async getProductsByCategory(categoryName) {
        const products = await this.getProducts();
        return products.filter(product => 
            product.category && product.category.slug === categoryName.toLowerCase()
        );
    }

    // Get all categories
    async getCategories() {
        return this.fetchData('/categories');
    }

    // Get all sections
    async getSections() {
        return this.fetchData('/sections');
    }

    // Get sections by category
    async getSectionsByCategory(categoryId) {
        return this.fetchData(`/categories/${categoryId}/sections`);
    }

    // Get company information
    async getCompany() {
        return this.fetchData('/company');
    }

    // Update company information
    async updateCompany(companyData) {
        return this.fetchData('/company', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(companyData)
        });
    }

    // Get all services
    async getServices() {
        return this.fetchData('/services');
    }

    // Get service by ID
    async getService(id) {
        return this.fetchData(`/services/${id}`);
    }

    // Create new service
    async createService(serviceData) {
        const formData = new FormData();
        formData.append('title_en', serviceData.title_en);
        formData.append('title_ar', serviceData.title_ar);
        formData.append('description_en', serviceData.description_en);
        formData.append('description_ar', serviceData.description_ar);
        
        if (serviceData.image) {
            if (serviceData.image instanceof File) {
                formData.append('image', serviceData.image);
            } else {
                formData.append('image', serviceData.image);
            }
        }
        
        const response = await fetch(`${this.baseURL}/services`, {
            method: 'POST',
            body: formData
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return response.json();
    }

    // Update service
    async updateService(id, serviceData) {
        const formData = new FormData();
        formData.append('title_en', serviceData.title_en);
        formData.append('title_ar', serviceData.title_ar);
        formData.append('description_en', serviceData.description_en);
        formData.append('description_ar', serviceData.description_ar);
        
        if (serviceData.image) {
            if (serviceData.image instanceof File) {
                formData.append('image', serviceData.image);
            } else {
                formData.append('image', serviceData.image);
            }
        }
        
        const response = await fetch(`${this.baseURL}/services/${id}`, {
            method: 'PUT',
            body: formData
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return response.json();
    }

    // Delete service
    async deleteService(id) {
        return this.fetchData(`/services/${id}`, {
            method: 'DELETE'
        });
    }
}

// Initialize API instance
const api = new BayadderAPI();

// Product Display Functions
function createProductCard(product) {
    const productCard = document.createElement('div');
    productCard.className = 'gallery-item';
    productCard.setAttribute('data-product-id', product.id);
    productCard.setAttribute('data-section', product.section ? product.section.slug : '');

    // Create image path - handle both relative and absolute paths
    let imagePath = product.picture || 'images/placeholder.jpg';
    if (imagePath.startsWith('images/')) {
        imagePath = '../' + imagePath;
    }

    productCard.innerHTML = `
        <div class="product-image">
            <img src="${imagePath}" alt="${product.name}" onerror="this.src='../images/placeholder.jpg'">
        </div>
        <div class="product-info p-6">
            <h3 class="text-xl font-semibold text-text-dark mb-2">${product.name}</h3>
            <p class="product-section text-sm text-primary font-medium mb-2">
                ${product.section ? product.section.name : 'General'}
            </p>
            <p class="product-description text-text-light text-sm leading-relaxed">
                ${product.description || 'No description available.'}
            </p>
        </div>
    `;

    return productCard;
}

// Service Display Functions
function createServiceCard(service) {
    const serviceCard = document.createElement('div');
    serviceCard.className = 'service-card group block rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition';
    
    // Get current language
    const currentLang = document.documentElement.lang || localStorage.getItem('language') || 'en';
    
    // Get service details based on current language
    let serviceTitle, serviceDesc;
    
    if (currentLang === 'ar') {
        serviceTitle = service.title_ar || service.title_en || service.title;
        serviceDesc = service.description_ar || service.description_en || service.description;
    } else {
        serviceTitle = service.title_en || service.title_ar || service.title;
        serviceDesc = service.description_en || service.description_ar || service.description;
    }
    
    serviceCard.innerHTML = `
        <div class="overflow-hidden">
            <img src="${service.image || 'https://via.placeholder.com/400x300'}" alt="${serviceTitle}" class="w-full h-72 object-cover transition-transform duration-300 group-hover:scale-105" />
        </div>
        <div class="p-6">
            <h3 class="text-xl font-semibold text-text-dark mb-3">${serviceTitle}</h3>
            <p class="text-text-light">${serviceDesc}</p>
        </div>
    `;
    
    return serviceCard;
}

// Load products for a specific category
async function loadProductsForCategory(categorySlug) {
    try {
        // Show loading state
        const container = document.querySelector('.products-grid, .gallery-grid, .product-grid');
        if (container) {
            container.innerHTML = '<div class="loading-message text-center py-8">Loading products...</div>';
        }

        // Fetch products for the category
        const products = await api.getProductsByCategory(categorySlug);
        
        if (container) {
            container.innerHTML = ''; // Clear loading message
            
            if (products.length === 0) {
                container.innerHTML = '<div class="no-products text-center py-8">No products found for this category.</div>';
                return;
            }

            // Create and append product cards
            products.forEach(product => {
                const productCard = createProductCard(product);
                container.appendChild(productCard);
            });
        }

        // Update product count if element exists
        const countElement = document.querySelector('.product-count');
        if (countElement) {
            countElement.textContent = `${products.length} products found`;
        }

    } catch (error) {
        console.error('Error loading products:', error);
        const container = document.querySelector('.products-grid, .gallery-grid, .product-grid');
        if (container) {
            container.innerHTML = '<div class="error-message text-center py-8 text-red-600">Error loading products. Please try again later.</div>';
        }
    }
}

// Load services for the services section
async function loadServicesSection() {
    try {
        const container = document.querySelector('#services .grid');
        if (!container) return;
        
        // Show loading state
        container.innerHTML = `
            <div class="text-center col-span-3 py-12">
                <div class="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
                <p class="text-text-light">Loading services...</p>
            </div>
        `;
        
        // Fetch services from the backend
        const services = await api.getServices();
        
        // Clear container
        container.innerHTML = '';
        
        // Render each service
        services.forEach(service => {
            const serviceCard = createServiceCard(service);
            container.appendChild(serviceCard);
        });
        
        // If no services, show placeholder
        if (services.length === 0) {
            container.innerHTML = '<div class="text-center col-span-3 py-12 text-text-light">No services available.</div>';
        }
    } catch (error) {
        console.error('Error loading services:', error);
        const container = document.querySelector('#services .grid');
        if (container) {
            container.innerHTML = `
                <div class="text-center col-span-3 py-12 text-red-500">
                    <i class="fas fa-exclamation-circle text-3xl mb-2"></i>
                    <p>Error loading services. Please try again later.</p>
                </div>
            `;
        }
    }
}

// Filter products by section
function filterProductsBySection(sectionSlug) {
    const products = document.querySelectorAll('[data-product-id]');
    
    products.forEach(product => {
        const productSection = product.getAttribute('data-section');
        if (sectionSlug === 'all' || productSection === sectionSlug) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// Search products
function searchProducts(searchTerm) {
    const products = document.querySelectorAll('[data-product-id]');
    const term = searchTerm.toLowerCase();
    
    products.forEach(product => {
        const name = product.querySelector('h3').textContent.toLowerCase();
        const description = product.querySelector('.product-description').textContent.toLowerCase();
        const section = product.querySelector('.product-section').textContent.toLowerCase();
        
        if (name.includes(term) || description.includes(term) || section.includes(term)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// Initialize page based on current URL
function initializePage() {
    const currentPage = window.location.pathname;
    
    if (currentPage.includes('fertilizers.html')) {
        loadProductsForCategory('fertilizers');
    } else if (currentPage.includes('pesticides.html')) {
        loadProductsForCategory('pesticides');
    } else if (currentPage.includes('seeds.html')) {
        loadProductsForCategory('seeds');
    } else if (currentPage.includes('index.html') || currentPage === '/') {
        loadServicesSection();
    }
}

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    
    // Add search functionality if search input exists
    const searchInput = document.querySelector('#product-search, .search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            searchProducts(e.target.value);
        });
    }
    
    // Add section filter functionality if filter exists
    const sectionFilter = document.querySelector('#section-filter, .section-filter');
    if (sectionFilter) {
        sectionFilter.addEventListener('change', function(e) {
            filterProductsBySection(e.target.value);
        });
    }
});

// Export for use in other scripts
window.BayadderAPI = BayadderAPI;
window.api = api;
window.loadProductsForCategory = loadProductsForCategory;
window.loadServicesSection = loadServicesSection;
window.filterProductsBySection = filterProductsBySection;
window.searchProducts = searchProducts;