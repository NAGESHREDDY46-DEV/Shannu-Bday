// --- LOGIN LOGIC ---
function checkLogin() {
    const user = document.getElementById('username').value.trim().toLowerCase();
    const pass = document.getElementById('password').value.trim();
    const errorMsg = document.getElementById('error-msg');
    
    // Default Credentials
    if (user === 'shannu' && pass === '1234') {
        errorMsg.innerText = "";
        
        const loginContainer = document.getElementById('login-container');
        const mainContent = document.getElementById('main-content');
        
        // Add zoom-out fade effect
        loginContainer.style.transform = 'scale(1.1)';
        loginContainer.style.opacity = '0';
        
        // Wait for login fade out, then reveal main content
        setTimeout(() => {
            loginContainer.classList.add('hidden');
            mainContent.classList.remove('hidden');
            
            // Trigger reflow to ensure CSS transition works
            void mainContent.offsetWidth;
            
            mainContent.classList.add('visible');
            
            // Initialize scroll animations
            initScrollAnimations();
            
        }, 1000);
        
    } else {
        errorMsg.innerText = "Oops! Incorrect username or password.";
        // Add minimal shake animation on error
        const box = document.querySelector('.login-box');
        box.style.transform = 'translateX(-10px)';
        setTimeout(() => box.style.transform = 'translateX(10px)', 100);
        setTimeout(() => box.style.transform = 'translateX(-10px)', 200);
        setTimeout(() => box.style.transform = 'translateX(0)', 300);
    }
}

// Allow pressing 'Enter' to quickly login
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const loginContainer = document.getElementById('login-container');
        if (!loginContainer.classList.contains('hidden')) {
            checkLogin();
        }
    }
});

// --- SCROLL REVEAL ANIMATIONS ---
function initScrollAnimations() {
    // Select all elements that should fade in
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observerOptions = {
        root: null, // use the viewport
        rootMargin: '0px',
        threshold: 0.15 // trigger when 15% of the element is visible
    };
    
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: stop observing once it has faded in
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(el => {
        observer.observe(el);
    });
}
