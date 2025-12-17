// Basic JavaScript for the website

// Form submission handling
document.addEventListener('DOMContentLoaded', function() {
    // Handle contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }
    
    // Handle note upload form submission
    const uploadForm = document.getElementById('uploadForm');
    if (uploadForm) {
        uploadForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Note uploaded successfully!');
            uploadForm.reset();
        });
    }
    
    // Real-time preview for admin note upload
    const noteTitle = document.getElementById('noteTitle');
    const description = document.getElementById('description');
    const previewTitle = document.getElementById('previewTitle');
    const previewDescription = document.getElementById('previewDescription');
    const previewDate = document.getElementById('previewDate');
    
    if (noteTitle && previewTitle) {
        noteTitle.addEventListener('input', function() {
            previewTitle.textContent = this.value || 'Note Title Preview';
        });
    }
    
    if (description && previewDescription) {
        description.addEventListener('input', function() {
            previewDescription.textContent = this.value || 'Note description will appear here...';
        });
    }
    
    // Set today's date in preview
    if (previewDate) {
        const today = new Date();
        const formattedDate = today.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
        previewDate.textContent = formattedDate;
    }
    
    // Navigation active state
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('nav ul li a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href').split('/').pop();
        
        if ((currentPage === '' && linkPage === 'index.html') || 
            (currentPage === linkPage) ||
            (currentPage === 'index.html' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
    
    // Tab functionality for syllabus section
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Show corresponding content
            const tabId = button.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Toggle syllabus section visibility
    const syllabusToggle = document.getElementById('syllabus-toggle');
    const syllabusSection = document.getElementById('syllabus-section');
    
    if (syllabusToggle && syllabusSection) {
        syllabusToggle.addEventListener('click', function() {
            // Toggle the hidden class
            syllabusSection.classList.toggle('hidden');
            
            // Change button text and icon based on state
            const playIcon = this.querySelector('.play-icon');
            const buttonText = this.querySelector('.button-text');
            
            if (syllabusSection.classList.contains('hidden')) {
                playIcon.textContent = '▶';
                buttonText.textContent = 'Look at the Syllabus';
            } else {
                playIcon.textContent = '■';
                buttonText.textContent = 'Hide the Syllabus';
            }
            
            // Scroll to syllabus section when shown
            if (!syllabusSection.classList.contains('hidden')) {
                syllabusSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Mobile menu toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    
    if (mobileMenu && navMenu) {
        mobileMenu.addEventListener('click', function() {
            navMenu.classList.toggle('show');
            
            // Animate hamburger icon
            const spans = mobileMenu.querySelectorAll('span');
            if (navMenu.classList.contains('show')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});