document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('section');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.classList.add('hidden');
        observer.observe(section);
    });

    // Apply entrance animations for hero section elements immediately
    const profileImage = document.querySelector('.profile-image');
    const heroTextElements = document.querySelectorAll('.hero-text h1, .hero-text .tagline, .hero-text .intro');

    if (profileImage) {
        profileImage.style.animationPlayState = 'running';
    }

    heroTextElements.forEach(element => {
        element.style.animationPlayState = 'running';
    });
});