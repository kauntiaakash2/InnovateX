// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializePersonaSelector();
    initializeToolForms();
    initializeScrollEffects();
    initializeAnimations();
});

// Navigation Functions
function initializeNavigation() {
    const navbar = document.querySelector('.navbar');
    const mobileMenu = document.querySelector('.mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = 'none';
        }
    });
    
    // Mobile menu toggle
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            const spans = mobileMenu.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // Dropdown interactions (desktop hover + focus, mobile click)
    const dropdownParents = document.querySelectorAll('.nav-menu .has-dropdown');
    dropdownParents.forEach(parent => {
        const link = parent.querySelector('a');
        const toggle = parent.querySelector('.dropdown-toggle');

        // Hover open/close for desktop
        parent.addEventListener('mouseenter', () => {
            parent.classList.add('open');
            link.setAttribute('aria-expanded', 'true');
            if (toggle) toggle.setAttribute('aria-expanded', 'true');
        });
        parent.addEventListener('mouseleave', () => {
            parent.classList.remove('open');
            link.setAttribute('aria-expanded', 'false');
            if (toggle) toggle.setAttribute('aria-expanded', 'false');
        });

        // Toggle on click (useful for mobile)
        if (toggle) {
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                const isOpen = parent.classList.toggle('open');
                link.setAttribute('aria-expanded', String(isOpen));
                toggle.setAttribute('aria-expanded', String(isOpen));
            });
        }

        // Keyboard accessibility
        link.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const isOpen = parent.classList.toggle('open');
                link.setAttribute('aria-expanded', String(isOpen));
            }
            if (e.key === 'Escape') {
                parent.classList.remove('open');
                link.setAttribute('aria-expanded', 'false');
            }
        });
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    resetMobileMenu();
                }
            }
        });
    });
}

function resetMobileMenu() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const spans = mobileMenu.querySelectorAll('span');
    spans[0].style.transform = 'none';
    spans[1].style.opacity = '1';
    spans[2].style.transform = 'none';
}

// Persona Selector Functions
function initializePersonaSelector() {
    const personaCards = document.querySelectorAll('.persona-card');
    
    personaCards.forEach(function(card) {
        card.addEventListener('click', function() {
            // Remove active class from all cards
            personaCards.forEach(function(c) {
                c.classList.remove('active');
            });
            
            // Add active class to clicked card
            this.classList.add('active');
            
            // Get persona type
            const persona = this.dataset.persona;
            
            // Update content based on persona (can be expanded)
            updateContentForPersona(persona);
            
            // Analytics tracking (if needed)
            console.log('Persona selected:', persona);
        });
    });
}

function updateContentForPersona(persona) {
    // This function can be expanded to show different content
    // based on the selected persona
    
    const heroContent = document.querySelector('.hero-content');
    let customMessage = '';
    
    switch(persona) {
        case 'student':
            customMessage = 'Perfect for undergraduate programs and career exploration';
            break;
        case 'college':
            customMessage = 'Ideal for Masters, PhD, and advanced degree programs';
            break;
        case 'professional':
            customMessage = 'Designed for executive education and career advancement';
            break;
        default:
            customMessage = 'Tailored guidance for your educational journey';
    }
    
    // You could update UI elements here based on persona
    console.log('Updating content for persona:', persona, customMessage);
}

// Tool Form Functions
function initializeToolForms() {
    // Initialize all tool forms
    initializeUniversityMatcher();
    initializeCostCalculator();
}

function toggleTool(toolId) {
    const form = document.getElementById(toolId);
    const button = document.querySelector(`[onclick="toggleTool('${toolId}')"]`);
    
    if (form && button) {
        if (form.classList.contains('active')) {
            form.classList.remove('active');
            button.textContent = getOriginalButtonText(toolId);
        } else {
            form.classList.add('active');
            button.textContent = 'Hide Form';
        }
    }
}

function getOriginalButtonText(toolId) {
    switch(toolId) {
        case 'university-tool':
            return 'Try University Matcher';
        case 'cost-tool':
            return 'Calculate Costs';
        default:
            return 'Try Tool';
    }
}

function initializeUniversityMatcher() {
    const form = document.querySelector('#university-tool');
    if (!form) return;
    
    const submitButton = form.querySelector('.tool-button');
    
    if (submitButton) {
        submitButton.addEventListener('click', function(e) {
            e.preventDefault();
            handleUniversityMatcherSubmit(form, this);
        });
    }
}

function handleUniversityMatcherSubmit(form, button) {
    const formData = new FormData(form);
    const data = {};
    
    // Collect form data
    const selects = form.querySelectorAll('select');
    const inputs = form.querySelectorAll('input');
    
    selects.forEach(function(select) {
        if (select.value && select.value !== 'Select your level' && select.value !== 'Select your field' && select.value !== 'Select country') {
            data[select.previousElementSibling.textContent] = select.value;
        }
    });
    
    inputs.forEach(function(input) {
        if (input.value) {
            data[input.previousElementSibling.textContent] = input.value;
        }
    });
    
    // Validate required fields
    if (Object.keys(data).length < 3) {
        showAlert('Please fill in at least 3 fields to get accurate results.');
        return;
    }
    
    // Show loading state
    showLoadingState(button, 'Finding Perfect Matches...');
    
    // Simulate API call
    setTimeout(function() {
        showUniversityResults(data);
        resetButtonState(button, 'Find My Perfect Universities');
    }, 2500);
}

function initializeCostCalculator() {
    const form = document.querySelector('#cost-tool');
    if (!form) return;
    
    const submitButton = form.querySelector('.tool-button');
    
    if (submitButton) {
        submitButton.addEventListener('click', function(e) {
            e.preventDefault();
            handleCostCalculatorSubmit(form, this);
        });
    }
}

function handleCostCalculatorSubmit(form, button) {
    const data = {};
    
    // Collect form data
    const selects = form.querySelectorAll('select');
    const inputs = form.querySelectorAll('input');
    
    selects.forEach(function(select) {
        if (select.value && !select.value.includes('Select')) {
            data[select.previousElementSibling.textContent] = select.value;
        }
    });
    
    inputs.forEach(function(input) {
        if (input.value) {
            data[input.previousElementSibling.textContent] = input.value;
        }
    });
    
    // Validate required fields
    if (Object.keys(data).length < 3) {
        showAlert('Please fill in at least 3 fields to calculate accurate costs.');
        return;
    }
    
    // Show loading state
    showLoadingState(button, 'Calculating Expenses...');
    
    // Simulate API call
    setTimeout(function() {
        showCostResults(data);
        resetButtonState(button, 'Calculate Total Expenses');
    }, 2000);
}

// Result Display Functions
function showUniversityResults(data) {
    const results = [
        'Massachusetts Institute of Technology (MIT) - 95% match',
        'Stanford University - 92% match',
        'Carnegie Mellon University - 89% match',
        'University of California, Berkeley - 87% match',
        'Georgia Institute of Technology - 85% match'
    ];
    
    let resultText = 'Based on your profile, here are your top university matches:\n\n';
    results.forEach(function(result, index) {
        resultText += `${index + 1}. ${result}\n`;
    });
    resultText += '\nContact our counselors for detailed application guidance!';
    
    showAlert(resultText);
}

function showCostResults(data) {
    // Simple cost calculation based on inputs
    const baseCosts = {
        'United States': { tuition: 45000, living: 15000 },
        'United Kingdom': { tuition: 35000, living: 12000 },
        'Canada': { tuition: 25000, living: 10000 },
        'Australia': { tuition: 30000, living: 12000 }
    };
    
    const location = data['University Location'] || 'United States';
    const duration = parseInt(data['Course Duration (Years)']) || 2;
    
    // Estimate costs
    const tuitionPerYear = baseCosts['United States'].tuition;
    const livingPerYear = baseCosts['United States'].living;
    
    const totalTuition = tuitionPerYear * duration;
    const totalLiving = livingPerYear * duration;
    const totalCost = totalTuition + totalLiving;
    
    const resultText = `Estimated Education Costs:\n\n` +
                      `Tuition Fees: $${totalTuition.toLocaleString()}\n` +
                      `Living Expenses: $${totalLiving.toLocaleString()}\n` +
                      `Total Cost: $${totalCost.toLocaleString()}\n\n` +
                      `This is an estimate. Contact us for detailed cost breakdown!`;
    
    showAlert(resultText);
}

// Utility Functions
function showLoadingState(button, text) {
    button.textContent = text;
    button.classList.add('loading');
    button.disabled = true;
}

function resetButtonState(button, originalText) {
    button.textContent = originalText;
    button.classList.remove('loading');
    button.disabled = false;
}

function showAlert(message) {
    alert(message);
}

// Scroll Effects
function initializeScrollEffects() {
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const elementsToAnimate = document.querySelectorAll('.service-card, .tool-card, .testimonial-card, .stat-card');
    elementsToAnimate.forEach(function(el) {
        observer.observe(el);
    });
}

// Animation Functions
function initializeAnimations() {
    // Counter animation for stats
    animateCounters();
    
    // Add hover effects
    addHoverEffects();
}

function animateCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
            }
        });
    });
    
    statNumbers.forEach(function(stat) {
        observer.observe(stat);
    });
}

function animateCounter(element) {
    const target = parseFloat(element.textContent.replace(/[^\d.]/g, ''));
    const suffix = element.textContent.replace(/[\d.,]/g, '');
    let current = 0;
    const increment = target / 50;
    const duration = 2000;
    const stepTime = duration / 50;
    
    const timer = setInterval(function() {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (suffix.includes('K')) {
            element.textContent = Math.floor(current) + 'K+';
        } else if (suffix.includes('%')) {
            element.textContent = Math.floor(current) + '%';
        } else if (suffix.includes('M')) {
            element.textContent = '$' + Math.floor(current) + 'M+';
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, stepTime);
}

function addHoverEffects() {
    // Add subtle animations to interactive elements
    const cards = document.querySelectorAll('.service-card, .tool-card, .testimonial-card');
    
    cards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Form Validation Functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[1-9][\d]{0,15}$/;
    return re.test(phone.replace(/\s/g, ''));
}

// Export functions for global access
window.toggleTool = toggleTool;

// Error Handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
});

// Performance Optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = function() {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimized scroll handler
const optimizedScrollHandler = debounce(function() {
    // Handle scroll events here
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);

// Console log for debugging
console.log('LeverageEdu website initialized successfully');