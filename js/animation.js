// Scroll animation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, observerOptions);

    // Observe all elements with animate-on-scroll class
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // Trigger animation for elements already in viewport on page load
    function triggerInitialAnimations() {
        animatedElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            if (rect.top <= window.innerHeight && rect.bottom >= 0) {
                // Element is in viewport
                element.classList.add('visible');
                observer.unobserve(element); // Stop observing
            }
        });
    }

    // Run initial check
    triggerInitialAnimations();

    // Re-check on resize
    window.addEventListener('resize', triggerInitialAnimations);
    
    // Header transparency effect on scroll
    const header = document.querySelector('header');
    
    function handleScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleScroll);
    
    // Trigger initial state
    handleScroll();
    
    // Add ripple effect to all buttons
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple element
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            // Position ripple at click location
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            
            // Remove ripple after animation completes
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // Add animated content effect
            animateContentOnButtonClick(this);
        });
    });
    
    // Function to animate content when button is clicked
    function animateContentOnButtonClick(button) {
        // Find target content based on button attributes or context
        const targetId = button.getAttribute('data-target');
        if (targetId) {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Add animation class
                targetElement.classList.add('animated-content');
                
                // Trigger reflow to ensure animation works
                targetElement.offsetHeight;
                
                // Add active class to trigger animation
                targetElement.classList.add('active');
            }
        }
        
        // For general button clicks, we can animate nearby content
        const parentSection = button.closest('section');
        if (parentSection) {
            const contentElements = parentSection.querySelectorAll('.animate-on-scroll:not(.visible)');
            contentElements.forEach((element, index) => {
                setTimeout(() => {
                    element.classList.add('visible');
                }, 200 * index);
            });
        }
    }
});

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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