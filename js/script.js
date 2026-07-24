// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Email copy button
const copyEmailBtn = document.getElementById('copy-email');
const email = 'lucky6143@naver.com';

copyEmailBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(email).then(() => {
        const originalText = copyEmailBtn.textContent;
        copyEmailBtn.textContent = '✓ 복사됨!';
        copyEmailBtn.classList.add('bg-emerald-100', 'text-emerald-700');

        setTimeout(() => {
            copyEmailBtn.textContent = originalText;
            copyEmailBtn.classList.remove('bg-emerald-100', 'text-emerald-700');
        }, 2000);
    }).catch(() => {
        alert('복사에 실패했습니다. 다시 시도해주세요.');
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in-section');
    observer.observe(section);
});

// Observe all cards
document.querySelectorAll('.hover\\:scale-105').forEach(card => {
    if (!card.classList.contains('animate-fadeIn')) {
        card.classList.add('fade-in-section');
        observer.observe(card);
    }
});
