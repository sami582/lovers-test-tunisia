// Tunisia Lovers Club - Main JavaScript File

// Global variables
let currentUser = null;
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed')) || [];

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupNavigation();
    setupAnimations();
    checkUserSession();
});

// Initialize application
function initializeApp() {
    console.log('Tunisia Lovers Club initialized');
    
    // Setup event listeners
    setupLoginForm();
    setupSignupForm();
    setupContactForm();
    setupFavorites();
    
    // Initialize page-specific features
    const currentPage = getCurrentPage();
    switch(currentPage) {
        case 'index':
            initializeHomepage();
            break;
        case 'dashboard':
            initializeDashboard();
            break;
        case 'map':
            initializeMap();
            break;
        case 'guides':
            initializeGuides();
            break;
        case 'gallery':
            initializeGallery();
            break;
        case 'excursions':
            initializeExcursions();
            break;
    }
}

// Get current page name
function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('dashboard')) return 'dashboard';
    if (path.includes('login')) return 'login';
    if (path.includes('signup')) return 'signup';
    if (path.includes('map')) return 'map';
    if (path.includes('guides')) return 'guides';
    if (path.includes('gallery')) return 'gallery';
    if (path.includes('excursions')) return 'excursions';
    return 'index';
}

// Setup navigation
function setupNavigation() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Setup animations
function setupAnimations() {
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
    
    // Hero text animation
    if (document.querySelector('.hero-text')) {
        setTimeout(() => {
            document.querySelector('.hero-text').classList.add('animate-slide-up');
        }, 500);
    }
}

// User session management
function checkUserSession() {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
        currentUser = JSON.parse(userData);
        updateNavigationForLoggedInUser();
    }
}

// Login form setup
function setupLoginForm() {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }
}

// Handle login
function handleLogin() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Simulate login (in real app, this would be API call)
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        showNotification('Login successful! Redirecting to dashboard...', 'success');
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    } else {
        showNotification('Invalid email or password', 'error');
    }
}

// Signup form setup
function setupSignupForm() {
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleSignup();
        });
    }
}

// Handle signup
function handleSignup() {
    const formData = new FormData(document.getElementById('signup-form'));
    const userData = {
        id: Date.now(),
        name: formData.get('name'),
        email: formData.get('email'),
        password: formData.get('password'),
        interests: formData.getAll('interests'),
        membershipType: formData.get('membership'),
        joinDate: new Date().toISOString()
    };
    
    // Save user (in real app, this would be API call)
    const users = JSON.parse(localStorage.getItem('users')) || [];
    users.push(userData);
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = userData;
    localStorage.setItem('currentUser', JSON.stringify(userData));
    
    showNotification('Welcome to Tunisia Lovers Club! Redirecting to dashboard...', 'success');
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 2000);
}

// Logout function
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateNavigationForLoggedOutUser();
    showNotification('Logged out successfully', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Update navigation for logged in user
function updateNavigationForLoggedInUser() {
    const authLinks = document.querySelectorAll('.auth-link');
    const memberLinks = document.querySelectorAll('.member-link');
    
    authLinks.forEach(link => link.style.display = 'none');
    memberLinks.forEach(link => link.style.display = 'block');
    
    // Update welcome message
    const welcomeElements = document.querySelectorAll('.welcome-message');
    welcomeElements.forEach(el => {
        el.textContent = `Welcome, ${currentUser.name}`;
    });
}

// Update navigation for logged out user
function updateNavigationForLoggedOutUser() {
    const authLinks = document.querySelectorAll('.auth-link');
    const memberLinks = document.querySelectorAll('.member-link');
    
    authLinks.forEach(link => link.style.display = 'block');
    memberLinks.forEach(link => link.style.display = 'none');
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
        type === 'success' ? 'bg-green-500 text-white' :
        type === 'error' ? 'bg-red-500 text-white' :
        'bg-blue-500 text-white'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.add('translate-x-0');
    }, 100);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 4000);
}

// Favorites management
function setupFavorites() {
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('favorite-btn')) {
            e.preventDefault();
            const itemId = e.target.dataset.id;
            const itemType = e.target.dataset.type;
            toggleFavorite(itemId, itemType);
        }
    });
}

function toggleFavorite(itemId, itemType) {
    const favoriteKey = `${itemType}-${itemId}`;
    const favoriteBtn = document.querySelector(`[data-id="${itemId}"][data-type="${itemType}"]`);
    
    if (favorites.includes(favoriteKey)) {
        favorites = favorites.filter(f => f !== favoriteKey);
        favoriteBtn.classList.remove('favorited');
        favoriteBtn.innerHTML = '♡';
        showNotification('Removed from favorites', 'info');
    } else {
        favorites.push(favoriteKey);
        favoriteBtn.classList.add('favorited');
        favoriteBtn.innerHTML = '♥';
        showNotification('Added to favorites', 'success');
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

// Check if item is favorited
function isFavorited(itemId, itemType) {
    return favorites.includes(`${itemType}-${itemId}`);
}

// Recently viewed management
function addToRecentlyViewed(itemId, itemType, title, image) {
    const item = {
        id: itemId,
        type: itemType,
        title: title,
        image: image,
        viewedAt: new Date().toISOString()
    };
    
    // Remove if already exists
    recentlyViewed = recentlyViewed.filter(r => !(r.id === itemId && r.type === itemType));
    
    // Add to beginning
    recentlyViewed.unshift(item);
    
    // Keep only last 10 items
    recentlyViewed = recentlyViewed.slice(0, 10);
    
    localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
}

// Initialize homepage
function initializeHomepage() {
    // Hero carousel
    if (document.querySelector('.hero-carousel')) {
        initializeHeroCarousel();
    }
    
    // Featured content
    loadFeaturedContent();
    
    // Testimonials carousel
    if (document.querySelector('.testimonials-carousel')) {
        initializeTestimonialsCarousel();
    }
}

// Initialize hero carousel
function initializeHeroCarousel() {
    const images = [
        'resources/hero-tunisia.jpg',
        'resources/tunisia-4.jpg',
        'resources/tunisia-9.jpg',
        'resources/tunisia-12.jpg'
    ];
    
    let currentIndex = 0;
    const heroImage = document.querySelector('.hero-image');
    
    function changeHeroImage() {
        heroImage.style.opacity = '0';
        setTimeout(() => {
            currentIndex = (currentIndex + 1) % images.length;
            heroImage.src = images[currentIndex];
            heroImage.style.opacity = '1';
        }, 500);
    }
    
    setInterval(changeHeroImage, 5000);
}

// Initialize testimonials carousel
function initializeTestimonialsCarousel() {
    const testimonials = [
        {
            name: "Sarah Chen",
            location: "Travel Blogger",
            text: "Tunisia Lovers Club revealed hidden gems I never would have discovered on my own. The exclusive access to local guides made my trip unforgettable.",
            image: "resources/tunisia-1.jpg"
        },
        {
            name: "Marcus Weber",
            location: "Photographer",
            text: "The photography opportunities in the secret spots recommended by the club were incredible. Worth every penny of the membership.",
            image: "resources/tunisia-3.jpg"
        },
        {
            name: "Elena Rodriguez",
            location: "Cultural Explorer",
            text: "The authentic cultural experiences and connections with local artisans made my Tunisia journey truly special. This club is a game-changer.",
            image: "resources/tunisia-7.jpg"
        }
    ];
    
    let currentTestimonial = 0;
    const testimonialContainer = document.querySelector('.testimonial-content');
    
    function showTestimonial(index) {
        const testimonial = testimonials[index];
        testimonialContainer.innerHTML = `
            <div class="text-center max-w-4xl mx-auto">
                <img src="${testimonial.image}" alt="${testimonial.name}" class="w-20 h-20 rounded-full mx-auto mb-6 object-cover">
                <blockquote class="text-xl md:text-2xl text-gray-700 mb-6 italic">
                    "${testimonial.text}"
                </blockquote>
                <div class="text-lg font-semibold text-blue-600">${testimonial.name}</div>
                <div class="text-gray-500">${testimonial.location}</div>
            </div>
        `;
    }
    
    function nextTestimonial() {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }
    
    showTestimonial(0);
    setInterval(nextTestimonial, 6000);
}

// Load featured content
function loadFeaturedContent() {
    const featuredGuides = [
        {
            id: 1,
            title: "Secret Oasis of Chebika",
            description: "Discover the hidden mountain oasis where Star Wars was filmed",
            image: "resources/tunisia-4.jpg",
            duration: "Full Day",
            difficulty: "Moderate"
        },
        {
            id: 2,
            title: "Sidi Bou Said Blue Village",
            description: "Explore the enchanting blue and white village overlooking the Mediterranean",
            image: "resources/tunisia-9.jpg",
            duration: "Half Day",
            difficulty: "Easy"
        },
        {
            id: 3,
            title: "Dougga Roman Ruins",
            description: "Walk through the best-preserved Roman ruins in North Africa",
            image: "resources/tunisia-14.jpg",
            duration: "Full Day",
            difficulty: "Easy"
        }
    ];
    
    const container = document.querySelector('.featured-guides');
    if (container) {
        container.innerHTML = featuredGuides.map(guide => `
            <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img src="${guide.image}" alt="${guide.title}" class="w-full h-48 object-cover">
                <div class="p-6">
                    <h3 class="text-xl font-semibold mb-2 text-gray-800">${guide.title}</h3>
                    <p class="text-gray-600 mb-4">${guide.description}</p>
                    <div class="flex justify-between items-center text-sm text-gray-500 mb-4">
                        <span>⏱️ ${guide.duration}</span>
                        <span>📊 ${guide.difficulty}</span>
                    </div>
                    <button class="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                        View Guide
                    </button>
                </div>
            </div>
        `).join('');
    }
}

// Initialize dashboard
function initializeDashboard() {
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }
    
    // Update welcome message
    const welcomeElement = document.querySelector('.dashboard-welcome');
    if (welcomeElement) {
        welcomeElement.innerHTML = `
            <h1 class="text-3xl font-bold text-gray-800 mb-2">Welcome back, ${currentUser.name}!</h1>
            <p class="text-gray-600">Ready to discover more of Tunisia's hidden treasures?</p>
        `;
    }
    
    // Load recently viewed
    loadRecentlyViewed();
    
    // Load user favorites
    loadUserFavorites();
    
    // Initialize dashboard widgets
    initializeDashboardWidgets();
}

// Load recently viewed items
function loadRecentlyViewed() {
    const container = document.querySelector('.recently-viewed');
    if (container && recentlyViewed.length > 0) {
        container.innerHTML = recentlyViewed.slice(0, 4).map(item => `
            <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <img src="${item.image}" alt="${item.title}" class="w-full h-32 object-cover">
                <div class="p-4">
                    <h4 class="font-semibold text-sm mb-1">${item.title}</h4>
                    <p class="text-xs text-gray-500 capitalize">${item.type}</p>
                </div>
            </div>
        `).join('');
    }
}

// Load user favorites
function loadUserFavorites() {
    const container = document.querySelector('.user-favorites');
    if (container && favorites.length > 0) {
        // This would typically fetch actual favorite items
        // For demo, we'll show placeholder content
        container.innerHTML = `
            <div class="text-center text-gray-500">
                <p>You have ${favorites.length} favorite items</p>
                <p class="text-sm mt-2">Explore our guides and locations to add more favorites!</p>
            </div>
        `;
    }
}

// Initialize dashboard widgets
function initializeDashboardWidgets() {
    // Membership level widget
    const membershipWidget = document.querySelector('.membership-widget');
    if (membershipWidget) {
        membershipWidget.innerHTML = `
            <div class="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-xl">
                <h3 class="text-lg font-semibold mb-2">Membership Status</h3>
                <p class="text-2xl font-bold mb-1">${currentUser.membershipType || 'Explorer'}</p>
                <p class="text-blue-100 text-sm">Member since ${new Date(currentUser.joinDate).toLocaleDateString()}</p>
            </div>
        `;
    }
    
    // Travel stats widget
    const statsWidget = document.querySelector('.stats-widget');
    if (statsWidget) {
        statsWidget.innerHTML = `
            <div class="bg-white p-6 rounded-xl shadow-md">
                <h3 class="text-lg font-semibold mb-4 text-gray-800">Your Travel Stats</h3>
                <div class="space-y-3">
                    <div class="flex justify-between">
                        <span class="text-gray-600">Guides Viewed</span>
                        <span class="font-semibold text-blue-600">${recentlyViewed.filter(r => r.type === 'guide').length}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Favorites</span>
                        <span class="font-semibold text-blue-600">${favorites.length}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Places Discovered</span>
                        <span class="font-semibold text-blue-600">${recentlyViewed.filter(r => r.type === 'location').length}</span>
                    </div>
                </div>
            </div>
        `;
    }
}

// Initialize map
function initializeMap() {
    if (document.getElementById('map')) {
        // Initialize Leaflet map
        const map = L.map('map').setView([34.0, 9.0], 7);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);
        
        // Add sample markers for hidden spots
        const hiddenSpots = [
            {lat: 33.8869, lng: 10.0887, name: "Chebika Oasis", type: "oasis", description: "Mountain oasis with stunning waterfalls"},
            {lat: 36.8665, lng: 10.3292, name: "Sidi Bou Said", type: "village", description: "Blue and white Mediterranean village"},
            {lat: 36.4539, lng: 9.5469, name: "Dougga Ruins", type: "ruins", description: "Best-preserved Roman ruins in North Africa"},
            {lat: 33.7173, lng: 10.5825, name: "Djerba Island", type: "beach", description: "Hidden beaches and traditional markets"},
            {lat: 34.7333, lng: 8.7833, name: "Ksar Ouled Soltane", type: "architecture", description: "Ancient granary with unique architecture"}
        ];
        
        hiddenSpots.forEach(spot => {
            const marker = L.marker([spot.lat, spot.lng]).addTo(map);
            marker.bindPopup(`
                <div class="p-2">
                    <h3 class="font-semibold text-blue-600">${spot.name}</h3>
                    <p class="text-sm text-gray-600 mb-2">${spot.description}</p>
                    <button class="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600" 
                            onclick="addToFavorites('${spot.name}', 'location')">
                        Add to Favorites
                    </button>
                </div>
            `);
        });
    }
}

// Initialize guides
function initializeGuides() {
    const guides = [
        {
            id: 1,
            title: "Secret Oasis of Chebika",
            description: "Discover the hidden mountain oasis where Star Wars was filmed",
            image: "resources/tunisia-4.jpg",
            duration: "Full Day",
            difficulty: "Moderate",
            region: "South",
            category: "Nature"
        },
        {
            id: 2,
            title: "Sidi Bou Said Blue Village",
            description: "Explore the enchanting blue and white village overlooking the Mediterranean",
            image: "resources/tunisia-9.jpg",
            duration: "Half Day",
            difficulty: "Easy",
            region: "North",
            category: "Culture"
        },
        {
            id: 3,
            title: "Dougga Roman Ruins",
            description: "Walk through the best-preserved Roman ruins in North Africa",
            image: "resources/tunisia-14.jpg",
            duration: "Full Day",
            difficulty: "Easy",
            region: "North",
            category: "History"
        }
    ];
    
    const container = document.querySelector('.guides-grid');
    if (container) {
        container.innerHTML = guides.map(guide => `
            <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img src="${guide.image}" alt="${guide.title}" class="w-full h-48 object-cover">
                <div class="p-6">
                    <div class="flex justify-between items-start mb-3">
                        <span class="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">${guide.category}</span>
                        <button class="favorite-btn text-2xl ${isFavorited(guide.id, 'guide') ? 'favorited' : ''}" 
                                data-id="${guide.id}" data-type="guide">
                            ${isFavorited(guide.id, 'guide') ? '♥' : '♡'}
                        </button>
                    </div>
                    <h3 class="text-xl font-semibold mb-2 text-gray-800">${guide.title}</h3>
                    <p class="text-gray-600 mb-4">${guide.description}</p>
                    <div class="flex justify-between items-center text-sm text-gray-500 mb-4">
                        <span>⏱️ ${guide.duration}</span>
                        <span>📊 ${guide.difficulty}</span>
                        <span>📍 ${guide.region}</span>
                    </div>
                    <button class="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                            onclick="viewGuide(${guide.id})">
                        View Guide
                    </button>
                </div>
            </div>
        `).join('');
    }
}

// View guide function
function viewGuide(guideId) {
    addToRecentlyViewed(guideId, 'guide', `Guide ${guideId}`, 'resources/tunisia-4.jpg');
    showNotification('Guide opened! Added to recently viewed.', 'success');
}

// Initialize gallery
function initializeGallery() {
    const galleryImages = [
        {src: "resources/tunisia-1.jpg", category: "food", title: "Traditional Tunisian Cuisine"},
        {src: "resources/tunisia-2.jpg", category: "crafts", title: "Local Handicrafts"},
        {src: "resources/tunisia-3.jpg", category: "landscape", title: "Desert Sunset"},
        {src: "resources/tunisia-4.jpg", category: "landscape", title: "Desert Oasis"},
        {src: "resources/tunisia-5.jpg", category: "landscape", title: "Mountain Oasis"},
        {src: "resources/tunisia-6.jpg", category: "landscape", title: "Olive Trees"},
        {src: "resources/tunisia-7.jpg", category: "food", title: "Traditional Dishes"},
        {src: "resources/tunisia-8.jpg", category: "landscape", title: "Desert Adventure"},
        {src: "resources/tunisia-9.jpg", category: "architecture", title: "Sidi Bou Said"},
        {src: "resources/tunisia-10.jpg", category: "landscape", title: "Mediterranean Coast"},
        {src: "resources/tunisia-11.jpg", category: "animals", title: "Desert Camels"},
        {src: "resources/tunisia-12.jpg", category: "landscape", title: "Coastal Beauty"},
        {src: "resources/tunisia-13.jpg", category: "landscape", title: "Mountain Landscape"},
        {src: "resources/tunisia-14.jpg", category: "landscape", title: "Desert Scenery"},
        {src: "resources/tunisia-15.jpg", category: "landscape", title: "Desert Dunes"}
    ];
    
    const container = document.querySelector('.gallery-grid');
    if (container) {
        container.innerHTML = galleryImages.map(img => `
            <div class="gallery-item group cursor-pointer" data-category="${img.category}">
                <div class="relative overflow-hidden rounded-lg">
                    <img src="${img.src}" alt="${img.title}" class="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300">
                    <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity duration-300 flex items-center justify-center">
                        <div class="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <h3 class="text-lg font-semibold mb-2">${img.title}</h3>
                            <button class="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-sm">
                                View Full Size
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Gallery filtering
    const filterBtns = document.querySelectorAll('.gallery-filter');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.category;
            filterGallery(category);
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Filter gallery
function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-item');
    items.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// Initialize excursions
function initializeExcursions() {
    const excursions = [
        {
            id: 1,
            title: "Desert Safari Adventure",
            description: "Experience the magic of the Sahara with camel riding, desert camping, and traditional Berber hospitality",
            image: "resources/tunisia-3.jpg",
            duration: "2 Days",
            price: 299,
            rating: 4.8,
            category: "Adventure"
        },
        {
            id: 2,
            title: "Cultural Heritage Tour",
            description: "Explore Tunisia's rich history from Roman ruins to traditional medinas with expert local guides",
            image: "resources/tunisia-14.jpg",
            duration: "Full Day",
            price: 149,
            rating: 4.9,
            category: "Culture"
        },
        {
            id: 3,
            title: "Mediterranean Coastal Experience",
            description: "Discover hidden coves, traditional fishing villages, and enjoy fresh seafood by the sea",
            image: "resources/tunisia-10.jpg",
            duration: "Full Day",
            price: 189,
            rating: 4.7,
            category: "Relaxation"
        }
    ];
    
    const container = document.querySelector('.excursions-grid');
    if (container) {
        container.innerHTML = excursions.map(excursion => `
            <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img src="${excursion.image}" alt="${excursion.title}" class="w-full h-48 object-cover">
                <div class="p-6">
                    <div class="flex justify-between items-start mb-3">
                        <span class="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">${excursion.category}</span>
                        <div class="flex items-center">
                            <span class="text-yellow-500 mr-1">★</span>
                            <span class="text-sm text-gray-600">${excursion.rating}</span>
                        </div>
                    </div>
                    <h3 class="text-xl font-semibold mb-2 text-gray-800">${excursion.title}</h3>
                    <p class="text-gray-600 mb-4">${excursion.description}</p>
                    <div class="flex justify-between items-center text-sm text-gray-500 mb-4">
                        <span>⏱️ ${excursion.duration}</span>
                        <span class="text-lg font-bold text-blue-600">$${excursion.price}</span>
                    </div>
                    <button class="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                            onclick="bookExcursion(${excursion.id})">
                        Book Now
                    </button>
                </div>
            </div>
        `).join('');
    }
}

// Book excursion function
function bookExcursion(excursionId) {
    showNotification('Excursion booking feature coming soon!', 'info');
}

// Contact form setup
function setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Thank you for your message! We will get back to you soon.', 'success');
            this.reset();
        });
    }
}

// Add to favorites function
function addToFavorites(name, type) {
    showNotification(`Added ${name} to favorites!`, 'success');
}

// CSS animations
const style = document.createElement('style');
style.textContent = `
    .animate-fade-in {
        animation: fadeIn 0.6s ease-out forwards;
    }
    
    .animate-slide-up {
        animation: slideUp 0.8s ease-out forwards;
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .hero-image {
        transition: opacity 0.5s ease-in-out;
    }
    
    .favorite-btn.favorited {
        color: #ef4444;
    }
    
    .gallery-filter.active {
        background-color: #3b82f6;
        color: white;
    }
`;
document.head.appendChild(style);