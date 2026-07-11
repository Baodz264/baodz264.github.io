document.addEventListener('DOMContentLoaded', () => {
    // Typewriter effect for Hero section
    const textElement = document.getElementById('typewriter');
    const text = "Full Stack Developer & UI/UX Enthusiast";
    let index = 0;

    function typeWriter() {
        if (index < text.length) {
            textElement.innerHTML += text.charAt(index);
            index++;
            setTimeout(typeWriter, 60);
        }
    }

    // Start typing after a short delay
    setTimeout(typeWriter, 500);

    // Scroll reveal animation
    const reveals = document.querySelectorAll('.reveal');

    function reveal() {
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 100;

            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            }
        }
    }

    // Run on load to reveal elements currently in view
    reveal();

    // Run on scroll
    window.addEventListener('scroll', reveal);
});
