// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Animation for hero section elements
document.addEventListener('DOMContentLoaded', function() {
    // Animate hero title
    gsap.from('.hero-title', {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.2
    });

    // Animate hero subtitle
    gsap.from('.hero-subtitle', {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.4
    });

    // Animate hero buttons
    gsap.from('.hero-buttons', {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.6
    });

    // Animate product showcase
    gsap.from('.product-image', {
        scrollTrigger: {
            trigger: '.product-showcase',
            start: 'top 80%',
        },
        opacity: 0,
        x: -50,
        duration: 1
    });

    gsap.from('.product-info', {
        scrollTrigger: {
            trigger: '.product-showcase',
            start: 'top 80%',
        },
        opacity: 0,
        x: 50,
        duration: 1
    });

    // Animate feature cards
    gsap.utils.toArray('.feature-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: index * 0.2
        });
    });

    // Parallax effect for hero background
    gsap.to('.hero-section', {
        scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        backgroundPositionY: '40%',
        ease: 'none'
    });

    // Navigation fade effect on scroll
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const nav = document.querySelector('.navbar');
        
        if(scrolled > 50) {
            gsap.to(nav, {
                backgroundColor: 'rgba(0, 0, 0, 0.9)',
                duration: 0.3
            });
        } else {
            gsap.to(nav, {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                duration: 0.3
            });
        }
    });
});