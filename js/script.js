// ========================================
// NAVIGATION TOGGLE
// ========================================

const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

// ========================================
// FAQ ACCORDION
// ========================================

function toggleFAQ(element) {
    const faqItem = element.parentElement;
    
    // Close all other FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
            item.classList.remove('active');
        }
    });
    
    // Toggle current FAQ
    faqItem.classList.toggle('active');
}

// ========================================
// SCROLL TO TOP BUTTON
// ========================================

const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ========================================
// BOOKING FORM
// ========================================

const bookingForm = document.getElementById('bookingForm');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = {
        fullname: document.getElementById('fullname').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        treatment: document.getElementById('treatment').value,
        date: document.getElementById('date').value,
        time: document.getElementById('time').value,
        message: document.getElementById('message').value
    };
    
    // Log form data (in a real application, you would send this to a server)
    console.log('Booking Form Submitted:', formData);
    
    // Show success message
    showNotification('Appointment request submitted successfully! We will contact you soon.', 'success');
    
    // Reset form
    bookingForm.reset();
});

// ========================================
// NEWSLETTER FORM
// ========================================

const newsletterForm = document.getElementById('newsletterForm');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = newsletterForm.querySelector('input[type="email"]').value;
    
    console.log('Newsletter Subscription:', email);
    
    showNotification('Thank you for subscribing to our newsletter!', 'success');
    
    newsletterForm.reset();
});

// ========================================
// NOTIFICATION SYSTEM
// ========================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Styling for notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 5px;
        background-color: ${type === 'success' ? '#4caf50' : '#2196f3'};
        color: white;
        font-weight: 600;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        animation: slideInRight 0.3s ease;
        z-index: 1000;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// ========================================
// SMOOTH SCROLLING LINK BEHAVIOR
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const offsetTop = target.offsetTop - 70;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// LAZY LOADING IMAGES
// ========================================

function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ========================================
// ANIMATION ON SCROLL
// ========================================

function animateOnScroll() {
    const elements = document.querySelectorAll('[data-animate]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(el => observer.observe(el));
}

// ========================================
// SERVICE CARDS CLICK HANDLER
// ========================================

document.querySelectorAll('.btn-learn-more').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const serviceName = this.parentElement.querySelector('h3').textContent;
        showNotification(`Learn more about ${serviceName}. Redirecting to details...`, 'info');
        
        // In a real application, you would navigate to a details page
        // window.location.href = `/service/${serviceName}`;
    });
});

// ========================================
// GALLERY LIGHTBOX (Optional Enhancement)
// ========================================

document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const label = this.querySelector('.gallery-label').textContent;
        console.log('Gallery item clicked:', label);
        // You can implement a lightbox or modal here
    });
});

// ========================================
// FORM VALIDATION
// ========================================

function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#f44336';
        } else {
            input.style.borderColor = '#e0e0e0';
        }
    });
    
    return isValid;
}

// ========================================
// ACTIVE NAVIGATION LINK HIGHLIGHT
// ========================================

window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ========================================
// IMAGE MODAL/LIGHTBOX
// ========================================

function openImageModal(imageUrl, imageTitle = 'Image') {
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        animation: fadeIn 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div style="position: relative; max-width: 90%; max-height: 90%;">
            <img src="${imageUrl}" alt="${imageTitle}" style="max-width: 100%; max-height: 100%; border-radius: 10px;">
            <button onclick="this.parentElement.parentElement.remove()" style="
                position: absolute;
                top: -40px;
                right: 0;
                background: white;
                border: none;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                cursor: pointer;
                font-size: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #333;
            ">×</button>
            <p style="color: white; text-align: center; margin-top: 15px; font-size: 14px;">${imageTitle}</p>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close on ESC key
    const closeOnEsc = (e) => {
        if (e.key === 'Escape') {
            modal.remove();
            document.removeEventListener('keydown', closeOnEsc);
        }
    };
    
    document.addEventListener('keydown', closeOnEsc);
    
    // Close on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// ========================================
// GALLERY LIGHTBOX
// ========================================

document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const label = this.querySelector('.gallery-label').textContent;
        const placeholder = this.querySelector('[class*="placeholder"]');
        
        // Create a sample image or use placeholder
        const imageUrl = 'https://via.placeholder.com/800x600?text=' + encodeURIComponent(label);
        openImageModal(imageUrl, label);
    });
    
    // Add cursor pointer
    item.style.cursor = 'pointer';
});

// ========================================
// SERVICE DETAILS MODAL
// ========================================

document.querySelectorAll('.btn-learn-more').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const card = this.closest('.service-card');
        const serviceName = card.querySelector('h3').textContent;
        const serviceDesc = card.querySelector('p').textContent;
        const icon = card.querySelector('.service-icon i').className;
        
        showServiceModal(serviceName, serviceDesc, icon);
    });
});

function showServiceModal(name, desc, iconClass) {
    const modal = document.createElement('div');
    modal.className = 'service-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        animation: fadeIn 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div style="
            background: white;
            padding: 30px;
            border-radius: 15px;
            max-width: 500px;
            width: 90%;
            animation: slideInUp 0.3s ease;
            box-shadow: 0 10px 50px rgba(0,0,0,0.3);
        ">
            <div style="text-align: center; margin-bottom: 20px;">
                <i class="${iconClass}" style="
                    font-size: 3rem;
                    background: linear-gradient(135deg, #1e88e5, #26c6da);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                "></i>
            </div>
            <h2 style="color: #1e88e5; text-align: center; margin-bottom: 15px;">${name}</h2>
            <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">${desc}</p>
            
            <div style="margin: 20px 0;">
                <h4 style="color: #333; margin-bottom: 10px;">Why Choose This Treatment?</h4>
                <ul style="color: #666; padding-left: 20px; line-height: 1.8;">
                    <li>✓ Advanced technology</li>
                    <li>✓ FDA approved</li>
                    <li>✓ Minimal downtime</li>
                    <li>✓ Proven results</li>
                </ul>
            </div>
            
            <button onclick="this.parentElement.parentElement.remove()" style="
                width: 100%;
                padding: 12px;
                background: #1e88e5;
                color: white;
                border: none;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                transition: background 0.3s ease;
            " onmouseover="this.style.background='#1565c0'" onmouseout="this.style.background='#1e88e5'">
                Close
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') modal.remove();
    });
}

// ========================================
// TESTIMONIAL CAROUSEL
// ========================================

let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');

function rotateTestimonials() {
    if (testimonials.length === 0) return;
    
    testimonials.forEach((card, index) => {
        card.style.opacity = index === currentTestimonial ? '1' : '0.5';
        card.style.transform = index === currentTestimonial ? 'scale(1)' : 'scale(0.95)';
        card.style.transition = 'all 0.5s ease';
    });
    
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
}

// Auto-rotate testimonials every 5 seconds
if (testimonials.length > 1) {
    setInterval(rotateTestimonials, 5000);
}

// ========================================
// BLOG POST MODAL
// ========================================

document.querySelectorAll('.read-more').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const card = this.closest('.blog-card');
        const title = card.querySelector('h3').textContent;
        const date = card.querySelector('.blog-date').textContent;
        const excerpt = card.querySelector('p:not(.blog-date)').textContent;
        
        showBlogModal(title, date, excerpt);
    });
});

function showBlogModal(title, date, excerpt) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        overflow-y: auto;
        animation: fadeIn 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div style="
            background: white;
            padding: 30px;
            border-radius: 15px;
            max-width: 600px;
            width: 90%;
            margin: 20px auto;
            animation: slideInUp 0.3s ease;
        ">
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 20px;">
                <div>
                    <h2 style="color: #1e88e5; margin: 0 0 10px 0;">${title}</h2>
                    <span style="background: #4caf50; color: white; padding: 5px 15px; border-radius: 20px; font-size: 0.85rem;">${date}</span>
                </div>
                <button onclick="this.closest('div').closest('div').remove()" style="
                    background: #f44336;
                    color: white;
                    border: none;
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    font-size: 24px;
                    cursor: pointer;
                ">×</button>
            </div>
            
            <img src="https://via.placeholder.com/600x300?text=${encodeURIComponent(title)}" style="
                width: 100%;
                height: 300px;
                object-fit: cover;
                border-radius: 10px;
                margin-bottom: 20px;
            ">
            
            <p style="color: #666; line-height: 1.8; margin-bottom: 20px;">${excerpt}</p>
            
            <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                <p style="color: #666; margin: 0;"><strong>Continue reading:</strong> This is a preview of the full article. Sign up for our newsletter to get the complete version and more skincare tips delivered to your inbox!</p>
            </div>
            
            <button onclick="this.parentElement.remove()" style="
                width: 100%;
                padding: 12px;
                background: #1e88e5;
                color: white;
                border: none;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                transition: background 0.3s ease;
            " onmouseover="this.style.background='#1565c0'" onmouseout="this.style.background='#1e88e5'">
                Close Article
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

// ========================================
// COUNTER ANIMATION
// ========================================

function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const startTime = Date.now();
    
    const updateCounter = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.floor(start + (target - start) * progress);
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    };
    
    updateCounter();
}

// ========================================
// DYNAMIC STATS SECTION
// ========================================

function createStatsSection() {
    const stats = `
        <section style="padding: 60px 0; background: linear-gradient(135deg, #1e88e5, #26c6da); color: white; text-align: center;">
            <div class="container" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem;">
                <div>
                    <div style="font-size: 3rem; font-weight: bold; margin-bottom: 10px;" class="stat-counter">5000</div>
                    <p style="font-size: 1.1rem;">Happy Patients</p>
                </div>
                <div>
                    <div style="font-size: 3rem; font-weight: bold; margin-bottom: 10px;" class="stat-counter">15</div>
                    <p style="font-size: 1.1rem;">Years Experience</p>
                </div>
                <div>
                    <div style="font-size: 3rem; font-weight: bold; margin-bottom: 10px;" class="stat-counter">98</div>
                    <p style="font-size: 1.1rem;">Success Rate %</p>
                </div>
                <div>
                    <div style="font-size: 3rem; font-weight: bold; margin-bottom: 10px;" class="stat-counter">12</div>
                    <p style="font-size: 1.1rem;">Treatments</p>
                </div>
            </div>
        </section>
    `;
    
    return stats;
}

// ========================================
// IMAGE PLACEHOLDER REPLACER
// ========================================

function replaceImagePlaceholders() {
    // Replace hero image placeholder (clinic/dermatology theme)
    const heroPlaceholder = document.querySelector('.hero-image-placeholder');
    if (heroPlaceholder) {
        heroPlaceholder.style.backgroundImage = 'url("images/hero.svg")';
        heroPlaceholder.style.backgroundSize = 'cover';
        heroPlaceholder.style.backgroundPosition = 'center';
        heroPlaceholder.innerHTML = '';
    }

    // Replace doctor image placeholder (skin specialist)
    const doctorPlaceholder = document.querySelector('.doctor-image-placeholder');
    if (doctorPlaceholder) {
        doctorPlaceholder.style.backgroundImage = 'url("images/doctor.svg")';
        doctorPlaceholder.style.backgroundSize = 'cover';
        doctorPlaceholder.style.backgroundPosition = 'center';
        doctorPlaceholder.innerHTML = '';
    }

    // Replace gallery image placeholders (treatment before/after visuals)
    const galleryPlaceholders = document.querySelectorAll('.gallery-image-placeholder');
    galleryPlaceholders.forEach((placeholder, index) => {
        // These are all skin/treatment related (acne, pigmentation, laser hair removal, anti-aging, scar)
        const galleryImages = [
            'gallery-1.svg',
            'gallery-2.svg',
            'gallery-3.svg',
            'gallery-4.svg',
            'gallery-5.svg',
            'gallery-6.svg'
        ];

        placeholder.style.backgroundImage = `url("images/${galleryImages[index] || 'gallery-1.svg'}")`;
        placeholder.style.backgroundSize = 'cover';
        placeholder.style.backgroundPosition = 'center';
        placeholder.innerHTML = '';
    });

    // Replace blog image placeholders only if they are skin/dermatology related (they are general skincare topics here)
    const blogPlaceholders = document.querySelectorAll('.blog-image-placeholder');
    blogPlaceholders.forEach((placeholder, index) => {
        // These are still skin-related (skincare tips, acne, sunscreen, winter skincare, anti-aging, sensitive skin)
        const blogImages = ['blog-1.svg', 'blog-2.svg', 'blog-3.svg', 'blog-4.svg', 'blog-5.svg', 'blog-6.svg'];

        placeholder.style.backgroundImage = `url("images/${blogImages[index] || 'blog-1.svg'}")`;
        placeholder.style.backgroundSize = 'cover';
        placeholder.style.backgroundPosition = 'center';
        placeholder.innerHTML = '';
    });
}

// ========================================
// FORM INTERACTIONS
// ========================================

document.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('focus', function() {
        this.style.borderColor = '#1e88e5';
        this.style.boxShadow = '0 0 8px rgba(30, 136, 229, 0.2)';
    });
    
    field.addEventListener('blur', function() {
        this.style.borderColor = '#e0e0e0';
        this.style.boxShadow = 'none';
    });
});

// ========================================
// SMOOTH LOADING EFFECTS
// ========================================

function addLoadingEffect() {
    document.querySelectorAll('.service-card, .testimonial-card, .blog-card, .gallery-item').forEach((element, index) => {
        element.style.opacity = '0';
        element.style.animation = `fadeIn 0.6s ease ${index * 0.1}s forwards`;
    });
}

// ========================================
// INITIALIZATION APP
// ========================================

function initializeApp() {
    console.log('🌟 Radiant Skin Care Clinic Website Initialized');
    
    // Add minimum date to booking form (today)
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').setAttribute('min', today);
    
    // Replace image placeholders
    replaceImagePlaceholders();
    
    // Add loading effects
    addLoadingEffect();
    
    // Start testimonial rotation
    if (document.querySelectorAll('.testimonial-card').length > 1) {
        rotateTestimonials();
    }
    
    // Log feature activations
    console.log('✓ Image placeholders loaded');
    console.log('✓ Modals activated');
    console.log('✓ Gallery lightbox active');
    console.log('✓ Service details active');
    console.log('✓ Blog reader active');
    console.log('✓ Testimonial carousel active');
}

// Run initialization when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Get URL parameters
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    const results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// Format date to readable format
function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString('en-US', options);
}

// ========================================
// ERROR HANDLING
// ========================================

window.addEventListener('error', (event) => {
    console.error('An error occurred:', event.error);
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
});
