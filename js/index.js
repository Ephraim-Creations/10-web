// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS
    AOS.init({
        once: true,
        offset: 100,
        duration: 800
    });

    // Header and navigation elements
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const header = document.querySelector('.header');
    const backToTopBtn = document.querySelector('.back-to-top');
    const registrationForm = document.getElementById('registration-form');
    const newsletterForm = document.getElementById('newsletterForm');
    const successModal = document.getElementById('success-modal');
    const closeModalBtn = document.querySelector('.close-modal');

    // Mobile navigation functionality
    if (mobileNavToggle && mobileNav) {
        mobileNavToggle.addEventListener('click', function() {
            const isActive = this.classList.toggle('active');
            mobileNav.classList.toggle('active');
            
            // Toggle body scroll
            if (isActive) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close mobile nav when clicking on links
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-nav-cta');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileNavToggle.classList.remove('active');
                mobileNav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // Back to top button functionality
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        // Smooth scroll to top
        backToTopBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Header scroll effect
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Registration form submission
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic form validation
            const requiredFields = this.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#ff6b6b';
                } else {
                    field.style.borderColor = '';
                }
            });
            
            if (isValid) {
                // Show success modal
                if (successModal) {
                    successModal.style.display = 'flex';
                }
                
                // Reset form
                this.reset();
                
                // Log form data (in real scenario, send to server)
                const formData = new FormData(this);
                console.log('Form submitted:', Object.fromEntries(formData));
            }
        });
    }

    // Newsletter form submission
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const successMessage = document.getElementById('successMessage');
            
            // Basic email validation
            if (emailInput && emailInput.value) {
                // Show success message
                if (successMessage) {
                    successMessage.style.display = 'block';
                }
                
                // Reset form
                this.reset();
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    if (successMessage) {
                        successMessage.style.display = 'none';
                    }
                }, 5000);
                
                // Log subscription (in real scenario, send to server)
                console.log('Newsletter subscription:', emailInput.value);
            }
        });
    }

    // Modal functionality
    if (successModal && closeModalBtn) {
        // Close modal with button
        closeModalBtn.addEventListener('click', function() {
            successModal.style.display = 'none';
        });

        // Close modal when clicking outside
        window.addEventListener('click', function(e) {
            if (e.target === successModal) {
                successModal.style.display = 'none';
            }
        });

        // Close modal with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && successModal.style.display === 'flex') {
                successModal.style.display = 'none';
            }
        });
    }

    // Smooth scrolling for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" or empty
            if (href === '#' || href === '') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                // Calculate target position considering header height
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Floating start button functionality
    const startBtn = document.querySelector('.start-btn');
    if (startBtn) {
        startBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }

    // Add loading state to buttons
    const buttons = document.querySelectorAll('.btn, .cta-button, .nav-cta');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Add loading animation for form submissions
            if (this.type === 'submit' || this.classList.contains('nav-cta')) {
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
                this.disabled = true;
                
                // Reset after 2 seconds (simulate loading)
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.disabled = false;
                }, 2000);
            }
        });
    });

    // Intersection Observer for animations on scroll
    if ('IntersectionObserver' in window) {
        const animateOnScroll = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        // Observe elements that should animate on scroll
        document.querySelectorAll('.service-card, .blog-card, .collaborator-card').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            animateOnScroll.observe(el);
        });
    }

    // Console log for debugging
    console.log('Website JavaScript loaded successfully!');
});

// Additional window load events
window.addEventListener('load', function() {
    // Ensure all images are loaded before finalizing animations
    const images = document.querySelectorAll('img');
    let loadedImages = 0;
    const totalImages = images.length;

    if (totalImages === 0) {
        document.body.classList.add('images-loaded');
    }

    images.forEach(img => {
        if (img.complete) {
            loadedImages++;
        } else {
            img.addEventListener('load', function() {
                loadedImages++;
                if (loadedImages === totalImages) {
                    document.body.classList.add('images-loaded');
                }
            });
        }
        
        img.addEventListener('error', function() {
            loadedImages++; // Count errors as loaded to prevent infinite waiting
            if (loadedImages === totalImages) {
                document.body.classList.add('images-loaded');
            }
        });
    });
});

// Resize event handler
window.addEventListener('resize', function() {
    // Close mobile nav on resize to desktop
    if (window.innerWidth > 768) {
        const mobileNav = document.querySelector('.mobile-nav');
        const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
        
        if (mobileNav && mobileNav.classList.contains('active')) {
            mobileNav.classList.remove('active');
            mobileNavToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});