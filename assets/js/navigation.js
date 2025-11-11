// AutoTrendHub Navigation JavaScript

// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
});

// Initialize navigation functionality
function initializeNavigation() {
    initializeMobileNavigation();
    initializeDesktopNavigation();
    handleNavigationScroll();
}

// Initialize mobile navigation
function initializeMobileNavigation() {
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');
    const mobileNavClose = document.querySelector('.mobile-nav-close');
    
    // Hamburger menu click handler
    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', function() {
            toggleMobileNav();
        });
    }
    
    // Mobile nav overlay click handler
    if (mobileNavOverlay) {
        mobileNavOverlay.addEventListener('click', function() {
            closeMobileNav();
        });
    }
    
    // Mobile nav close button handler
    if (mobileNavClose) {
        mobileNavClose.addEventListener('click', function() {
            closeMobileNav();
        });
    }
    
    // Close mobile nav when clicking on nav links
    const mobileNavLinks = document.querySelectorAll('.mobile-nav .nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            closeMobileNav();
        });
    });
    
    // Handle escape key to close mobile nav
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeMobileNav();
        }
    });
    
    // Trap focus within mobile nav when open
    if (mobileNav) {
        mobileNav.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                trapFocusInMobileNav(e);
            }
        });
    }
}

// Trap focus within mobile navigation for accessibility
function trapFocusInMobileNav(e) {
    const mobileNav = document.querySelector('.mobile-nav');
    if (!mobileNav || !mobileNav.classList.contains('active')) {
        return;
    }
    
    const focusableElements = mobileNav.querySelectorAll(
        'button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
    } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
    }
}

// Toggle mobile navigation
function toggleMobileNav() {
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    
    if (mobileNav && mobileNavOverlay) {
        const isActive = mobileNav.classList.contains('active');
        
        if (isActive) {
            closeMobileNav();
        } else {
            openMobileNav();
        }
    }
}

// Open mobile navigation
function openMobileNav() {
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const mobileNavClose = document.querySelector('.mobile-nav-close');
    
    if (mobileNav && mobileNavOverlay) {
        mobileNav.classList.add('active');
        mobileNavOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Update ARIA attributes for accessibility
        mobileNav.setAttribute('aria-hidden', 'false');
        mobileNavOverlay.setAttribute('aria-hidden', 'false');
        
        // Animate hamburger menu
        if (hamburgerMenu) {
            hamburgerMenu.classList.add('active');
            hamburgerMenu.setAttribute('aria-expanded', 'true');
            hamburgerMenu.setAttribute('aria-label', 'Close navigation menu');
        }
        
        // Set focus to close button for accessibility
        if (mobileNavClose) {
            setTimeout(function() {
                mobileNavClose.focus();
            }, 100);
        }
    }
}

// Close mobile navigation
function closeMobileNav() {
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    
    if (mobileNav && mobileNavOverlay) {
        mobileNav.classList.remove('active');
        mobileNavOverlay.classList.remove('active');
        document.body.style.overflow = '';
        
        // Update ARIA attributes for accessibility
        mobileNav.setAttribute('aria-hidden', 'true');
        mobileNavOverlay.setAttribute('aria-hidden', 'true');
        
        // Reset hamburger menu
        if (hamburgerMenu) {
            hamburgerMenu.classList.remove('active');
            hamburgerMenu.setAttribute('aria-expanded', 'false');
            hamburgerMenu.setAttribute('aria-label', 'Open navigation menu');
            
            // Return focus to hamburger menu for accessibility
            hamburgerMenu.focus();
        }
    }
}

// Initialize desktop navigation
function initializeDesktopNavigation() {
    const navLinks = document.querySelectorAll('.nav-desktop .nav-link');
    
    navLinks.forEach(link => {
        // Add hover effects
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-1px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Handle navigation scroll effects
function handleNavigationScroll() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    if (header) {
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Add/remove scrolled class for styling
            if (scrollTop > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            // Hide/show header on scroll (optional)
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                // Scrolling down
                header.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up
                header.style.transform = 'translateY(0)';
            }
            
            lastScrollTop = scrollTop;
        });
    }
}

// Set active navigation item
function setActiveNavItem(page) {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        
        const href = link.getAttribute('href');
        if (href === page || (page === 'index.html' && href === '/')) {
            link.classList.add('active');
        }
    });
}

// Navigation breadcrumb functionality
function updateBreadcrumb(items) {
    const breadcrumb = document.querySelector('.breadcrumb');
    
    if (breadcrumb && items && items.length > 0) {
        let breadcrumbHTML = '';
        
        items.forEach((item, index) => {
            if (index === items.length - 1) {
                // Last item (current page)
                breadcrumbHTML += `<span class="breadcrumb-current">${item.text}</span>`;
            } else {
                // Navigation items
                breadcrumbHTML += `<a href="${item.url}" class="breadcrumb-link">${item.text}</a>`;
                breadcrumbHTML += '<span class="breadcrumb-separator">/</span>';
            }
        });
        
        breadcrumb.innerHTML = breadcrumbHTML;
    }
}

// Search functionality in navigation
function initializeNavigationSearch() {
    const searchForm = document.querySelector('.nav-search-form');
    const searchInput = document.querySelector('.nav-search-input');
    
    if (searchForm && searchInput) {
        // Handle search form submission
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const query = searchInput.value.trim();
            
            if (query.length > 0) {
                performSearch(query);
            }
        });
        
        // Handle search input changes
        searchInput.addEventListener('input', function() {
            const query = this.value.trim();
            
            if (query.length > 2) {
                showSearchSuggestions(query);
            } else {
                hideSearchSuggestions();
            }
        });
        
        // Handle search input focus/blur
        searchInput.addEventListener('focus', function() {
            const query = this.value.trim();
            if (query.length > 2) {
                showSearchSuggestions(query);
            }
        });
        
        searchInput.addEventListener('blur', function() {
            // Delay hiding to allow clicking on suggestions
            setTimeout(function() {
                hideSearchSuggestions();
            }, 200);
        });
    }
}

// Perform search function
function performSearch(query) {
    // This will be implemented in later tasks
    console.log('Performing search for:', query);
    
    // For now, redirect to reviews page with search parameter
    window.location.href = `reviews.html?search=${encodeURIComponent(query)}`;
}

// Show search suggestions
function showSearchSuggestions(query) {
    const searchResults = document.querySelector('.search-results');
    
    if (searchResults) {
        // This will be implemented with actual search data in later tasks
        const suggestions = [
            'Electric Vehicles',
            'Hybrid Cars',
            'Car Reviews',
            'EV Charging'
        ].filter(item => item.toLowerCase().includes(query.toLowerCase()));
        
        if (suggestions.length > 0) {
            let suggestionsHTML = '<ul class="search-suggestions">';
            suggestions.forEach(suggestion => {
                suggestionsHTML += `<li class="search-suggestion-item">
                    <a href="reviews.html?search=${encodeURIComponent(suggestion)}">${suggestion}</a>
                </li>`;
            });
            suggestionsHTML += '</ul>';
            
            searchResults.innerHTML = suggestionsHTML;
            searchResults.classList.add('active');
        }
    }
}

// Hide search suggestions
function hideSearchSuggestions() {
    const searchResults = document.querySelector('.search-results');
    
    if (searchResults) {
        searchResults.classList.remove('active');
        searchResults.innerHTML = '';
    }
}

// Handle window resize for navigation
window.addEventListener('resize', function() {
    // Close mobile nav on resize to desktop
    if (window.innerWidth >= 992) {
        closeMobileNav();
    }
});

// Export navigation functions
window.Navigation = {
    toggleMobileNav,
    openMobileNav,
    closeMobileNav,
    setActiveNavItem,
    updateBreadcrumb,
    performSearch
};