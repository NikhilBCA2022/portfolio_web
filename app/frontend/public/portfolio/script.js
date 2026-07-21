// ========================================
// NAVBAR: scroll state + mobile toggle
// ========================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    navbar.style.borderBottomColor = window.scrollY > 60
        ? 'rgba(57,255,20,.3)'
        : 'rgba(57,255,20,.15)';
});

navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
    });
});

// ========================================
// SMOOTH SCROLL for in-page anchors
// (native CSS scroll-behavior already handles most of this;
//  this just closes the mobile menu cleanly before scrolling)
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const offset = 70; // navbar height
            const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ========================================
// SCROLL REVEAL via IntersectionObserver
// ========================================
const revealTargets = document.querySelectorAll(
    '.section-header, .about-text, .about-skills, .skill-card, .project-card, .timeline-item, .cert-card, .contact-info, .contact-form'
);

revealTargets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
});

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealTargets.forEach(el => observer.observe(el));
} else {
    // Fallback: just show everything if IntersectionObserver isn't supported
    revealTargets.forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
    });
}

// Respect reduced motion preference
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealTargets.forEach(el => {
        el.style.transition = 'none';
        el.style.opacity = '1';
        el.style.transform = 'none';
    });
}

// ========================================
// CONTACT FORM validation
// ========================================
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFormStatus(message, type) {
    formStatus.textContent = message;
    formStatus.className = `form-status ${type}`;
    formStatus.style.display = 'block';
    setTimeout(() => { formStatus.style.display = 'none'; }, 5000);
}

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        const data = new FormData(contactForm);
        const name = data.get('name');
        const email = data.get('email');
        const subject = data.get('subject');
        const message = data.get('message');

        if (!name || !email || !subject || !message) {
            e.preventDefault();
            showFormStatus('Please fill in all fields.', 'error');
            return;
        }
        if (!isValidEmail(email)) {
            e.preventDefault();
            showFormStatus('Please enter a valid email address.', 'error');
            return;
        }
        // If the Formspree endpoint is a real one, the form will submit normally.
        // If it's still the placeholder, prevent submission and let the user know.
        if (contactForm.action.includes('YOUR_FORM_ID')) {
            e.preventDefault();
            showFormStatus('Form isn\'t connected yet — add your Formspree endpoint in index.html.', 'error');
        }
    });
}

console.log('%cPortfolio loaded — no external dependencies.', 'color:#39FF14;font-size:12px;');