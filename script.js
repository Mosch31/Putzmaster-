// 3D Website JavaScript - Putzmaster1 Version 4

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all 3D components
    initializeNavigation();
    initialize3DEffects();
    initializeScrollAnimations();
    initializeContactForm();
    initializeCounters();
    initializeTiltEffects();
    initializeFloatingElements();
});

// Navigation functionality
function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.querySelector('.mobile-toggle-3d');
    const navMenu = document.querySelector('.nav-menu-3d');
    const navLinks = document.querySelectorAll('.nav-link-3d');

    // Mobile menu toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });
    }

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
            }
        });
    });

    // Navbar scroll effect
    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', debounce(() => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            navbar.style.transform = 'translateY(0) translateZ(50px)';
            navbar.style.boxShadow = '0 15px 35px rgba(37, 99, 235, 0.15)';
        } else {
            navbar.style.transform = 'translateY(0) translateZ(0px)';
            navbar.style.boxShadow = '0 10px 30px rgba(37, 99, 235, 0.1)';
        }
        
        // Update active navigation based on scroll position
        updateActiveNavigation();
        
        lastScrollY = currentScrollY;
    }, 10));
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Update active navigation based on scroll position
function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link-3d');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Initialize 3D effects
function initialize3DEffects() {
    // Add 3D hover effects to cards
    const cards3D = document.querySelectorAll('.service-card-3d, .stat-card-3d, .feature-card-3d');
    
    cards3D.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) rotateX(5deg) rotateY(5deg) translateZ(20px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0deg) rotateY(0deg) translateZ(0px)';
        });
    });

    // 3D button effects
    const buttons3D = document.querySelectorAll('.btn-3d');
    
    buttons3D.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) translateZ(15px)';
            const shadow = this.querySelector('.btn-shadow');
            if (shadow) {
                shadow.style.transform = 'translateY(8px) translateZ(-20px)';
                shadow.style.opacity = '0.4';
            }
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) translateZ(0px)';
            const shadow = this.querySelector('.btn-shadow');
            if (shadow) {
                shadow.style.transform = 'translateY(5px) translateZ(-10px)';
                shadow.style.opacity = '0.2';
            }
        });
    });
}

// Initialize scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Trigger counter animation if it's a stat card
                if (entry.target.classList.contains('stat-card-3d')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll(
        '.service-card-3d, .stat-card-3d, .feature-card-3d, .gallery-item-3d, .section-header-3d'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px) translateZ(-20px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });

    // Add animate-in styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) translateZ(0px) !important;
        }
    `;
    document.head.appendChild(style);
}

// Initialize counter animations
function initializeCounters() {
    // This will be triggered by scroll animations
}

function animateCounter(statCard) {
    const numberElement = statCard.querySelector('.stat-number');
    const target = parseInt(numberElement.getAttribute('data-target'));
    
    if (!target || numberElement.classList.contains('animated')) return;
    
    numberElement.classList.add('animated');
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        numberElement.textContent = Math.floor(current);
    }, 40);
}

// Initialize tilt effects
function initializeTiltEffects() {
    const tiltElements = document.querySelectorAll('[data-tilt]');
    
    tiltElements.forEach(element => {
        element.addEventListener('mousemove', handleTilt);
        element.addEventListener('mouseleave', resetTilt);
    });
}

function handleTilt(e) {
    const element = e.currentTarget;
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    const rotateX = (mouseY / rect.height) * -20;
    const rotateY = (mouseX / rect.width) * 20;
    
    element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
}

function resetTilt(e) {
    const element = e.currentTarget;
    element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
}

// Initialize floating elements animation
function initializeFloatingElements() {
    const floatingElements = document.querySelectorAll('.float-item');
    
    floatingElements.forEach((element, index) => {
        // Add random movement
        setInterval(() => {
            const randomX = (Math.random() - 0.5) * 20;
            const randomY = (Math.random() - 0.5) * 20;
            const randomRotate = (Math.random() - 0.5) * 360;
            
            element.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${randomRotate}deg)`;
        }, 3000 + index * 500);
    });
}

// Contact form functionality
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmission);
        
        // Add 3D focus effects to form inputs
        const formInputs = contactForm.querySelectorAll('input, select, textarea');
        formInputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.style.transform = 'translateZ(10px)';
                this.style.boxShadow = '0 10px 25px rgba(37, 99, 235, 0.15)';
            });
            
            input.addEventListener('blur', function() {
                this.style.transform = 'translateZ(0px)';
                this.style.boxShadow = 'none';
            });
        });
    }
}

function handleFormSubmission(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const service = formData.get('service');
    const message = formData.get('message');
    
    // Validation
    if (!name || !email || !message) {
        show3DNotification('Bitte füllen Sie alle Pflichtfelder aus.', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        show3DNotification('Bitte geben Sie eine gültige E-Mail-Adresse ein.', 'error');
        return;
    }
    
    // Create mailto link
    const subject = encodeURIComponent(`Anfrage von ${name} - Putzmaster1`);
    const body = encodeURIComponent(
        `Name: ${name}\n` +
        `E-Mail: ${email}\n` +
        `Telefon: ${phone || 'Nicht angegeben'}\n` +
        `Gewünschte Leistung: ${service || 'Nicht spezifiziert'}\n\n` +
        `Nachricht:\n${message}`
    );
    
    const mailtoLink = `mailto:Putzmaster1@web.de?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;
    
    show3DNotification('Vielen Dank! Ihr E-Mail-Programm wird geöffnet.', 'success');
    e.target.reset();
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function show3DNotification(message, type) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification-3d');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification-3d ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #10b981, #34d399)' : 'linear-gradient(135deg, #ef4444, #f87171)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 15px;
        box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(400px) translateZ(50px);
        transition: all 0.3s ease;
        font-weight: 600;
        max-width: 350px;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0) translateZ(50px)';
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(400px) translateZ(50px)';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add CSS for form inputs
const formStyles = document.createElement('style');
formStyles.textContent = `
    .form-3d input,
    .form-3d select,
    .form-3d textarea {
        width: 100%;
        padding: 15px;
        border: 2px solid #e5e7eb;
        border-radius: 10px;
        font-family: 'Poppins', sans-serif;
        font-size: 1rem;
        transition: all 0.3s ease;
        background: white;
        transform-style: preserve-3d;
    }
    
    .form-3d input:focus,
    .form-3d select:focus,
    .form-3d textarea:focus {
        outline: none;
        border-color: #2563eb;
    }
    
    .form-3d label {
        display: block;
        margin-bottom: 8px;
        font-weight: 600;
        color: #374151;
    }
    
    .form-group-3d {
        margin-bottom: 1.5rem;
    }
    
    .form-row-3d {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1.5rem;
        margin-bottom: 1.5rem;
    }
    
    .contact-3d {
        background: linear-gradient(135deg, #f9fafb 0%, #ffffff 100%);
    }
    
    .contact-grid-3d {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 4rem;
        align-items: start;
    }
    
    .contact-card-3d {
        background: white;
        padding: 2rem;
        border-radius: 20px;
        box-shadow: 0 15px 35px rgba(37, 99, 235, 0.1);
        transform-style: preserve-3d;
    }
    
    .contact-item-3d {
        display: flex;
        align-items: center;
        gap: 1.5rem;
        margin-bottom: 2rem;
        padding: 1.5rem;
        background: #f9fafb;
        border-radius: 15px;
        transition: all 0.3s ease;
        transform-style: preserve-3d;
    }
    
    .contact-item-3d:hover {
        transform: translateX(10px) translateZ(10px);
        box-shadow: 0 10px 25px rgba(37, 99, 235, 0.1);
    }
    
    .contact-icon-3d {
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #2563eb, #3b82f6);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 1.2rem;
        transform: translateZ(5px);
    }
    
    .contact-details-3d h4 {
        color: #1f2937;
        font-size: 1.1rem;
        margin-bottom: 0.5rem;
        font-weight: 600;
    }
    
    .contact-details-3d p,
    .contact-details-3d a {
        color: #4b5563;
        text-decoration: none;
    }
    
    .contact-details-3d a:hover {
        color: #2563eb;
    }
    
    .contact-form-3d {
        background: white;
        padding: 2rem;
        border-radius: 20px;
        box-shadow: 0 15px 35px rgba(37, 99, 235, 0.1);
        transform-style: preserve-3d;
    }
    
    .gallery-3d {
        background: white;
    }
    
    .gallery-grid-3d {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 2rem;
    }
    
    .gallery-item-3d {
        transform-style: preserve-3d;
    }
    
    .gallery-card-3d {
        background: linear-gradient(135deg, #f9fafb, #ffffff);
        border: 2px solid #e5e7eb;
        border-radius: 20px;
        padding: 2rem;
        text-align: center;
        transition: all 0.3s ease;
        transform-style: preserve-3d;
        position: relative;
        overflow: hidden;
    }
    
    .gallery-card-3d:hover {
        transform: translateY(-10px) rotateX(5deg);
        box-shadow: 0 25px 50px rgba(37, 99, 235, 0.15);
        border-color: #2563eb;
    }
    
    .gallery-icon {
        width: 80px;
        height: 80px;
        background: linear-gradient(135deg, #2563eb, #3b82f6);
        border-radius: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 2rem;
        margin: 0 auto 1.5rem;
        transform: translateZ(10px);
    }
    
    .gallery-card-3d h4 {
        color: #1f2937;
        font-size: 1.3rem;
        margin-bottom: 1rem;
        font-weight: 700;
    }
    
    .gallery-card-3d p {
        color: #4b5563;
        line-height: 1.6;
        margin-bottom: 1rem;
    }
    
    .gallery-badge {
        position: absolute;
        top: 15px;
        right: 15px;
        background: linear-gradient(135deg, #f97316, #fb923c);
        color: white;
        padding: 5px 12px;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 600;
        transform: translateZ(15px);
    }
    
    .footer-3d {
        background: linear-gradient(135deg, #1f2937, #374151);
        color: white;
        padding: 3rem 0;
        text-align: center;
    }
    
    .footer-content-3d {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 2rem;
    }
    
    .footer-brand-3d {
        display: flex;
        align-items: center;
        gap: 15px;
    }
    
    .footer-text-3d p {
        margin-bottom: 0.5rem;
        color: #d1d5db;
    }
    
    .footer-contact-3d {
        display: flex;
        gap: 2rem;
        flex-wrap: wrap;
    }
    
    .footer-link-3d {
        display: flex;
        align-items: center;
        gap: 10px;
        color: #d1d5db;
        text-decoration: none;
        transition: all 0.3s ease;
        transform-style: preserve-3d;
    }
    
    .footer-link-3d:hover {
        color: #3b82f6;
        transform: translateZ(5px);
    }
    
    @media (max-width: 768px) {
        .form-row-3d {
            grid-template-columns: 1fr;
        }
        
        .contact-grid-3d {
            grid-template-columns: 1fr;
            gap: 2rem;
        }
        
        .footer-content-3d {
            flex-direction: column;
            text-align: center;
        }
        
        .footer-contact-3d {
            justify-content: center;
        }
    }
`;
document.head.appendChild(formStyles);

// Initialize 3D scene perspective on window resize
window.addEventListener('resize', debounce(() => {
    const scene3D = document.querySelector('.scene-3d');
    if (scene3D) {
        scene3D.style.perspectiveOrigin = 'center center';
    }
}, 100));
