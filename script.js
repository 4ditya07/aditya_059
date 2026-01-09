// Carousel functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-item');
const totalSlides = slides.length;
let visitCount = 0;
let timeOnPage = 0;

// Initialize carousel indicators
function initIndicators() {
    const indicatorsContainer = document.getElementById('indicators');
    for (let i = 0; i < totalSlides; i++) {
        const indicator = document.createElement('div');
        indicator.className = 'indicator';
        if (i === 0) indicator.classList.add('active');
        indicator.onclick = () => goToSlide(i);
        indicatorsContainer.appendChild(indicator);
    }
}

// Update carousel position and indicators
function updateCarousel() {
    const carouselInner = document.getElementById('carouselInner');
    carouselInner.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((ind, idx) => {
        ind.classList.toggle('active', idx === currentSlide);
    });
}

// Navigate to next slide
function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarousel();
}

// Navigate to previous slide
function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateCarousel();
}

// Navigate to specific slide
function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
}

// Auto-advance carousel every 4 seconds
setInterval(nextSlide, 4000);

// Update dynamic information (time, greeting, day)
function updateDynamicInfo() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    
    // Determine greeting based on time of day
    let greeting;
    if (hours < 12) {
        greeting = '🌅 Good Morning';
    } else if (hours < 17) {
        greeting = '☀️ Good Afternoon';
    } else if (hours < 21) {
        greeting = '🌆 Good Evening';
    } else {
        greeting = '🌙 Good Night';
    }

    // Get current day name
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayName = days[now.getDay()];
    
    // Update dynamic info display
    document.getElementById('dynamicInfo').textContent = 
        `${greeting} | ${dayName} | ${hours}:${minutes}:${seconds}`;

    // Calculate and update day of year
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now - start;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    document.getElementById('dayOfYear').textContent = dayOfYear;
}

// Update time spent on page
function updateTimeOnPage() {
    timeOnPage++;
    document.getElementById('timeOnPage').textContent = timeOnPage + 's';
}

// Initialize visit counter (simulated for demo purposes)
function initVisitCounter() {
    // Generate a random visit count between 1 and 100
    visitCount = Math.floor(Math.random() * 100) + 1;
    visitCount++;
    document.getElementById('visitCount').textContent = visitCount;
}

// Initialize all functionality when page loads
function init() {
    initIndicators();
    initVisitCounter();
    updateDynamicInfo();
    
    // Update dynamic info every second
    setInterval(updateDynamicInfo, 1000);
    
    // Update time on page every second
    setInterval(updateTimeOnPage, 1000);
}

// Run initialization when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}