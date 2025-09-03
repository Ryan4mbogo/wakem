// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
const currentTheme = localStorage.getItem('theme') || 
                    (prefersDarkScheme.matches ? 'dark' : 'light');

// Apply saved theme
document.documentElement.setAttribute('data-theme', currentTheme);

themeToggle.addEventListener('click', () => {
    const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// Contact Form Handling (Using Formspree)
document.getElementById('wakemContactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const responseDiv = document.getElementById('formResponse');
    
    responseDiv.style.display = 'none';
    
    fetch('https://formspree.io/f/xjkoagwa', {
        method: 'POST',
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {
            responseDiv.className = 'success-message';
            responseDiv.textContent = 'Message sent successfully! We\'ll get back to you soon.';
            form.reset();
        } else {
            throw new Error('Form submission failed');
        }
    })
    .catch(error => {
        responseDiv.className = 'error-message';
        responseDiv.textContent = 'Oops! Something went wrong. Please try again later.';
    })
    .finally(() => {
        responseDiv.style.display = 'block';
        setTimeout(() => {
            responseDiv.style.display = 'none';
        }, 5000);
    });
});