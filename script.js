// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when a link is clicked
const mobileMenuLinks = mobileMenu.querySelectorAll('a');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Intersection Observer for Fade-in Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements that should fade in
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Observe skill cards and project cards
document.querySelectorAll('.skill-card, .project-card').forEach(el => {
    observer.observe(el);
});

// Navigation Active Link Highlighting
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

const navObserverOptions = {
    threshold: 0.5
};

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${entry.target.id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, navObserverOptions);

sections.forEach(section => {
    navObserver.observe(section);
});

// Smooth Scroll Behavior for Navigation Links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// CTA Button Smooth Scroll
const ctaButtons = document.querySelectorAll('a[href^="#"]');
ctaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const href = button.getAttribute('href');
        if (href.startsWith('#') && href !== '#') {
            e.preventDefault();
            const targetElement = document.querySelector(href);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Scroll-based animations for elements
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const hero = document.getElementById('hero');

    // Parallax effect for hero section
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add animation delay to multiple elements
function addStaggeredAnimation() {
    const skillCards = document.querySelectorAll('.skill-card');
    const projectCards = document.querySelectorAll('.project-card');
    const fadeInElements = document.querySelectorAll('.fade-in');

    [skillCards, projectCards].forEach(collection => {
        collection.forEach((el, index) => {
            el.style.animationDelay = `${index * 0.1}s`;
        });
    });
}

// Initialize animations on page load
window.addEventListener('load', addStaggeredAnimation);

// Handle page visibility to pause animations when tab is not active
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Tab is hidden - you could pause animations here if needed
    } else {
        // Tab is visible - resume animations
    }
});

// Add hover effect to project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Add ripple effect to buttons
const buttons = document.querySelectorAll('button, a.inline-block, .project-card a');
buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        // Create ripple element
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';

        // Note: The ripple effect styling would need to be in CSS
        // This is a simplified version
    });
});

// Detect when scrolling reaches certain points for analytics
window.addEventListener('scroll', () => {
    const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;

    // You could use this for tracking user engagement
    if (scrollPercentage > 25) {
        // User scrolled past 25%
    }
    if (scrollPercentage > 75) {
        // User scrolled past 75%
    }
});

// Enhanced accessibility - keyboard navigation
document.addEventListener('keydown', (e) => {
    // Escape key to close mobile menu
    if (e.key === 'Escape') {
        mobileMenu.classList.add('hidden');
    }

    // Tab key for better keyboard navigation (browser handles this by default)
});

// Performance optimization - debounce scroll events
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

// Apply debounced scroll handler
const debouncedScroll = debounce(() => {
    // Add any expensive scroll operations here
}, 100);

window.addEventListener('scroll', debouncedScroll);

// Preload images for better performance
function preloadImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        const src = img.getAttribute('src');
        if (src) {
            const preloadImg = new Image();
            preloadImg.src = src;
        }
    });
}

// Call preload on page load
window.addEventListener('load', preloadImages);

// Form handling for contact section (if forms are added)
const contactForms = document.querySelectorAll('form');
contactForms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        // Add form submission logic here
        console.log('Form submitted');
    });
});

// Print current year in footer
document.addEventListener('DOMContentLoaded', () => {
    const year = new Date().getFullYear();
    const footerYear = document.querySelector('footer p');
    if (footerYear) {
        footerYear.textContent = `© ${year} [Your Name]. All rights reserved.`;
    }
});

// Prevent context menu on right-click (optional - can be removed for production)
// document.addEventListener('contextmenu', (e) => {
//     e.preventDefault();
// });

// Add console message for developers
console.log('%c Welcome to My Portfolio! ', 'background: linear-gradient(90deg, #60a5fa, #a78bfa); color: white; padding: 10px; border-radius: 5px; font-weight: bold;');
console.log('%c Built with HTML, CSS, JavaScript & Tailwind CSS ', 'color: #60a5fa; font-size: 12px;');
