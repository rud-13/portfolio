// Add basic animation/interactivity code here
// This example includes a simple scroll animation function

// 1. Highlight active link on scroll
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });
};

// 2. Typing animation for the role (Requires a library like typed.js for full effect, but here is a placeholder)
const roleElement = document.querySelector('.home-content .typing');
// You can dynamically update this text or use a library for a typewriter effect
if (roleElement) {
    roleElement.textContent = 'Software Engineer'; 
}

// 3. Simple form validation (Basic)
document.querySelector('.contact form').addEventListener('submit', function(event) {
    // In a real advanced app, this form submission would be handled by Netlify Forms, 
    // a serverless function, or a service like Formspree.
    console.log("Form submitted. Check your network tab for the actual submission endpoint.");
    // event.preventDefault(); // Uncomment this to prevent the page refresh on submission
});