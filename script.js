// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const navItems = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
    // Change hamburger icon based on state
    if (navLinks.classList.contains('nav-active')) {
        hamburger.innerHTML = '<i data-lucide="x"></i>';
    } else {
        hamburger.innerHTML = '<i data-lucide="menu"></i>';
    }
    lucide.createIcons();
});

// Close mobile nav when clicking a link
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('nav-active');
        hamburger.innerHTML = '<i data-lucide="menu"></i>';
        lucide.createIcons();
    });
});

// Navbar Hide/Show on Scroll
let lastScrollTop = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Make background more opaque when scrolling down
    if (scrollTop > 50) {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.8)';
        navbar.style.boxShadow = 'none';
    }

    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scroll Down
        navbar.style.transform = 'translateY(-100%)';
    } else {
        // Scroll Up
        navbar.style.transform = 'translateY(0)';
    }
    lastScrollTop = scrollTop;
});

// Active Link Highlighting on Scroll
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(li => {
        li.classList.remove('active');
        if (li.getAttribute('href').includes(current)) {
            li.classList.add('active');
        }
    });
});

// Intersection Observer for Fade-In Animations
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

// Contact Form Submission Handling (Formspree)
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(contactForm);
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalBtnText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = 'Sending... <i data-lucide="loader" class="spin"></i>';
    lucide.createIcons();
    submitBtn.disabled = true;

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: data,
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (response.ok) {
            formStatus.innerHTML = "Message sent successfully! I'll get back to you soon.";
            formStatus.className = "form-status success";
            contactForm.reset();
        } else {
            formStatus.innerHTML = "Oops! There was a problem submitting your form.";
            formStatus.className = "form-status error";
        }
    } catch (error) {
        formStatus.innerHTML = "Oops! There was a problem submitting your form.";
        formStatus.className = "form-status error";
    }

    submitBtn.innerHTML = originalBtnText;
    submitBtn.disabled = false;
    lucide.createIcons();
});
