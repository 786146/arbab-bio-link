/**
 * Premium Bio Link Script
 * Handles theme toggling and animations
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.classList.remove('dark-mode', 'light-mode');
        body.classList.add(savedTheme);
    }

    // Theme Toggle Logic
    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            body.classList.replace('dark-mode', 'light-mode');
            localStorage.setItem('theme', 'light-mode');
        } else {
            body.classList.replace('light-mode', 'dark-mode');
            localStorage.setItem('theme', 'dark-mode');
        }
        
        // Refresh icons if needed (though they are static here)
        // lucide.createIcons();
    });

    // Subtle interactivity for the background mesh
    document.addEventListener('mousemove', (e) => {
        const mesh = document.querySelector('.mesh');
        if (!mesh) return;

        const moveX = (e.clientX - window.innerWidth / 2) / 50;
        const moveY = (e.clientY - window.innerHeight / 2) / 50;
        mesh.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });

    // Smooth reveal for link cards on scroll (optional, they already have load animations)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.link-card').forEach(card => {
        observer.observe(card);
    });
});
