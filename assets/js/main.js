// AutoTrendHub Main JavaScript

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeComponents();
    
    // Set active navigation
    setActiveNavigation();
    
    // Initialize lazy loading
    initializeLazyLoading();
    
    // Initialize smooth scrolling
    initializeSmoothScrolling();
    
    // Initialize news ticker
    initializeNewsTicker();
    
    // Initialize category filters
    initializeCategoryFilters();
});

// Initialize all components
function initializeComponents() {
    console.log('AutoTrendHub website initialized');
    
    // Initialize dropdowns
    initializeDropdowns();
    
    // Initialize forms
    initializeForms();
    
    // Initialize search functionality
    initializeSearch();
}

// Set active navigation based on current page
function setActiveNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        // Handle both full path and just filename
        const linkPage = href.split('/').pop();
        
        if (linkPage === currentPage || 
            (currentPage === '' && linkPage === 'index.html') ||
            (currentPage === 'index.html' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Initialize lazy loading for images
function initializeLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    
                    // Handle both data-src and loading="lazy" attributes
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                    }
                    
                    // Add loaded class for fade-in effect
                    img.addEventListener('load', function() {
                        this.classList.add('loaded');
                    });
                    
                    // Handle error case
                    img.addEventListener('error', function() {
                        this.classList.add('error');
                        console.warn('Failed to load image:', this.src);
                    });
                    
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px', // Start loading 50px before image enters viewport
            threshold: 0.01
        });

        // Observe images with data-src attribute
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => {
            img.classList.add('lazy');
            imageObserver.observe(img);
        });
        
        // Also observe images with loading="lazy" for better performance
        const nativeLazyImages = document.querySelectorAll('img[loading="lazy"]');
        nativeLazyImages.forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
            img.classList.remove('lazy');
        });
    }
}

// Initialize smooth scrolling for anchor links
function initializeSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize dropdown functionality
function initializeDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        const menu = dropdown.querySelector('.dropdown-menu');
        
        if (toggle && menu) {
            toggle.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                // Close other dropdowns
                dropdowns.forEach(otherDropdown => {
                    if (otherDropdown !== dropdown) {
                        otherDropdown.classList.remove('active');
                    }
                });
                
                // Toggle current dropdown
                dropdown.classList.toggle('active');
            });
        }
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function() {
        dropdowns.forEach(dropdown => {
            dropdown.classList.remove('active');
        });
    });
}

// Initialize form functionality
function initializeForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        // Add form validation
        form.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
            }
        });
        
        // Add real-time validation
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    });
}

// Form validation function
function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

// Field validation function
function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name || field.id;
    let isValid = true;
    let errorMessage = '';
    
    // Remove existing error messages
    const existingError = field.parentNode.querySelector('.form-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = `${fieldName} is required`;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    
    // Display error message
    if (!isValid) {
        const errorElement = document.createElement('div');
        errorElement.className = 'form-error';
        errorElement.textContent = errorMessage;
        field.parentNode.appendChild(errorElement);
        field.classList.add('error');
    } else {
        field.classList.remove('error');
    }
    
    return isValid;
}

// Initialize search functionality
function initializeSearch() {
    const searchInputs = document.querySelectorAll('.search-input');
    
    searchInputs.forEach(input => {
        input.addEventListener('input', function() {
            const query = this.value.toLowerCase().trim();
            
            if (query.length > 2) {
                // Show search suggestions
                showSearchSuggestions(this, query);
            } else {
                hideSearchSuggestions(this);
            }
        });
        
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                const query = this.value.trim();
                if (query.length > 0) {
                    // Redirect to reviews page with search query
                    window.location.href = `reviews.html?search=${encodeURIComponent(query)}`;
                }
            }
        });
        
        // Close suggestions when clicking outside
        input.addEventListener('blur', function() {
            setTimeout(() => {
                hideSearchSuggestions(this);
            }, 200);
        });
    });
}

// Show search suggestions
function showSearchSuggestions(input, query) {
    // Remove existing suggestions
    hideSearchSuggestions(input);
    
    // Sample suggestions (will be replaced with actual data in later tasks)
    const suggestions = [
        'Electric Vehicles',
        'Hybrid Cars',
        'Car Reviews',
        'EV Charging',
        'Tesla Reviews',
        'Toyota Hybrid'
    ].filter(item => item.toLowerCase().includes(query.toLowerCase()));
    
    if (suggestions.length > 0) {
        const suggestionsBox = document.createElement('div');
        suggestionsBox.className = 'search-suggestions';
        
        suggestions.slice(0, 5).forEach(suggestion => {
            const item = document.createElement('a');
            item.href = `reviews.html?search=${encodeURIComponent(suggestion)}`;
            item.className = 'search-suggestion-item';
            item.textContent = suggestion;
            suggestionsBox.appendChild(item);
        });
        
        input.parentElement.appendChild(suggestionsBox);
    }
}

// Hide search suggestions
function hideSearchSuggestions(input) {
    const existingSuggestions = input.parentElement.querySelector('.search-suggestions');
    if (existingSuggestions) {
        existingSuggestions.remove();
    }
}

// Utility function to show loading state
function showLoading(element) {
    const loadingHTML = '<div class="loading"></div>';
    element.innerHTML = loadingHTML;
}

// Utility function to hide loading state
function hideLoading(element, content) {
    element.innerHTML = content;
}

// Utility function to show alert messages
function showAlert(message, type = 'info') {
    const alertElement = document.createElement('div');
    alertElement.className = `alert alert-${type}`;
    alertElement.textContent = message;
    
    // Insert at the top of the main content
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.insertBefore(alertElement, mainContent.firstChild);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            alertElement.remove();
        }, 5000);
    }
}

// Utility function to format dates
function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Utility function to truncate text
function truncateText(text, maxLength) {
    if (text.length <= maxLength) {
        return text;
    }
    return text.substring(0, maxLength).trim() + '...';
}

// Initialize news ticker
function initializeNewsTicker() {
    const tickerItems = document.querySelector('.ticker-items');
    
    if (tickerItems) {
        // Clone ticker items for seamless loop
        const tickerContent = tickerItems.innerHTML;
        tickerItems.innerHTML = tickerContent + tickerContent;
    }
}

// Initialize category filtering
function initializeCategoryFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const reviewCards = document.querySelectorAll('.review-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update active button and ARIA attributes
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            });
            this.classList.add('active');
            this.setAttribute('aria-pressed', 'true');
            
            // Filter review cards
            reviewCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (category === 'all' || cardCategory === category) {
                    card.style.display = 'flex';
                    // Add fade-in animation
                    card.style.animation = 'fadeIn 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
        
        // Add keyboard navigation support
        button.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
}

// Export functions for use in other scripts
window.AutoTrendHub = {
    showAlert,
    showLoading,
    hideLoading,
    formatDate,
    truncateText,
    validateForm,
    validateField
};

// Initialize Reviews Page functionality
function initializeReviewsPage() {
    // Check if we're on the reviews page
    const reviewsGrid = document.getElementById('reviewsGrid');
    if (!reviewsGrid) return;
    
    // Initialize reviews search
    initializeReviewsSearch();
    
    // Initialize reviews filtering
    initializeReviewsFiltering();
    
    // Check for URL search parameter
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    if (searchQuery) {
        const searchInput = document.getElementById('reviewsSearch');
        if (searchInput) {
            searchInput.value = searchQuery;
            filterReviewsBySearch(searchQuery);
        }
    }
}

// Initialize reviews search functionality
function initializeReviewsSearch() {
    const searchInput = document.getElementById('reviewsSearch');
    if (!searchInput) return;
    
    let searchTimeout;
    
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase().trim();
        
        // Debounce search
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            filterReviewsBySearch(query);
        }, 300);
    });
    
    // Handle Enter key for search
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const query = this.value.toLowerCase().trim();
            filterReviewsBySearch(query);
        }
    });
}

// Filter reviews by search query
function filterReviewsBySearch(query) {
    const searchInput = document.getElementById('reviewsSearch');
    const activeCategory = searchInput ? searchInput.dataset.activeCategory || 'all' : 'all';
    
    // Use combined filter function
    filterReviews(activeCategory, query);
}

// Initialize reviews filtering by category
function initializeReviewsFiltering() {
    const filterButtons = document.querySelectorAll('.reviews-filter-section .filter-btn');
    const searchInput = document.getElementById('reviewsSearch');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update active button and ARIA attributes
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            });
            this.classList.add('active');
            this.setAttribute('aria-pressed', 'true');
            
            // Store current category for combined filtering
            if (searchInput) {
                searchInput.dataset.activeCategory = category;
            }
            
            // Apply category filter (respecting any active search)
            const searchQuery = searchInput ? searchInput.value.toLowerCase().trim() : '';
            filterReviews(category, searchQuery);
        });
        
        // Add keyboard navigation support
        button.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
}

// Filter reviews by category
function filterReviewsByCategory(category) {
    const searchInput = document.getElementById('reviewsSearch');
    const searchQuery = searchInput ? searchInput.value.toLowerCase().trim() : '';
    filterReviews(category, searchQuery);
}

// Combined filter function for both category and search
function filterReviews(category, searchQuery) {
    const reviewCards = document.querySelectorAll('.review-card');
    const noResults = document.getElementById('noResults');
    let visibleCount = 0;
    
    reviewCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        const title = card.querySelector('.card-title').textContent.toLowerCase();
        const text = card.querySelector('.card-text').textContent.toLowerCase();
        const categoryText = card.querySelector('.review-category').textContent.toLowerCase();
        
        // Check category match
        const categoryMatch = !category || category === 'all' || cardCategory === category;
        
        // Check search match
        const searchMatch = !searchQuery || 
                           title.includes(searchQuery) || 
                           text.includes(searchQuery) || 
                           categoryText.includes(searchQuery);
        
        // Show card only if both conditions are met
        if (categoryMatch && searchMatch) {
            card.style.display = 'flex';
            card.style.animation = 'fadeIn 0.5s ease';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });
    
    // Show/hide no results message
    if (noResults) {
        noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }
}

// Update DOMContentLoaded to include reviews page initialization
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeComponents();
    
    // Set active navigation
    setActiveNavigation();
    
    // Initialize lazy loading
    initializeLazyLoading();
    
    // Initialize smooth scrolling
    initializeSmoothScrolling();
    
    // Initialize news ticker
    initializeNewsTicker();
    
    // Initialize category filters
    initializeCategoryFilters();
    
    // Initialize reviews page
    initializeReviewsPage();
});
