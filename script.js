/* ===================================
   BACKGROUND MUSIC SYSTEM
   =================================== */
const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
let isMusicPlaying = false;

if (bgMusic && musicBtn) {
    musicBtn.addEventListener('click', function() {
        if (isMusicPlaying) {
            bgMusic.pause();
            musicBtn.textContent = '🎵 Tap to Start';
            musicBtn.classList.remove('playing');
            isMusicPlaying = false;
        } else {
            bgMusic.play().catch(function(error) {
                console.warn('Audio playback failed:', error);
                musicBtn.textContent = '🎵 Audio Not Available';
            });
            musicBtn.textContent = '🎵 Now Playing';
            musicBtn.classList.add('playing');
            isMusicPlaying = true;
        }
    });

    // Update button state when music ends
    bgMusic.addEventListener('ended', function() {
        musicBtn.textContent = '🎵 Tap to Start';
        musicBtn.classList.remove('playing');
        isMusicPlaying = false;
    });

    // Handle audio loading
    bgMusic.addEventListener('error', function() {
        console.warn('Audio file not found or cannot be loaded');
        musicBtn.textContent = '🎵 File Not Found';
        musicBtn.disabled = true;
    });
}

/* ===================================
   VIDEO PLAYER - MUSIC CONTROL
   =================================== */
const videoPlayer = document.getElementById('videoPlayer');

if (videoPlayer) {
    videoPlayer.addEventListener('play', function() {
        if (isMusicPlaying && bgMusic) {
            bgMusic.pause();
        }
    });

    videoPlayer.addEventListener('pause', function() {
        if (isMusicPlaying && bgMusic) {
            bgMusic.play().catch(function(error) {
                console.warn('Could not resume audio:', error);
            });
        }
    });

    // Handle video errors
    videoPlayer.addEventListener('error', function() {
        console.warn('Video file not found or cannot be played');
    });

    if (window.location.pathname.endsWith('video.html')) {
        videoPlayer.play().then(function() {
            console.log('✅ Special video started automatically.');
        }).catch(function(error) {
            console.info('Autoplay video blocked, user interaction required.', error);
        });
    }
}

/* ===================================
   SLIDESHOW FUNCTIONALITY
   =================================== */
let slideIndex = 1;
let slideshowInterval;

function showSlide(n) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    if (!slides.length) {
        console.warn('No slides found');
        return;
    }

    if (n > slides.length) { slideIndex = 1; }
    if (n < 1) { slideIndex = slides.length; }

    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    slides[slideIndex - 1].classList.add('active');
    if (dots[slideIndex - 1]) {
        dots[slideIndex - 1].classList.add('active');
    }
}

function nextSlide() {
    slideIndex++;
    showSlide(slideIndex);
}

function currentSlide(n) {
    slideIndex = n;
    clearInterval(slideshowInterval);
    showSlide(slideIndex);
    startSlideshow();
}

function startSlideshow() {
    showSlide(slideIndex);
    slideshowInterval = setInterval(function() {
        slideIndex++;
        showSlide(slideIndex);
    }, 2000);
}

// Start slideshow when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startSlideshow);
} else {
    startSlideshow();
}

/* ===================================
   GALLERY MODAL SYSTEM
   =================================== */
const modal = document.getElementById('modal');
const modalImage = document.getElementById('modalImage');

function openModal(imageSrc) {
    if (!modal) return;
    modal.classList.add('open');
    if (modalImage) modalImage.src = imageSrc;
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = 'auto';
}

// Close modal on Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' || event.keyCode === 27) {
        closeModal();
    }
});

// Close modal on outside click
if (modal) {
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
}

/* ===================================
   CONFETTI ANIMATION
   =================================== */
function createConfetti() {
    const confettiContainer = document.getElementById('confettiContainer');
    if (!confettiContainer) return;

    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ffa500', '#ff69b4'];
    const confettiCount = 60;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confettiContainer.appendChild(confetti);

        // Remove confetti after animation
        setTimeout(function() {
            confetti.remove();
        }, 5500);
    }
}

// Trigger confetti on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createConfetti);
} else {
    createConfetti();
}

/* ===================================
   WISH BUTTON FUNCTIONALITY
   =================================== */
function sendWish() {
    const message = '🎉 Happy Birthday Zayaan! 🎂🎉\n\nWishing you a day filled with joy, laughter, and lots of fun! 🎈\n\nHope you have the best day ever! 🌟';
    if (alert) {
        alert(message);
    }
    createConfetti();
}

/* ===================================
   PERFORMANCE OPTIMIZATION
   =================================== */

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimized parallax on scroll
const handleScroll = debounce(function() {
    const shapes = document.querySelectorAll('.shape');
    if (shapes.length === 0) return;

    const scrolled = window.pageYOffset;
    shapes.forEach((shape, index) => {
        const yPos = scrolled * (0.2 + index * 0.05);
        shape.style.transform = `translateY(${yPos}px)`;
    });
}, 10);

window.addEventListener('scroll', handleScroll, { passive: true });

// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px'
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

/* ===================================
   ACCESSIBILITY ENHANCEMENTS
   =================================== */

// Keyboard navigation for buttons
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' || event.keyCode === 27) {
        closeModal();
    }
});

// Improve touch targets for mobile users
window.addEventListener('load', function() {
    const touchElements = document.querySelectorAll('button, .gallery-item, .dot');
    touchElements.forEach(element => {
        const rect = element.getBoundingClientRect();
        if (rect.height < 44 || rect.width < 44) {
            element.style.minHeight = '44px';
            element.style.minWidth = '44px';
            element.style.display = 'flex';
            element.style.alignItems = 'center';
            element.style.justifyContent = 'center';
        }
    });
});

// Add role and aria labels for accessibility
const buttons = document.querySelectorAll('button');
buttons.forEach((button, index) => {
    if (!button.getAttribute('role')) {
        button.setAttribute('role', 'button');
    }
    if (!button.getAttribute('aria-label')) {
        button.setAttribute('aria-label', button.textContent || 'Action Button ' + index);
    }
});

/* ===================================
   DEBUG & LOGGING
   =================================== */
console.log('✅ Birthday Website Loaded Successfully!');
console.log('📂 Make sure these files are in the same folder:');
console.log('   - song1.mp3 (background music)');
console.log('   - video.mp4 (birthday video)');
console.log('   - img1.jpg to img10.jpg (photos)');
console.log('%c🎉 Happy Birthday Mohammed Zayaan! 🎉', 'font-size: 20px; color: #f5576c; font-weight: bold;');
