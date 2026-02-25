/**
 * Watson Chatbot Website - Main JavaScript
 * =========================================
 * This file handles all interactive functionality
 * for the Watson-powered chatbot website.
 */

// DOM Elements
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinkItems = document.querySelectorAll('.nav-links a');

/**
 * Mobile Navigation Toggle
 */
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

/**
 * Navbar Scroll Effect
 * Changes navbar appearance on scroll
 */
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.style.padding = '0.5rem 0';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.padding = '1rem 0';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

/**
 * Active Navigation Link
 * Highlights the current section in navigation
 */
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinkItems.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
});

/**
 * Smooth Scroll for Anchor Links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        // Skip if href is just '#' or empty
        if (!href || href === '#') {
            e.preventDefault();
            return;
        }
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/**
 * Form Submission Handler
 */
function handleSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const form = event.target;
    const formData = new FormData(form);
    
    // Show success message (in a real app, you'd send this to a server)
    alert('Thank you for your message! We will get back to you soon.');
    
    // Reset form
    form.reset();
}

/**
 * Open Watson Chatbot Programmatically
 * This function can be called to open the Watson Assistant chat widget
 */
function openChatbot() {
    // Check if Watson Assistant is loaded
    if (window.watsonAssistantChatInstance) {
        window.watsonAssistantChatInstance.openWindow();
    } else {
        // Watson is loading or not ready yet, wait a moment and try to trigger it
        console.log('Watson chatbot opening...');
    }
}

// Store Watson instance when it loads
document.addEventListener('DOMContentLoaded', () => {
    // Check periodically if Watson is loaded
    const checkWatson = setInterval(() => {
        if (window.watsonAssistantChat) {
            window.watsonAssistantChatInstance = window.watsonAssistantChat;
            clearInterval(checkWatson);
            console.log('Watson Assistant ready!');
        }
    }, 500);
});

/**
 * Intersection Observer for Animations
 * Adds fade-in animation to elements as they come into view
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe feature cards and other animated elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .about-content, .contact-item');
    animatedElements.forEach(el => observer.observe(el));
});

/**
 * Typing Animation for Hero Section
 * Optional: Adds dynamic text typing effect
 */
class TypeWriter {
    constructor(txtElement, words, wait = 3000) {
        this.txtElement = txtElement;
        this.words = words;
        this.txt = '';
        this.wordIndex = 0;
        this.wait = parseInt(wait, 10);
        this.type();
        this.isDeleting = false;
    }

    type() {
        const current = this.wordIndex % this.words.length;
        const fullTxt = this.words[current];

        if (this.isDeleting) {
            this.txt = fullTxt.substring(0, this.txt.length - 1);
        } else {
            this.txt = fullTxt.substring(0, this.txt.length + 1);
        }

        this.txtElement.innerHTML = `<span class="txt">${this.txt}</span>`;

        let typeSpeed = 100;

        if (this.isDeleting) {
            typeSpeed /= 2;
        }

        if (!this.isDeleting && this.txt === fullTxt) {
            typeSpeed = this.wait;
            this.isDeleting = true;
        } else if (this.isDeleting && this.txt === '') {
            this.isDeleting = false;
            this.wordIndex++;
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

/**
 * Analytics Event Tracking (Optional)
 * Track user interactions for analytics
 */
function trackEvent(category, action, label) {
    // If Google Analytics is configured
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
    console.log(`Event tracked: ${category} - ${action} - ${label}`);
}

// Track chatbot interactions
document.querySelector('.btn-secondary[onclick="openChatbot()"]')?.addEventListener('click', () => {
    trackEvent('Chatbot', 'Open', 'Hero Button');
});

/**
 * Console Welcome Message
 */
console.log(`
╔═══════════════════════════════════════════════╗
║   Watson Chatbot Website                      ║
║   Powered by IBM Watson Assistant             ║
║                                               ║
║   Need help? Visit IBM Cloud documentation    ║
╚═══════════════════════════════════════════════╝
`);

// Add CSS for fade-in animation
const style = document.createElement('style');
style.textContent = `
    .feature-card,
    .about-content,
    .contact-item {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .feature-card.fade-in,
    .about-content.fade-in,
    .contact-item.fade-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .hamburger.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
`;
document.head.appendChild(style);
