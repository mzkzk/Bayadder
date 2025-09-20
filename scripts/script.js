// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initScrollToTop();
    initContactForm();
    initMobileMenu();
    initSmoothScroll();
    updateFooterYear();
    initParallaxEffect();
    initProductHover();
    initAnimations();
    initLanguageSwitcher();
});

// Scroll to Top functionality
function initScrollToTop() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    if (!scrollToTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.remove('opacity-0', 'invisible');
            scrollToTopBtn.classList.add('opacity-100', 'visible');
        } else {
            scrollToTopBtn.classList.add('opacity-0', 'invisible');
            scrollToTopBtn.classList.remove('opacity-100', 'visible');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Contact Form functionality
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');
    if (!contactForm || !formMessage) return;

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Disable submit button and show loading state
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';
        
        try {
            const formData = new FormData(contactForm);
            const response = await fetch('send_email.php', {
                method: 'POST',
                body: formData
            });
            
            const result = await response.json();
            
            // Show message
            formMessage.classList.remove('hidden');
            formMessage.classList.remove('success', 'error');
            
            if (result.success) {
                formMessage.classList.add('success');
                contactForm.reset();
            } else {
                formMessage.classList.add('error');
            }
            
            formMessage.textContent = result.message;
            
            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.classList.add('hidden');
            }, 5000);
            
        } catch (error) {
            formMessage.classList.remove('hidden');
            formMessage.classList.add('error');
            formMessage.textContent = 'An error occurred. Please try again later.';
        } finally {
            // Re-enable submit button
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
        }
    });
}

// Mobile Menu functionality
function initMobileMenu() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');

    if (!mobileMenuButton || !mobileMenu || !menuIcon || !closeIcon) return;

    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        menuIcon.classList.toggle('hidden');
        closeIcon.classList.toggle('hidden');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileMenuButton.contains(e.target) && !mobileMenu.contains(e.target)) {
            mobileMenu.classList.add('hidden');
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
        }
    });
}

// Smooth Scroll functionality
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Update footer year
function updateFooterYear() {
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Navbar background change on scroll
const navbar = document.getElementById('navbar');
const scrollThreshold = 50;

window.addEventListener('scroll', () => {
    if (window.scrollY > scrollThreshold) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Parallax effect for hero section
function initParallaxEffect() {
    const heroSection = document.getElementById('home');
    if (!heroSection) return;

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        heroSection.style.backgroundPositionY = `${scrolled * 0.5}px`;
    });
}

// Product hover effect
function initProductHover() {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
            card.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.1)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.05)';
        });
    });
}

// Initialize animations
function initAnimations() {
    // Animate elements when they come into view
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.service-card, .product-card, .section-title, .section-subtitle');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            
            if (elementTop < window.innerHeight && elementBottom > 0) {
                element.classList.add('animate-fade-in');
            }
        });
    };

    // Initial check
    animateOnScroll();

    // Check on scroll
    window.addEventListener('scroll', animateOnScroll);
}

// Add loading animation for images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', () => {
            img.classList.add('loaded');
        });
    });
});

// Language Switcher functionality
function initLanguageSwitcher() {
    const languageSwitcher = document.getElementById('language-switcher');
    const languageDropdown = document.getElementById('language-dropdown');
    const currentLang = document.querySelector('.current-lang');
    const langOptions = document.querySelectorAll('.lang-option');
    const htmlElement = document.documentElement;

    // Set initial language from localStorage or default to English
    let currentLanguage = localStorage.getItem('language') || 'en';
    updateLanguage(currentLanguage);

    // Toggle language dropdown
    languageSwitcher.addEventListener('click', () => {
        languageDropdown.classList.toggle('hidden');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!languageSwitcher.contains(e.target) && !languageDropdown.contains(e.target)) {
            languageDropdown.classList.add('hidden');
        }
    });

    // Handle language selection
    langOptions.forEach(option => {
        option.addEventListener('click', () => {
            const lang = option.dataset.lang;
            updateLanguage(lang);
            languageDropdown.classList.add('hidden');
        });
    });
}

// Update language function
function updateLanguage(lang) {
    // Update HTML dir attribute
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;

    // Update current language display
    const currentLang = document.querySelector('.current-lang');
    if (currentLang) {
        currentLang.textContent = lang.toUpperCase();
    }

    // Update all translatable elements
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.dataset.i18n;
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    // Update image sources
    document.querySelectorAll('[data-i18n-src]').forEach(element => {
        const key = element.dataset.i18nSrc;
        if (translations[lang][key]) {
            element.src = translations[lang][key];
        }
    });

    // Update image alt texts
    document.querySelectorAll('[data-i18n-alt]').forEach(element => {
        const key = element.dataset.i18nAlt;
        if (translations[lang][key]) {
            element.alt = translations[lang][key];
        }
    });

    // Update favicon
    const favicon = document.querySelector('link[rel="icon"]');
    if (favicon && translations[lang]['company.favicon']) {
        favicon.href = translations[lang]['company.favicon'];
    }

    // Update document title
    document.title = `${translations[lang]['company.name']} - Agricultural Solutions`;

    // Update font family for Arabic
    if (lang === 'ar') {
        document.body.classList.remove('font-inter');
        document.body.classList.add('font-cairo');
    } else {
        document.body.classList.remove('font-cairo');
        document.body.classList.add('font-inter');
    }

    // Save language preference
    localStorage.setItem('language', lang);

    // Refresh products section to update titles in the new language
    if (typeof updateProductsSection === 'function') {
    
            // Update company information
            updateCompanyInfo();
            
            // Update products section
            updateProductsSection();
            
            // Update services section
            updateServicesSection();

}
} 