// ============================================
// News Database
// ============================================
const newsArticles = [
    {
        id: 1,
        title: "Pakistan Police Launches New Cyber Crime Unit",
        date: "Jan 30, 2026",
        category: "announcement",
        icon: "💻",
        description: "State-of-the-art cyber crime investigation facility inaugurated in Islamabad.",
        content: "Pakistan Police has launched a new specialized unit for combating cybercrime with latest technology."
    },
    {
        id: 2,
        title: "Record Crime Prevention Operations",
        date: "Jan 28, 2026",
        category: "achievement",
        icon: "🏆",
        description: "Police achieved 40% increase in crime prevention this quarter.",
        content: "Through community policing and advanced surveillance, crime rates have decreased significantly."
    },
    {
        id: 3,
        title: "Severe Weather Alert - Stay Safe",
        date: "Jan 25, 2026",
        category: "alert",
        icon: "⚠️",
        description: "Heavy snowfall expected. Please follow road safety guidelines.",
        content: "Citizens are advised to avoid unnecessary travel during severe weather conditions."
    },
    {
        id: 4,
        title: "Training Academy Opens New Programs",
        date: "Jan 22, 2026",
        category: "announcement",
        icon: "📚",
        description: "Advanced forensics and investigation programs launched.",
        content: "New training programs designed to enhance officer skills and professional development."
    },
    {
        id: 5,
        title: "Traffic Safety Week Concluded Successfully",
        date: "Jan 20, 2026",
        category: "achievement",
        icon: "🚗",
        description: "Massive awareness campaign reached 50,000+ citizens.",
        content: "Traffic Safety Week 2026 was a grand success with widespread public participation."
    },
    {
        id: 6,
        title: "Missing Person Alert",
        date: "Jan 18, 2026",
        category: "alert",
        icon: "👤",
        description: "Help us find 15-year-old Muhammad Hassan missing since Jan 15.",
        content: "Please contact nearest police station if you have any information."
    },
    {
        id: 7,
        title: "Community Policing Initiative Expands",
        date: "Jan 15, 2026",
        category: "achievement",
        icon: "👥",
        description: "50 new community police teams deployed across major cities.",
        content: "Enhanced community engagement for better public safety and trust."
    },
    {
        id: 8,
        title: "Road Safety Tips for Winter",
        date: "Jan 12, 2026",
        category: "announcement",
        icon: "❄️",
        description: "Stay safe with our winter driving checklist.",
        content: "Follow these tips to ensure your and others' safety during winter season."
    }
];

// ============================================
// Gallery Database
// ============================================
const galleryItems = [
    {id: 1, title: "Police Patrol Operations", category: "operations", icon: "🚗"},
    {id: 2, title: "Elite Force Training", category: "training", icon: "🏋️"},
    {id: 3, title: "Community Event", category: "community", icon: "👥"},
    {id: 4, title: "Crime Scene Investigation", category: "operations", icon: "🔍"},
    {id: 5, title: "Police Academy Ceremony", category: "training", icon: "🎓"},
    {id: 6, title: "International Conference", category: "events", icon: "🌍"},
    {id: 7, title: "K-9 Unit Demo", category: "operations", icon: "🐕"},
    {id: 8, title: "Traffic Control Exercise", category: "training", icon: "🚦"},
    {id: 9, title: "Community Outreach", category: "community", icon: "🤝"},
    {id: 10, title: "Awards Ceremony", category: "events", icon: "🏆"},
    {id: 11, title: "Night Patrol", category: "operations", icon: "🌙"},
    {id: 12, title: "Officer Training", category: "training", icon: "📋"}
];

// ============================================
// Police Stations Database
// ============================================
const policestations = [
    {
        id: 1,
        name: "Karachi Central Police Station",
        city: "Karachi",
        district: "Karachi",
        address: "M.A. Jinnah Road, Karachi",
        phone: "021-9273020",
        email: "kcp@policepa.gov.pk"
    },
    {
        id: 2,
        name: "Lahore City Police Station",
        city: "Lahore",
        district: "Lahore",
        address: "Racecourse Road, Lahore",
        phone: "042-99212222",
        email: "lcp@policepa.gov.pk"
    },
    {
        id: 3,
        name: "Islamabad Police Station",
        city: "Islamabad",
        district: "Islamabad",
        address: "Secretariat Road, Islamabad",
        phone: "051-9252161",
        email: "icp@policepa.gov.pk"
    },
    {
        id: 4,
        name: "Peshawar Police Station",
        city: "Peshawar",
        district: "Peshawar",
        address: "Cantonment Road, Peshawar",
        phone: "091-5273234",
        email: "pcp@policepa.gov.pk"
    },
    {
        id: 5,
        name: "Multan Police Station",
        city: "Multan",
        district: "Multan",
        address: "Fort Road, Multan",
        phone: "061-4542789",
        email: "mcp@policepa.gov.pk"
    },
    {
        id: 6,
        name: "Quetta Police Station",
        city: "Quetta",
        district: "Quetta",
        address: "Zarghoon Road, Quetta",
        phone: "081-9201111",
        email: "qcp@policepa.gov.pk"
    },
    {
        id: 7,
        name: "Faisalabad Police Station",
        city: "Faisalabad",
        district: "Faisalabad",
        address: "Sanda Road, Faisalabad",
        phone: "041-9224567",
        email: "fcp@policepa.gov.pk"
    },
    {
        id: 8,
        name: "Rawalpindi Police Station",
        city: "Rawalpindi",
        district: "Rawalpindi",
        address: "Rajah Bazaar, Rawalpindi",
        phone: "051-5560505",
        email: "rcp@policepa.gov.pk"
    },
    {
        id: 9,
        name: "Hyderabad Police Station",
        city: "Hyderabad",
        district: "Hyderabad",
        address: "Ghazni Street, Hyderabad",
        phone: "022-9203020",
        email: "hcp@policepa.gov.pk"
    },
    {
        id: 10,
        name: "Gujranwala Police Station",
        city: "Gujranwala",
        district: "Gujranwala",
        address: "Mall Road, Gujranwala",
        phone: "055-3202020",
        email: "gcp@policepa.gov.pk"
    }
];

// ============================================
// Load Stations on Stations Page
// ============================================
function loadStations() {
    const stationsContainer = document.getElementById('stationsContainer');
    if (!stationsContainer) return;

    stationsContainer.innerHTML = '';
    policestations.forEach(station => {
        const stationCard = document.createElement('div');
        stationCard.className = 'station-card';
        stationCard.innerHTML = `
            <h3>${station.name}</h3>
            <p><strong>City:</strong> ${station.city}</p>
            <p><strong>District:</strong> ${station.district}</p>
            <p><strong>Address:</strong> ${station.address}</p>
            <p class="phone"><strong>📞</strong> ${station.phone}</p>
            <p><strong>Email:</strong> ${station.email}</p>
        `;
        stationsContainer.appendChild(stationCard);
    });
}

// ============================================
// Search Stations
// ============================================
function searchStations() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const stationsContainer = document.getElementById('stationsContainer');
    
    if (!stationsContainer) return;

    if (searchInput.trim() === '') {
        loadStations();
        return;
    }

    // Show loading
    stationsContainer.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px;"><div class="loading-spinner large"></div><p style="margin-top: 15px; color: #999;">Searching stations...</p></div>';

    // Simulate search delay
    setTimeout(() => {
        const filteredStations = policestations.filter(station => 
            station.city.toLowerCase().includes(searchInput) ||
            station.district.toLowerCase().includes(searchInput) ||
            station.name.toLowerCase().includes(searchInput)
        );

        stationsContainer.innerHTML = '';

        if (filteredStations.length === 0) {
            stationsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999; padding: 40px;">🔍 No stations found. Try another search.</p>';
            toast.warning('No stations found for your search');
            return;
        }

        filteredStations.forEach(station => {
            const stationCard = document.createElement('div');
            stationCard.className = 'station-card';
            stationCard.innerHTML = `
                <h3>${station.name}</h3>
                <p><strong>City:</strong> ${station.city}</p>
                <p><strong>District:</strong> ${station.district}</p>
                <p><strong>Address:</strong> ${station.address}</p>
                <p class="phone"><strong>📞</strong> ${station.phone}</p>
                <p><strong>Email:</strong> ${station.email}</p>
            `;
            stationsContainer.appendChild(stationCard);
        });

        toast.success(`Found ${filteredStations.length} station(s)`);
    }, 500);
}

// ============================================
// Mobile Menu Toggle
// ============================================
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close menu when a link is clicked
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
}

// ============================================
// Contact Form Submission
// ============================================
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    // Initialize form validator
    const validator = new FormValidator(contactForm);

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validate form
        if (!validator.validateForm()) {
            toast.error('Please fix the errors in the form');
            return;
        }

        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value.trim();

        // Show loading
        loading.show('Sending your message...');

        // Simulate form submission
        setTimeout(() => {
            console.log({name, email, phone, subject, message});
            loading.hide();
            
            // Show success message
            toast.success('✓ Message sent successfully! We will contact you soon.');
            
            // Reset form
            contactForm.reset();
            
            // Clear validation styles
            contactForm.querySelectorAll('input, textarea').forEach(field => {
                field.classList.remove('valid', 'invalid');
            });
        }, 1500);
    });
}

// ============================================
// Show Form Message
// ============================================
function showFormMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    if (!formMessage) return;

    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
}

// ============================================
// Add active class to current page link
// ============================================
function setActiveNavLink() {
    const currentLocation = location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentLocation) {
            link.classList.add('active');
        }
    });
}

// ============================================
// Scroll to top functionality
// ============================================
function setupScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.id = 'scrollToTop';
    scrollBtn.innerHTML = '↑';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background-color: #0052a3;
        color: white;
        border: none;
        padding: 12px 15px;
        border-radius: 50%;
        cursor: pointer;
        font-size: 20px;
        display: none;
        z-index: 999;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(scrollBtn);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({top: 0, behavior: 'smooth'});
    });

    scrollBtn.addEventListener('mouseover', () => {
        scrollBtn.style.backgroundColor = '#ff5722';
    });

    scrollBtn.addEventListener('mouseout', () => {
        scrollBtn.style.backgroundColor = '#0052a3';
    });
}

// ============================================
// Search input Enter key functionality
// ============================================
function setupSearchKeyboard() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchStations();
            }
        });
    }
}

// ============================================
// Initialize on page load
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    setupMobileMenu();
    setupContactForm();
    setActiveNavLink();
    setupScrollToTop();
    setupSearchKeyboard();
    setupFAQ();
    
    // Load stations if on stations page
    if (document.getElementById('stationsContainer')) {
        loadStations();
    }
    
    // Load news if on news page
    if (document.getElementById('newsContainer')) {
        loadNews('all');
    }
    
    // Load gallery if on gallery page
    if (document.getElementById('galleryGrid')) {
        loadGallery('all');
    }
});

// ============================================
// FAQ Toggle Functionality
// ============================================
function setupFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                item.classList.toggle('active');
            });
        }
    });
}

function toggleFAQ(element) {
    const faqItem = element.closest('.faq-item');
    if (faqItem) {
        faqItem.classList.toggle('active');
    }
}

// ============================================
// News Loading and Filtering
// ============================================
function loadNews(category = 'all') {
    const newsContainer = document.getElementById('newsContainer');
    if (!newsContainer) return;

    let filteredNews = newsArticles;
    if (category !== 'all') {
        filteredNews = newsArticles.filter(article => article.category === category);
    }

    newsContainer.innerHTML = '';
    filteredNews.forEach(article => {
        const newsCard = document.createElement('div');
        newsCard.className = 'news-card';
        newsCard.innerHTML = `
            <div class="news-image">${article.icon}</div>
            <div class="news-content">
                <p class="news-date">${article.date}</p>
                <h3 class="news-title">${article.title}</h3>
                <p class="news-desc">${article.description}</p>
                <a href="#" class="read-more">Read More →</a>
            </div>
        `;
        newsContainer.appendChild(newsCard);
    });

    updateFilterButtons(category);
}

function filterNews(category) {
    loadNews(category);
}

function updateFilterButtons(active) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase().includes(active) || (active === 'all' && btn.textContent.includes('All'))) {
            btn.classList.add('active');
        }
    });
}

// ============================================
// Gallery Loading and Filtering
// ============================================
function loadGallery(category = 'all') {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;

    let filteredGallery = galleryItems;
    if (category !== 'all') {
        filteredGallery = galleryItems.filter(item => item.category === category);
    }

    galleryGrid.innerHTML = '';
    filteredGallery.forEach(item => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            ${item.icon}
            <div class="gallery-overlay">
                <h4>${item.title}</h4>
            </div>
        `;
        galleryItem.onclick = () => openImageModal(item);
        galleryGrid.appendChild(galleryItem);
    });

    updateGalleryFilterButtons(category);
}

function filterGallery(category) {
    loadGallery(category);
}

function updateGalleryFilterButtons(active) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase().includes(active) || (active === 'all' && btn.textContent.includes('All'))) {
            btn.classList.add('active');
        }
    });
}

// ============================================
// Image Modal Functions
// ============================================
function openImageModal(item) {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');

    if (modal) {
        modal.style.display = 'block';
        modalImage.innerHTML = `<div style="font-size: 100px;">${item.icon}</div>`;
        modalCaption.textContent = item.title;
    }
}

function closeModal() {
    const modal = document.getElementById('imageModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('imageModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// ============================================
// Toast Notification System
// ============================================
class Toast {
    constructor() {
        this.container = document.getElementById('toastContainer') || this.createContainer();
    }

    createContainer() {
        const container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
        return container;
    }

    show(message, type = 'info', duration = 5000) {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const iconMap = {
            success: '✓',
            error: '✕',
            warning: '⚠',
            info: 'ℹ'
        };

        toast.innerHTML = `
            <span class="toast-icon">${iconMap[type]}</span>
            <span class="toast-message">${message}</span>
            <button class="toast-close" onclick="this.parentElement.remove()">×</button>
        `;

        this.container.appendChild(toast);

        if (duration > 0) {
            setTimeout(() => {
                toast.remove();
            }, duration);
        }

        return toast;
    }

    success(message, duration = 5000) {
        return this.show(message, 'success', duration);
    }

    error(message, duration = 5000) {
        return this.show(message, 'error', duration);
    }

    warning(message, duration = 5000) {
        return this.show(message, 'warning', duration);
    }

    info(message, duration = 5000) {
        return this.show(message, 'info', duration);
    }
}

const toast = new Toast();

// ============================================
// Loading System
// ============================================
class LoadingManager {
    constructor() {
        this.overlay = document.getElementById('loadingOverlay') || this.createOverlay();
    }

    createOverlay() {
        const overlay = document.createElement('div');
        overlay.id = 'loadingOverlay';
        overlay.className = 'loading-overlay';
        overlay.innerHTML = `
            <div class="loading-box">
                <div class="loading-spinner large"></div>
                <h3>Processing...</h3>
            </div>
        `;
        document.body.appendChild(overlay);
        return overlay;
    }

    show(message = 'Processing...') {
        const loadingBox = this.overlay.querySelector('.loading-box h3');
        if (loadingBox) loadingBox.textContent = message;
        this.overlay.classList.add('active');
    }

    hide() {
        this.overlay.classList.remove('active');
    }
}

const loading = new LoadingManager();

// ============================================
// Form Validation System
// ============================================
class FormValidator {
    constructor(formElement) {
        this.form = formElement;
        this.setupValidation();
    }

    setupValidation() {
        if (!this.form) return;

        const inputs = this.form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.validateField(input));
        });
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        } else if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        } else if (field.type === 'tel' && value) {
            const phoneRegex = /^[\d\s\-\+\(\)]{7,}$/;
            if (!phoneRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
        } else if (field.name === 'message' && value && value.length < 10) {
            isValid = false;
            errorMessage = 'Message must be at least 10 characters';
        }

        this.updateFieldUI(field, isValid, errorMessage);
        return isValid;
    }

    updateFieldUI(field, isValid, errorMessage) {
        const formGroup = field.closest('.form-group');
        if (!formGroup) return;

        const errorElement = formGroup.querySelector('.form-error') || 
            (() => {
                const error = document.createElement('div');
                error.className = 'form-error';
                field.parentNode.insertBefore(error, field.nextSibling);
                return error;
            })();

        if (isValid && field.value.trim()) {
            field.classList.remove('invalid');
            field.classList.add('valid');
            errorElement.classList.remove('show');
        } else if (!isValid && errorMessage) {
            field.classList.remove('valid');
            field.classList.add('invalid');
            errorElement.textContent = errorMessage;
            errorElement.classList.add('show');
        } else {
            field.classList.remove('valid', 'invalid');
            errorElement.classList.remove('show');
        }
    }

    validateForm() {
        const inputs = this.form.querySelectorAll('input[required], textarea[required]');
        let isFormValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isFormValid = false;
            }
        });

        return isFormValid;
    }
}

// ============================================
// Smooth scrolling for anchor links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({behavior: 'smooth'});
            }
        }
    });
});
