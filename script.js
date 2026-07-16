// DOM Elements
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.section');
const sliders = document.querySelectorAll('input[type="range"]');
const checkboxes = document.querySelectorAll('input[type="checkbox"]');

// Navigation functionality
navItems.forEach(item => {
    item.addEventListener('click', () => {
        // Remove active class from all nav items
        navItems.forEach(nav => nav.classList.remove('active'));
        // Add active class to clicked item
        item.classList.add('active');

        // Hide all sections
        sections.forEach(section => section.classList.remove('active'));
        // Show selected section
        const sectionId = item.getAttribute('data-section');
        document.getElementById(sectionId).classList.add('active');
    });
});

// Slider functionality
sliders.forEach(slider => {
    slider.addEventListener('input', (e) => {
        const value = e.target.value;
        const max = e.target.max;
        const percentage = (value / max) * 100;
        
        e.target.style.setProperty('--value', percentage + '%');
        
        // Update the display value
        const sliderHeader = e.target.closest('.slider-item').querySelector('.slider-value');
        if (sliderHeader) {
            const label = e.target.closest('.slider-item').querySelector('label').textContent;
            
            if (label.includes('FOV')) {
                sliderHeader.textContent = value + '°';
            } else if (label.includes('Max distance')) {
                sliderHeader.textContent = value + 'm';
            } else if (label.includes('Hit chance')) {
                sliderHeader.textContent = value + '%';
            } else if (label.includes('thickness')) {
                sliderHeader.textContent = value;
            } else {
                sliderHeader.textContent = value;
            }
        }
    });
    
    // Initialize slider display
    const event = new Event('input');
    slider.dispatchEvent(event);
});

// Checkbox functionality
checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', (e) => {
        const checkboxItem = e.target.closest('.checkbox-item');
        const toggleIndicator = checkboxItem.querySelector('.toggle-indicator');
        
        if (toggleIndicator) {
            toggleIndicator.textContent = e.target.checked ? 'ON' : 'OFF';
            toggleIndicator.style.color = e.target.checked ? '#00ff00' : '#ff6b35';
        }
    });
});

// Initialize all toggles on page load
document.addEventListener('DOMContentLoaded', () => {
    checkboxes.forEach(checkbox => {
        const checkboxItem = checkbox.closest('.checkbox-item');
        const toggleIndicator = checkboxItem.querySelector('.toggle-indicator');
        
        if (toggleIndicator) {
            toggleIndicator.textContent = checkbox.checked ? 'ON' : 'OFF';
            toggleIndicator.style.color = checkbox.checked ? '#00ff00' : '#ff6b35';
        }
    });
});

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Alt + number to switch tabs
    if (e.altKey) {
        const sections = ['aimbot', 'visuals', 'misc', 'settings'];
        const num = parseInt(e.key) - 1;
        
        if (num >= 0 && num < sections.length) {
            const navItem = document.querySelector(`[data-section="${sections[num]}"]`);
            if (navItem) {
                navItem.click();
            }
        }
    }
});