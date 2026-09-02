// Script for Muhammad Raza Khan Portfolio

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = !mobileMenu.classList.contains('hidden');
            if (isExpanded) {
                mobileMenu.classList.add('hidden');
                menuIcon.textContent = 'menu';
            } else {
                mobileMenu.classList.remove('hidden');
                menuIcon.textContent = 'close';
            }
        });

        // Close mobile menu when clicking any link
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                menuIcon.textContent = 'menu';
            });
        });
    }

    // 2. Active Navigation Link on Scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('#nav-links .nav-link');

    const highlightActiveNav = () => {
        const scrollPosition = window.scrollY + 120;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('text-primary', 'border-b-2', 'border-primary');
                    link.classList.add('text-on-surface-variant');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('text-primary', 'border-b-2', 'border-primary');
                        link.classList.remove('text-on-surface-variant');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightActiveNav);

    // 3. Navbar Elevation on Scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('shadow-sm');
        } else {
            navbar.classList.remove('shadow-sm');
        }
    });

    // 4. Contact Form Submission Handling
    const contactForm = document.getElementById('contact-form');
    const formAlert = document.getElementById('form-alert');

    if (contactForm && formAlert) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value;
            formAlert.className = 'p-4 rounded-DEFAULT text-sm font-medium bg-surface-soft text-primary border border-primary-container/30 animate-fadeIn';
            formAlert.innerHTML = `<strong>Thank you, ${name}!</strong> Your message has been received. I will get back to you shortly.`;
            formAlert.classList.remove('hidden');

            contactForm.reset();

            setTimeout(() => {
                formAlert.classList.add('hidden');
            }, 6000);
        });
    }
});