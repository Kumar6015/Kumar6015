// script.js

// Smooth Scrolling
const scrollLinks = document.querySelectorAll('a[href^="#"]');

scrollLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// Mobile Menu Toggle
const mobileMenu = document.querySelector('.mobile-menu');
const menuToggleButton = document.querySelector('.menu-toggle');

menuToggleButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

// Form Handling
const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent form submission
    const formData = new FormData(form);
    const data = Object.fromEntries(formData); // Convert form data to a plain object
    console.log('Form submitted with data:', data);

    // You can add your form submission logic here (e.g., send to server)
});