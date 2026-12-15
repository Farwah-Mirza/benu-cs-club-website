
// Mobile navigation
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');

function closeMenu() {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
});

// Close the menu when pressing Escape or clicking outside
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
        menu.focus();
    }
});

document.addEventListener('click', event => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) {
        closeMenu();
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 1100) {
        closeMenu();
    }
});


// Update the copyright year automatically
document.querySelector('#current-year').textContent = new Date().getFullYear();


// Homepage slideshow
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');

if (slides.length > 0) {
    const pause = document.querySelector('.pause');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let current = 0;
    let timer;
    let playing = !motion.matches;

    // Switch the active slide and navigation dot
    function showSlide(index) {
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');
        dots[current].removeAttribute('aria-current');

        current = index;

        slides[current].classList.add('active');
        dots[current].classList.add('active');
        dots[current].setAttribute('aria-current', 'true');
    }

    // Restart the slideshow timer
    function updateTimer() {
        clearInterval(timer);

        if (playing) {
            timer = setInterval(() => {
                showSlide((current + 1) % slides.length);
            }, 5000);
        }

        pause.textContent = playing ? 'Ⅱ' : '▶';
        pause.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            updateTimer();
        });
    });

    pause.addEventListener('click', () => {
        playing = !playing;
        updateTimer();
    });

    // for users with reduced motion preference
    motion.addEventListener('change', () => {
        if (motion.matches) {
            playing = false;
            updateTimer();
        }
    });

    showSlide(0);
    updateTimer();
}