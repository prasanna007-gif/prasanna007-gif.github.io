let currentSlide = 0;
const totalSlides = 3;
const sliderContainer = document.querySelector('.slider-container');
const dots = document.querySelectorAll('.dot');
const navLinks = document.querySelectorAll('.nav-links li');

function updateSlide() {
    // Move slider
    sliderContainer.style.transform = `translateX(-${currentSlide * 100}vw)`;

    // Update dots
    dots.forEach((dot, index) => {
        if (index === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });

    // Update nav links
    navLinks.forEach((link, index) => {
        if (index === currentSlide) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

function goToSlide(slideIndex) {
    if (slideIndex >= 0 && slideIndex < totalSlides) {
        currentSlide = slideIndex;
        updateSlide();
    }
}

function moveSlide(direction) {
    let newSlide = currentSlide + direction;
    if (newSlide >= 0 && newSlide < totalSlides) {
        currentSlide = newSlide;
        updateSlide();
    }
}

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
        moveSlide(1);
    } else if (e.key === 'ArrowLeft') {
        moveSlide(-1);
    }
});

// Mouse Wheel Support
let lastScrollTime = 0;
const scrollCooldown = 800; // ms

document.addEventListener('wheel', (e) => {
    const now = Date.now();
    if (now - lastScrollTime < scrollCooldown) return;

    if (e.deltaY > 0) {
        moveSlide(1);
        lastScrollTime = now;
    } else if (e.deltaY < 0) {
        moveSlide(-1);
        lastScrollTime = now;
    }
});

// Touch/Swipe Support
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        moveSlide(1); // Swipe Left
    }
    if (touchEndX > touchStartX + 50) {
        moveSlide(-1); // Swipe Right
    }
}

// Click listener for nav items
navLinks.forEach((link, index) => {
    link.addEventListener('click', () => {
        goToSlide(index);
    });
});

// Initial update
updateSlide();

// Typing Effect
const subtitleElement = document.querySelector('.subtitle');
const subtitleText = "DEPARTMENT OF TEXTILE TECHNOLOGY";
subtitleElement.textContent = '';
let charIndex = 0;

function typeWriter() {
    if (charIndex < subtitleText.length) {
        subtitleElement.textContent += subtitleText.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 50);
    }
}

// Start typing effect when the page loads (or when home slide is active)
setTimeout(typeWriter, 1000);

// Form Handler
const form = document.querySelector('.contact-form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    const originalText = btn.innerText;

    btn.innerText = 'TRANSMITTING...';
    btn.style.opacity = '0.7';

    setTimeout(() => {
        btn.innerText = 'TRANSMISSION COMPLETE';
        btn.style.color = '#0f0';
        btn.style.borderColor = '#0f0';
        form.reset();

        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.color = '';
            btn.style.borderColor = '';
            btn.style.opacity = '1';
        }, 3000);
    }, 1500);
});
