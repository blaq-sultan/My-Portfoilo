// ============================================
// DOM Elements
// ============================================

const navMenu = document.querySelector('.nav-menu');
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const currentYear = document.getElementById('currentYear');

// ============================================
// EmailJS Configuration
// ============================================
// To set up EmailJS:
// 1. Go to https://www.emailjs.com and create a free account
// 2. Create an email service (Gmail, Outlook, etc.)
// 3. Create an email template
// 4. Get your Public Key, Service ID, and Template ID
// 5. Replace the values below

const EMAILJS_CONFIG = {
    PUBLIC_KEY: '7nmqSR6Vx1vCbjPZX', // Replace with your EmailJS Public Key
    SERVICE_ID: 'service_8netvmk', // Replace with your EmailJS Service ID
    TEMPLATE_ID: 'template_5otnh73' // Replace with your EmailJS Template ID
};

// EmailJS will be initialized when first needed (on form submit)

// ============================================
// Initialize AOS (Animate On Scroll)
// ============================================

if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100,
        disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
    });
}

// ============================================
// Set Current Year in Footer
// ============================================

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// ============================================
// Mobile Menu Toggle
// ============================================

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
        mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });
}

// ============================================
// Smooth Scroll for Navigation Links
// ============================================

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        // Only handle anchor links
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const navHeight = document.querySelector('.main-nav').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ============================================
// Active Navigation Link Highlighting
// ============================================

const sections = document.querySelectorAll('section[id]');

function highlightActiveNav() {
    const scrollY = window.pageYOffset;
    const navHeight = document.querySelector('.main-nav').offsetHeight;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - navHeight - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });

    // Handle home section
    if (scrollY < 100) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#home') {
                link.classList.add('active');
            }
        });
    }
}

// Throttle scroll event for performance
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            highlightActiveNav();
            ticking = false;
        });
        ticking = true;
    }
});

// Initial call
highlightActiveNav();

// ============================================
// Form Validation and Submission
// ============================================

if (contactForm) {
    const formFields = {
        name: {
            input: document.getElementById('name'),
            error: document.getElementById('name-error'),
            validate: (value) => {
                if (!value.trim()) return 'Name is required';
                if (value.trim().length < 2) return 'Name must be at least 2 characters';
                return '';
            }
        },
        email: {
            input: document.getElementById('email'),
            error: document.getElementById('email-error'),
            validate: (value) => {
                if (!value.trim()) return 'Email is required';
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) return 'Please enter a valid email address';
                return '';
            }
        },
        message: {
            input: document.getElementById('message'),
            error: document.getElementById('message-error'),
            validate: (value) => {
                if (!value.trim()) return 'Message is required';
                if (value.trim().length < 10) return 'Message must be at least 10 characters';
                return '';
            }
        }
    };

    const formSuccess = document.getElementById('formSuccess');

    // Real-time validation
    Object.keys(formFields).forEach(fieldName => {
        const field = formFields[fieldName];
        if (field.input) {
            field.input.addEventListener('blur', () => {
                validateField(fieldName);
            });

            field.input.addEventListener('input', () => {
                if (field.error && field.error.textContent) {
                    validateField(fieldName);
                }
            });
        }
    });

    function validateField(fieldName) {
        const field = formFields[fieldName];
        if (!field || !field.input) return;

        const value = field.input.value;
        const error = field.validate(value);

        if (field.error) {
            field.error.textContent = error;
            field.input.setAttribute('aria-invalid', error ? 'true' : 'false');
        }

        return !error;
    }

    function validateForm() {
        let isValid = true;
        Object.keys(formFields).forEach(fieldName => {
            if (!validateField(fieldName)) {
                isValid = false;
            }
        });
        return isValid;
    }

    // Form submission
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            // Focus on first invalid field
            Object.keys(formFields).forEach(fieldName => {
                const field = formFields[fieldName];
                if (field.error && field.error.textContent) {
                    field.input.focus();
                    return;
                }
            });
            return;
        }

        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        // Disable submit button
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Sending...</span>';

        // Get form data
        const formData = {
            name: formFields.name.input.value,
            email: formFields.email.input.value,
            message: formFields.message.input.value
        };

        try {
            // ============================================
            // EmailJS Integration
            // ============================================
            // Check if EmailJS is configured (validate that values are not empty or placeholders)
            if (!EMAILJS_CONFIG.PUBLIC_KEY || 
                !EMAILJS_CONFIG.SERVICE_ID || 
                !EMAILJS_CONFIG.TEMPLATE_ID ||
                EMAILJS_CONFIG.PUBLIC_KEY === '7nmqSR6Vx1vCbjPZX' || 
                EMAILJS_CONFIG.SERVICE_ID === 'service_8netvmk' || 
                EMAILJS_CONFIG.TEMPLATE_ID === 'template_5otnh73') {
                console.warn('EmailJS not configured. Please update EMAILJS_CONFIG in script.js');
                throw new Error('Email service not configured. Please contact the website administrator.');
            }

            // Prepare email template parameters
            const templateParams = {
                from_name: formData.name,
                from_email: formData.email,
                message: formData.message,
                to_name: 'Joel Nkonye', // Your name
                reply_to: formData.email
            };

            // Send email using EmailJS
            if (typeof emailjs === 'undefined') {
                console.error('EmailJS library not loaded');
                throw new Error('EmailJS library not loaded. Please check if the EmailJS script is included in your HTML.');
            }

            // Initialize EmailJS with public key
            try {
                emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
                console.log('EmailJS initialized successfully');
            } catch (initError) {
                console.warn('EmailJS initialization warning:', initError);
                // Continue anyway, as init might have already been called
            }
            
            // Send the email
            console.log('Attempting to send email with:', {
                serviceId: EMAILJS_CONFIG.SERVICE_ID,
                templateId: EMAILJS_CONFIG.TEMPLATE_ID,
                params: templateParams
            });
            
            const response = await emailjs.send(
                EMAILJS_CONFIG.SERVICE_ID,
                EMAILJS_CONFIG.TEMPLATE_ID,
                templateParams
            );
            
            console.log('Email sent successfully:', response.status, response.text);

            // Show success message
            if (formSuccess) {
                formSuccess.textContent = 'Thank you for your message! I\'ll get back to you soon.';
                formSuccess.classList.add('show');
                contactForm.reset();
                
                // Clear all error messages
                Object.keys(formFields).forEach(fieldName => {
                    const field = formFields[fieldName];
                    if (field.error) field.error.textContent = '';
                    if (field.input) field.input.setAttribute('aria-invalid', 'false');
                });

                // Hide success message after 5 seconds
                setTimeout(() => {
                    formSuccess.classList.remove('show');
                }, 5000);
            }

            // Scroll to success message
            formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        } catch (error) {
            console.error('Form submission error:', error);
            console.error('Error details:', {
                message: error.message,
                text: error.text,
                status: error.status
            });
            
            if (formSuccess) {
                // Show more specific error message
                let errorMessage = 'Sorry, there was an error sending your message. ';
                if (error.text) {
                    errorMessage += `Error: ${error.text}`;
                } else if (error.message) {
                    errorMessage += error.message;
                } else {
                    errorMessage += 'Please try again or contact me directly via email.';
                }
                
                formSuccess.textContent = errorMessage;
                formSuccess.classList.add('show');
                formSuccess.style.background = 'rgba(244, 67, 54, 0.2)';
                formSuccess.style.borderColor = '#f44336';
                formSuccess.style.color = '#f44336';
            }
        } finally {
            // Re-enable submit button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    });
}

// ============================================
// Keyboard Navigation
// ============================================

// Close mobile menu on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        if (mobileMenuToggle) {
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
        }
        document.body.style.overflow = '';
    }
});

// ============================================
// Intersection Observer for Animations (Optional Enhancement)
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        }
    });
}, observerOptions);

// Observe all project cards and experience items
document.querySelectorAll('.project-card, .experience-item').forEach(el => {
    observer.observe(el);
});

// ============================================
// Performance: Lazy Load Spline Viewer
// ============================================

if ('IntersectionObserver' in window) {
    const splineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Spline viewer will load automatically
                splineObserver.unobserve(entry.target);
            }
        });
    }, {
        rootMargin: '50px'
    });

    const splineViewer = document.querySelector('spline-viewer');
    if (splineViewer) {
        splineObserver.observe(splineViewer);
    }
}

// ============================================
// Console Message (Optional)
// ============================================

console.log('%c👋 Hello!', 'font-size: 20px; font-weight: bold; color: #0084ff;');
console.log('%cInterested in my work? Check out my GitHub or reach out via the contact form!', 'font-size: 14px; color: #7f42a7;');

