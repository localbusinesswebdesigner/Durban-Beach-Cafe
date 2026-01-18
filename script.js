/**
 * Durban Beach Cafe - Professional JavaScript
 * Production-ready with error handling and optimization
 */

// Strict mode for better error handling
'use strict';

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    try {
        // Initialize all components
        initLoadingScreen();
        initNavigation();
        initSmoothScroll();
        initBackToTop();
        initMenuSystem();
        initGallery();
        initReviewsSlider();
        initReservationForm();
        initQuickActions();
        initLiveStatus();
        initModals();
        initNotifications();
        
        // Load dynamic content
        loadMenuItems();
        loadGalleryImages();
        loadReviews();
        
        // Set today's date in reservation form
        setTodayDate();
        
        console.log('✅ Durban Beach Cafe website initialized successfully');
    } catch (error) {
        console.error('❌ Error during initialization:', error);
        showNotification('An error occurred while loading the page', 'error');
    }
});

// ===== Loading Screen =====
function initLoadingScreen() {
    const loadingScreen = document.querySelector('.loading-screen');
    
    // Simulate loading time
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 1500);
}

// ===== Navigation =====
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Toggle body scroll
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile menu when clicking links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Active nav link based on scroll position
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ===== Smooth Scroll =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== Back to Top =====
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== Menu System =====
function initMenuSystem() {
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuGrid = document.querySelector('.menu-grid');
    
    // Tab switching
    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            menuTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const category = tab.dataset.category;
            
            // Filter menu items
            const menuItems = menuGrid.querySelectorAll('.menu-item');
            menuItems.forEach(item => {
                if (category === 'all' || item.dataset.category === category) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // View full menu button
    const viewFullMenuBtn = document.getElementById('viewFullMenu');
    if (viewFullMenuBtn) {
        viewFullMenuBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification('Opening full menu...', 'info');
            // In production, this would open a PDF or menu page
            setTimeout(() => {
                window.open('https://example.com/menu.pdf', '_blank');
            }, 1000);
        });
    }
}

// ===== Gallery =====
function initGallery() {
    const galleryGrid = document.querySelector('.gallery-grid');
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalClose = document.querySelector('.modal-close');
    
    // Image click handler
    galleryGrid.addEventListener('click', (e) => {
        const galleryItem = e.target.closest('.gallery-item');
        if (!galleryItem) return;
        
        const img = galleryItem.querySelector('img');
        const caption = galleryItem.querySelector('.gallery-overlay span')?.textContent || '';
        
        // Open modal
        modalImage.src = img.src;
        modalImage.alt = img.alt;
        modal.querySelector('.image-caption').textContent = caption;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
    
    // Modal close handlers
    modalClose.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    });
    
    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    });
    
    // View more photos button
    const viewMorePhotosBtn = document.getElementById('viewMorePhotos');
    if (viewMorePhotosBtn) {
        viewMorePhotosBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification('Loading more photos...', 'info');
            // In production, this would load more images
            setTimeout(() => {
                loadMoreGalleryImages();
            }, 500);
        });
    }
}

// ===== Reviews Slider =====
function initReviewsSlider() {
    const track = document.querySelector('.reviews-track');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    let currentIndex = 0;
    let slideCount = 0;
    
    function updateSlider() {
        const slideWidth = track.parentElement.clientWidth;
        track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    }
    
    function nextSlide() {
        slideCount = track.children.length;
        currentIndex = (currentIndex + 1) % slideCount;
        updateSlider();
    }
    
    function prevSlide() {
        slideCount = track.children.length;
        currentIndex = (currentIndex - 1 + slideCount) % slideCount;
        updateSlider();
    }
    
    // Button handlers
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    // Auto-advance every 5 seconds
    setInterval(nextSlide, 5000);
    
    // Update on resize
    window.addEventListener('resize', updateSlider);
    
    // Write review button
    const writeReviewBtn = document.getElementById('writeReview');
    if (writeReviewBtn) {
        writeReviewBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification('Opening review form...', 'info');
            // In production, this would open a review platform
            setTimeout(() => {
                window.open('https://example.com/reviews/new', '_blank');
            }, 1000);
        });
    }
}

// ===== Reservation Form =====
function initReservationForm() {
    const reservationForm = document.querySelector('.reservation-form');
    
    if (!reservationForm) return;
    
    reservationForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Validate form
        if (!validateReservationForm()) {
            return;
        }
        
        // Show loading state
        const submitBtn = reservationForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        submitBtn.disabled = true;
        
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Show success message
            showNotification('Reservation submitted successfully! We\'ll contact you shortly.', 'success');
            
            // Reset form
            reservationForm.reset();
            setTodayDate();
            
            // Scroll to top of form
            reservationForm.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
        } catch (error) {
            showNotification('Failed to submit reservation. Please try again.', 'error');
        } finally {
            // Reset button state
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
    
    // Set min date to today
    const dateInput = document.getElementById('reservation-date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }
}

function validateReservationForm() {
    const form = document.querySelector('.reservation-form');
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        input.classList.remove('error');
        
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        }
        
        // Email validation
        if (input.type === 'email' && input.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                input.classList.add('error');
                isValid = false;
                showNotification('Please enter a valid email address', 'error');
            }
        }
        
        // Phone validation
        if (input.type === 'tel' && input.value) {
            const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
            if (!phoneRegex.test(input.value)) {
                input.classList.add('error');
                isValid = false;
                showNotification('Please enter a valid phone number', 'error');
            }
        }
    });
    
    return isValid;
}

// ===== Quick Actions =====
function initQuickActions() {
    // Order Online button
    const orderOnlineBtn = document.getElementById('orderOnline');
    if (orderOnlineBtn) {
        orderOnlineBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification('Redirecting to online ordering...', 'info');
            setTimeout(() => {
                window.open('https://example.com/order', '_blank');
            }, 1000);
        });
    }
    
    // Share button
    const shareBtn = document.querySelector('.quick-action:nth-child(4)');
    if (shareBtn && navigator.share) {
        shareBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            try {
                await navigator.share({
                    title: 'Durban Beach Cafe',
                    text: 'Check out this amazing beachfront cafe in Durban!',
                    url: window.location.href
                });
            } catch (err) {
                // Fallback: Copy to clipboard
                navigator.clipboard.writeText(window.location.href);
                showNotification('Link copied to clipboard!', 'success');
            }
        });
    }
}

// ===== Live Status =====
function initLiveStatus() {
    const statusElement = document.querySelector('.live-status');
    const indicatorDot = document.querySelector('.indicator-dot');
    
    if (!statusElement || !indicatorDot) return;
    
    function updateLiveStatus() {
        const now = new Date();
        const hours = now.getHours();
        const day = now.getDay(); // 0 = Sunday, 6 = Saturday
        
        // Café hours: 6 AM - 7 PM daily
        if (hours >= 6 && hours < 19) {
            // Determine busy status
            let status, color;
            
            if ((hours >= 7 && hours < 10) || (hours >= 14 && hours < 17)) {
                // Breakfast or afternoon: Moderate
                status = 'Moderately Busy';
                color = '#ff922b'; // Orange
            } else if (hours >= 12 && hours < 14) {
                // Lunch: Very busy
                status = 'Very Busy';
                color = '#ff6b6b'; // Red
            } else if (hours >= 17 && hours < 19) {
                // Dinner: Busy
                status = 'Busy';
                color = '#ff922b'; // Orange
            } else {
                // Other times: Not busy
                status = 'Not Too Busy';
                color = '#51cf66'; // Green
            }
            
            // Weekend adjustments
            if ((day === 0 || day === 6) && hours >= 11 && hours < 16) {
                status = 'Very Busy';
                color = '#ff6b6b';
            }
            
            statusElement.textContent = status;
            indicatorDot.style.backgroundColor = color;
        } else {
            statusElement.textContent = 'Closed';
            indicatorDot.style.backgroundColor = '#868e96'; // Gray
        }
    }
    
    // Initial update
    updateLiveStatus();
    
    // Update every minute
    setInterval(updateLiveStatus, 60000);
}

// ===== Modals =====
function initModals() {
    // Review photos modal
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('review-photo')) {
            const modal = document.getElementById('imageModal');
            const modalImage = document.getElementById('modalImage');
            
            modalImage.src = e.target.src;
            modalImage.alt = e.target.alt;
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    });
}

// ===== Notifications =====
function initNotifications() {
    const toast = document.getElementById('notification');
    const messageElement = toast.querySelector('.toast-message');
    
    window.showNotification = function(message, type = 'info') {
        // Set message and type
        messageElement.textContent = message;
        
        // Update icon based on type
        const icon = toast.querySelector('i');
        icon.className = 'fas ' + (
            type === 'success' ? 'fa-check-circle' :
            type === 'error' ? 'fa-exclamation-circle' :
            type === 'warning' ? 'fa-exclamation-triangle' :
            'fa-info-circle'
        );
        
        // Show toast
        toast.classList.add('show');
        
        // Auto-hide after 4 seconds
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    };
}

// ===== Data Loading =====
function loadMenuItems() {
    const menuGrid = document.querySelector('.menu-grid');
    if (!menuGrid) return;
    
    const menuData = [
        {
            category: 'breakfast',
            title: 'Lamb Sausage Breakfast',
            price: 'R 145',
            description: 'Traditional breakfast with succulent lamb sausages, eggs, toast, and grilled tomatoes.',
            image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            category: 'breakfast',
            title: 'Classic Eggs Benedict',
            price: 'R 125',
            description: 'Perfectly poached eggs on English muffins with ham and hollandaise sauce.',
            image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            category: 'lunch',
            title: 'Chicken Quesadillas',
            price: 'R 165',
            description: 'Grilled tortillas filled with spiced chicken, cheese, peppers and served with salsa.',
            image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            category: 'drinks',
            title: 'Almond Milk Cappuccino',
            price: 'R 45',
            description: 'Rich espresso with steamed almond milk and a perfect layer of foam.',
            image: 'https://images.unsplash.com/photo-1570196911496-66bd58a5b7b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            category: 'desserts',
            title: 'Cakes Selection',
            price: 'R 65',
            description: 'Daily selection of freshly baked cakes - a must try according to our customers!',
            image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            category: 'drinks',
            title: 'Strawberry Daiquiri',
            price: 'R 85',
            description: 'Refreshing blended cocktail with fresh strawberries, rum and lime.',
            image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        }
    ];
    
    menuData.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.dataset.category = item.category;
        
        menuItem.innerHTML = `
            <div class="menu-item-image">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
            </div>
            <div class="menu-item-header">
                <h3>${item.title}</h3>
                <div class="menu-item-price">${item.price}</div>
            </div>
            <div class="menu-item-description">
                <p>${item.description}</p>
            </div>
        `;
        
        menuGrid.appendChild(menuItem);
    });
}

function loadGalleryImages() {
    const galleryGrid = document.querySelector('.gallery-grid');
    if (!galleryGrid) return;
    
    const galleryData = [
        {
            image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            caption: 'Cozy Interior'
        },
        {
            image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            caption: 'Barista at Work'
        },
        {
            image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            caption: 'Signature Burgers'
        },
        {
            image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            caption: 'Fresh Salads'
        },
        {
            image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            caption: 'Wood-fired Pizza'
        },
        {
            image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            caption: 'Breakfast Pancakes'
        },
        {
            image: 'https://images.unsplash.com/photo-1463797221720-6b07e6426c24?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            caption: 'Coffee & Pastries'
        },
        {
            image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            caption: 'Ocean View Terrace'
        }
    ];
    
    galleryData.forEach(item => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        
        galleryItem.innerHTML = `
            <img src="${item.image}" alt="${item.caption}" loading="lazy">
            <div class="gallery-overlay">
                <span>${item.caption}</span>
            </div>
        `;
        
        galleryGrid.appendChild(galleryItem);
    });
}

function loadReviews() {
    const reviewsTrack = document.querySelector('.reviews-track');
    if (!reviewsTrack) return;
    
    const reviewsData = [
        {
            name: 'John D.',
            avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
            rating: 5,
            date: '2 weeks ago',
            text: '"Beer on tap in a nice relaxed setting. Food is divine with generous portions. Cake selection a must try. Open 6h00 already and pet friendly. Water bowls provided as well."',
            tags: ['WHISKEY', 'SMOKING', 'BEER']
        },
        {
            name: 'Sarah M.',
            avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
            rating: 5,
            date: '1 month ago',
            text: '"The ocean view from the outdoor seating is breathtaking! Came for breakfast and stayed for lunch. The Eggs Benedict was perfect, and my dog loved the water bowl they provided."',
            photos: [
                'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
                'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
            ]
        },
        {
            name: 'Mike T.',
            avatar: 'https://randomuser.me/api/portraits/men/65.jpg',
            rating: 5,
            date: '3 weeks ago',
            text: '"Best cocktails in Durban! The mojito was refreshing and perfectly balanced. The vegetarian mezze platter was huge and delicious. Will definitely be back!"'
        }
    ];
    
    reviewsData.forEach(review => {
        const reviewCard = document.createElement('div');
        reviewCard.className = 'review-card';
        
        let stars = '';
        for (let i = 0; i < 5; i++) {
            stars += i < review.rating ? '<i class="fas fa-star"></i>' : '<i class="far fa-star"></i>';
        }
        
        let photosHTML = '';
        if (review.photos) {
            photosHTML = '<div class="review-photos">';
            review.photos.forEach(photo => {
                photosHTML += `<img src="${photo}" alt="Review photo" class="review-photo">`;
            });
            photosHTML += '</div>';
        }
        
        let tagsHTML = '';
        if (review.tags) {
            tagsHTML = '<div class="review-tags">';
            review.tags.forEach(tag => {
                tagsHTML += `<span class="review-tag">${tag}</span>`;
            });
            tagsHTML += '</div>';
        }
        
        reviewCard.innerHTML = `
            <div class="review-header">
                <img src="${review.avatar}" alt="${review.name}" class="review-avatar">
                <div class="review-info">
                    <h4>${review.name}</h4>
                    <div class="review-stars">${stars}</div>
                    <div class="review-date">${review.date}</div>
                </div>
            </div>
            <div class="review-text">${review.text}</div>
            ${tagsHTML}
            ${photosHTML}
        `;
        
        reviewsTrack.appendChild(reviewCard);
    });
}

function loadMoreGalleryImages() {
    const galleryGrid = document.querySelector('.gallery-grid');
    if (!galleryGrid) return;
    
    const moreImages = [
        {
            image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            caption: 'Artisan Coffee'
        },
        {
            image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            caption: 'Fresh Ingredients'
        },
        {
            image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            caption: 'Evening Ambiance'
        },
        {
            image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            caption: 'Chef Specials'
        }
    ];
    
    moreImages.forEach(item => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        
        galleryItem.innerHTML = `
            <img src="${item.image}" alt="${item.caption}" loading="lazy">
            <div class="gallery-overlay">
                <span>${item.caption}</span>
            </div>
        `;
        
        galleryGrid.appendChild(galleryItem);
    });
    
    showNotification('More photos loaded!', 'success');
}

// ===== Utility Functions =====
function setTodayDate() {
    const dateInput = document.getElementById('reservation-date');
    if (dateInput) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        // Format as YYYY-MM-DD
        const formattedDate = tomorrow.toISOString().split('T')[0];
        dateInput.value = formattedDate;
    }
}

// ===== Performance Optimizations =====
// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img.lazy').forEach(img => imageObserver.observe(img));
}

// Service worker registration for PWA capabilities
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js').catch(error => {
            console.log('Service Worker registration failed:', error);
        });
    });
}

// ===== Error Boundary =====
window.addEventListener('error', function(e) {
    console.error('Global error caught:', e.error);
    // Send error to analytics service in production
    // analytics.trackError(e.error);
});

// ===== Performance Monitoring =====
window.addEventListener('load', function() {
    // Report page load time to analytics
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log(`Page loaded in ${pageLoadTime}ms`);
    
    // Remove loading class from body
    document.body.classList.add('loaded');
});