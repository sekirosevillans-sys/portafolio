document.addEventListener('DOMContentLoaded', () => {
    
    // --- Custom Cursor Logic ---
    const cursor = document.getElementById('cursorGlow');
    const hoverTargets = document.querySelectorAll('.hover-target, a');

    // Track mouse movement
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Expand cursor on hoverable elements
    hoverTargets.forEach(target => {
        target.addEventListener('mouseenter', () => {
            cursor.classList.add('active');
        });
        target.addEventListener('mouseleave', () => {
            cursor.classList.remove('active');
        });
    });

    // --- Scroll Reveal Logic ---
    const revealElements = document.querySelectorAll('.reveal-text');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const revealPoint = 50; // Trigger point before it hits the bottom

            if (elementTop < windowHeight - revealPoint) {
                el.classList.add('visible');
            }
        });
    };

    // Trigger initial check on load
    setTimeout(revealOnScroll, 100);

    // Trigger on scroll
    window.addEventListener('scroll', revealOnScroll);

    // --- Marquee Duplicate (for seamless loop) ---
    const marquee = document.querySelector('.marquee');
    if(marquee) {
        const clone = marquee.cloneNode(true);
        document.querySelector('.marquee-container').appendChild(clone);
    }
});
