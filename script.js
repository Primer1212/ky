const burgerMenu = document.getElementById('burgerMenu');
const nav = document.getElementById('nav');
function toggleMenu() {
    burgerMenu.classList.toggle('active');
    nav.classList.toggle('active');
    document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
}
function closeMenu() {
    burgerMenu.classList.remove('active');
    nav.classList.remove('active');
    document.body.style.overflow = '';
}
burgerMenu.addEventListener('click', toggleMenu);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('active')) {
        closeMenu();
    }
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            closeMenu();
        }
    });
});
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};
const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});
const observerOptions2 = {
    threshold: 0.05,
    rootMargin: '0px 0px -100px 0px'
};
const animateOnScroll = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions2);
const elementsToAnimate = [
    '.about-banner',
    '.about .section-title',
    '.about-text p',
    '.about-list li',
    '.about-note',
    '.about-image',
    '.education .section-title',
    '.education-card',
    '.section-title-requests',
    '.requests-center',
    '.request-item',
    '.services .section-title',
    '.service-card',
    '.section-title-faq',
    '.faq-item',
    '.contact-title',
    '.contact-image',
    '.contact-info',
    '.contact-btn',
    '.telegram-subscribe',
    '.telegram-text',
    '.btn-subscribe'
];
elementsToAnimate.forEach(selector => {
    document.querySelectorAll(selector).forEach(element => {
        animateOnScroll.observe(element);
    });
});
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const faqItem = button.parentElement;
        const isActive = faqItem.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});
let lastScroll = 0;
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 100) {
        header.style.backgroundColor = 'rgba(245, 240, 235, 0.98)';
        header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.backgroundColor = 'rgba(245, 240, 235, 0.95)';
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
    lastScroll = currentScroll;
});
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.transition = 'transform 0.3s ease';
    });
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});
document.querySelectorAll('.education-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.transition = 'transform 0.3s ease';
    });
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}
function initRequestsCarousel() {
    const carousel = document.getElementById('requestsCarousel');
    const dotsContainer = document.getElementById('carouselDots');
    if (!carousel || !dotsContainer) return;
    const items = carousel.querySelectorAll('.request-item');
    const totalItems = items.length;
    function getVisibleCards() {
        if (window.innerWidth <= 480) return 1;
        if (window.innerWidth <= 968) return 2;
        return 3;
    }
    let visibleCards = getVisibleCards();
    let currentPage = 0;
    const totalPages = Math.ceil(totalItems / visibleCards);
    function createDots() {
        dotsContainer.innerHTML = '';
        for (let i = 0; i < totalPages; i++) {
            const dot = document.createElement('div');
            dot.className = 'carousel-dot';
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToPage(i));
            dotsContainer.appendChild(dot);
        }
    }
    function goToPage(page) {
        currentPage = page;
        const offset = -(page * visibleCards * (100 / visibleCards));
        carousel.style.transform = `translateX(${offset}%)`;
        document.querySelectorAll('.carousel-dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === page);
        });
    }
    let autoplayInterval;
    function startAutoplay() {
        autoplayInterval = setInterval(() => {
            currentPage = (currentPage + 1) % totalPages;
            goToPage(currentPage);
        }, 4000);
    }
    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }
    let touchStartX = 0;
    let touchEndX = 0;
    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoplay();
    });
    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        startAutoplay();
    });
    function handleSwipe() {
        if (touchStartX - touchEndX > 50 && currentPage < totalPages - 1) {
            goToPage(currentPage + 1);
        }
        if (touchEndX - touchStartX > 50 && currentPage > 0) {
            goToPage(currentPage - 1);
        }
    }
    window.addEventListener('resize', () => {
        const newVisibleCards = getVisibleCards();
        if (newVisibleCards !== visibleCards) {
            visibleCards = newVisibleCards;
            currentPage = 0;
            createDots();
            goToPage(0);
        }
    });
    createDots();
    startAutoplay();
    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('mouseleave', startAutoplay);
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRequestsCarousel);
} else {
    initRequestsCarousel();
}
const scrollToTopBtn = document.getElementById('scrollToTop');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
});
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
const heroElements = document.querySelectorAll('.hero-top-text, .hero-image, .hero-text, .hero-title, .hero-subtitle, .hero-buttons');
heroElements.forEach(el => el.classList.add('animate'));
function initDiplomaSlider() {
    const slides = document.querySelectorAll('.diploma-slide');
    const dots = document.querySelectorAll('.diploma-dot');
    const prevBtn = document.querySelector('.diploma-prev');
    const nextBtn = document.querySelector('.diploma-next');
    let currentSlide = 0;
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            showSlide(currentSlide - 1);
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            showSlide(currentSlide + 1);
        });
    }
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });
    let touchStartX = 0;
    let touchEndX = 0;
    const sliderContainer = document.querySelector('.diploma-slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        sliderContainer.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });
        function handleSwipe() {
            if (touchStartX - touchEndX > 50) {
                showSlide(currentSlide + 1);
            }
            if (touchEndX - touchStartX > 50) {
                showSlide(currentSlide - 1);
            }
        }
    }
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDiplomaSlider);
} else {
    initDiplomaSlider();
}