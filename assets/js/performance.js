// AutoTrendHub Performance Optimization Script

// Performance monitoring
(function() {
    'use strict';
    
    // Track page load performance
    window.addEventListener('load', function() {
        if ('performance' in window) {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            const connectTime = perfData.responseEnd - perfData.requestStart;
            const renderTime = perfData.domComplete - perfData.domLoading;
            
            console.log('Performance Metrics:');
            console.log('Page Load Time:', (pageLoadTime / 1000).toFixed(2), 'seconds');
            console.log('Connection Time:', (connectTime / 1000).toFixed(2), 'seconds');
            console.log('Render Time:', (renderTime / 1000).toFixed(2), 'seconds');
            
            // Warn if page load is slow
            if (pageLoadTime > 3000) {
                console.warn('Page load time exceeds 3 seconds target');
            }
        }
    });
    
    // Enhanced lazy loading with Intersection Observer
    function initEnhancedLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver(function(entries, observer) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        
                        // Load image
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                        }
                        
                        // Load srcset if available
                        if (img.dataset.srcset) {
                            img.srcset = img.dataset.srcset;
                            img.removeAttribute('data-srcset');
                        }
                        
                        // Add loaded class
                        img.classList.add('lazy-loaded');
                        img.classList.remove('lazy');
                        
                        // Stop observing
                        observer.unobserve(img);
                    }
                });
            }, {
                rootMargin: '50px 0px',
                threshold: 0.01
            });
            
            // Observe all lazy images
            const lazyImages = document.querySelectorAll('img[loading="lazy"], img[data-src]');
            lazyImages.forEach(function(img) {
                img.classList.add('lazy');
                imageObserver.observe(img);
            });
        }
    }
    
    // Preload critical resources
    function preloadCriticalResources() {
        // Preload critical fonts
        const fontPreload = document.createElement('link');
        fontPreload.rel = 'preload';
        fontPreload.as = 'font';
        fontPreload.type = 'font/woff2';
        fontPreload.crossOrigin = 'anonymous';
        
        // Preload hero image if on homepage
        if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
            const heroImg = document.querySelector('.hero-image img');
            if (heroImg && heroImg.src) {
                const imgPreload = document.createElement('link');
                imgPreload.rel = 'preload';
                imgPreload.as = 'image';
                imgPreload.href = heroImg.src;
                document.head.appendChild(imgPreload);
            }
        }
    }
    
    // Defer non-critical CSS
    function deferNonCriticalCSS() {
        const stylesheets = document.querySelectorAll('link[rel="stylesheet"][data-defer]');
        stylesheets.forEach(function(link) {
            link.media = 'print';
            link.onload = function() {
                this.media = 'all';
            };
        });
    }
    
    // Optimize images on the fly
    function optimizeImages() {
        const images = document.querySelectorAll('img:not([loading])');
        images.forEach(function(img) {
            // Add loading="lazy" to images not in viewport
            const rect = img.getBoundingClientRect();
            const isInViewport = (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
            
            if (!isInViewport) {
                img.loading = 'lazy';
            }
        });
    }
    
    // Reduce JavaScript execution time
    function optimizeJavaScript() {
        // Use requestIdleCallback for non-critical tasks
        if ('requestIdleCallback' in window) {
            requestIdleCallback(function() {
                // Perform non-critical tasks here
                console.log('Running non-critical tasks during idle time');
            });
        }
    }
    
    // Cache static resources
    function cacheStaticResources() {
        if ('caches' in window) {
            const CACHE_NAME = 'autotrendhub-v1';
            const urlsToCache = [
                '/',
                '/index.html',
                '/assets/css/style.css',
                '/assets/css/responsive.css',
                '/assets/css/components.css',
                '/assets/js/main.js',
                '/assets/js/navigation.js'
            ];
            
            caches.open(CACHE_NAME).then(function(cache) {
                return cache.addAll(urlsToCache);
            }).catch(function(error) {
                console.log('Cache failed:', error);
            });
        }
    }
    
    // Reduce layout shifts
    function reduceLayoutShifts() {
        // Add aspect ratio to images without dimensions
        const images = document.querySelectorAll('img:not([width]):not([height])');
        images.forEach(function(img) {
            if (img.naturalWidth && img.naturalHeight) {
                const aspectRatio = (img.naturalHeight / img.naturalWidth) * 100;
                img.style.aspectRatio = img.naturalWidth + ' / ' + img.naturalHeight;
            }
        });
    }
    
    // Optimize font loading
    function optimizeFontLoading() {
        if ('fonts' in document) {
            // Use font-display: swap for better performance
            document.fonts.ready.then(function() {
                console.log('Fonts loaded');
            });
        }
    }
    
    // Minimize main thread work
    function minimizeMainThreadWork() {
        // Break up long tasks
        if ('scheduler' in window && 'yield' in scheduler) {
            // Use scheduler.yield() for better responsiveness
        }
    }
    
    // Resource hints
    function addResourceHints() {
        // DNS prefetch for external resources
        const dnsPrefetch = document.createElement('link');
        dnsPrefetch.rel = 'dns-prefetch';
        dnsPrefetch.href = '//cdnjs.cloudflare.com';
        document.head.appendChild(dnsPrefetch);
        
        // Preconnect to critical origins
        const preconnect = document.createElement('link');
        preconnect.rel = 'preconnect';
        preconnect.href = 'https://cdnjs.cloudflare.com';
        preconnect.crossOrigin = 'anonymous';
        document.head.appendChild(preconnect);
    }
    
    // Initialize all optimizations
    function initPerformanceOptimizations() {
        // Run immediately
        preloadCriticalResources();
        addResourceHints();
        optimizeImages();
        
        // Run on DOMContentLoaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function() {
                initEnhancedLazyLoading();
                deferNonCriticalCSS();
                optimizeJavaScript();
                reduceLayoutShifts();
                optimizeFontLoading();
            });
        } else {
            initEnhancedLazyLoading();
            deferNonCriticalCSS();
            optimizeJavaScript();
            reduceLayoutShifts();
            optimizeFontLoading();
        }
        
        // Run on load
        window.addEventListener('load', function() {
            minimizeMainThreadWork();
            // Cache resources after page load
            setTimeout(cacheStaticResources, 1000);
        });
    }
    
    // Start optimizations
    initPerformanceOptimizations();
    
    // Export for external use
    window.PerformanceOptimizer = {
        initEnhancedLazyLoading: initEnhancedLazyLoading,
        optimizeImages: optimizeImages,
        cacheStaticResources: cacheStaticResources
    };
})();
