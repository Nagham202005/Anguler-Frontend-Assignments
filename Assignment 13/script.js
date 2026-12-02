// ========== Scroll Small Cards ==========
document.addEventListener('DOMContentLoaded', () => {
    const smallCardsWrapper = document.querySelector('.small-cards-wrapper');
    const leftArrow = document.querySelector('.left-arrow');
    const rightArrow = document.querySelector('.right-arrow');
    const scrollAmount = smallCardsWrapper.offsetWidth / 2; // يساوي عرض كاردين مع بعض

    leftArrow.addEventListener('click', () => {
        smallCardsWrapper.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    rightArrow.addEventListener('click', () => {
        smallCardsWrapper.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
});


// ========== Countdown Timer ==========
const countdownDate = new Date("Dec 31, 2025 23:59:59").getTime();
const timer = setInterval(function () {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

    if (distance < 0) {
        clearInterval(timer);
        document.querySelector(".timer").innerHTML = "Offer Ended!";
    }
}, 1000);


// ========== Left Card Background ==========
document.addEventListener('DOMContentLoaded', () => {
    const leftCard = document.getElementById('left-card');
    const fadeLayer = document.getElementById('background-fade-layer');
    const dots = document.querySelectorAll('.dot');
    const cardText = document.querySelector('.left-card-text');

    const setCardBackground = (imagePath) => {
        fadeLayer.style.backgroundImage = `url('${imagePath}')`;
        fadeLayer.classList.add('active');

        cardText.classList.remove('animate');
        void cardText.offsetWidth; 
        cardText.classList.add('animate');

        setTimeout(() => {
            leftCard.style.backgroundImage = `url('${imagePath}')`;
            fadeLayer.classList.remove('active');
        }, 700);
    };

    // ========== Function to set default based on screen ==========
    const setDefaultBackground = () => {
        let initialIndex = window.innerWidth <= 480 ? 3 : 0;
        let initialBg = dots[initialIndex].dataset.bg;

        dots.forEach(d => d.classList.remove('active'));
        dots[initialIndex].classList.add('active');

        leftCard.style.backgroundImage = `url('${initialBg}')`;
        cardText.classList.add('active');
    };

    // أول مرة
    setDefaultBackground();

    // لو غيرت حجم الشاشة يرجع للديفولت
    window.addEventListener('resize', setDefaultBackground);

    // Handle click on dots
    dots.forEach(dot => {
        dot.addEventListener('click', function(e) {
            e.preventDefault();
            if (this.classList.contains('active')) return;

            dots.forEach(d => d.classList.remove('active'));
            this.classList.add('active');

            const newBg = this.dataset.bg;
            setCardBackground(newBg);
        });
    });
});


// ========== Sidebar + Overlay ==========
const menuBtn = document.querySelector('.dropdown-menu-icon');
const sidebar = document.querySelector('.sidebar');
const closeBtn = document.getElementById('close-btn');
const overlay = document.querySelector('.overlay');

menuBtn.addEventListener('click', () => {
    sidebar.classList.add('active');
    overlay.classList.add('active');
    menuBtn.style.display = 'none';
});

closeBtn.addEventListener('click', () => {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
    menuBtn.style.display = 'block';
});

overlay.addEventListener('click', () => {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
    menuBtn.style.display = 'block';
});


// ========== Collapsible ==========
document.addEventListener('DOMContentLoaded', function() {
    const collapsibleHeader = document.querySelector('.collapsible-header');
    const collapsibleContent = document.querySelector('.collapsible-content');

    collapsibleHeader.addEventListener('click', function() {
        collapsibleContent.classList.toggle('active');
        collapsibleHeader.classList.toggle('active');
    });
});


// ========== Featured Products Menu ==========
document.querySelector('.menu-toggle span').addEventListener('click', function () {
    document.querySelector('.featured-products-categories').classList.toggle('active');
});

document.querySelectorAll('.featured-products-categories a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const selectedText = this.textContent.replace("•", "").trim();
        document.getElementById('selected').textContent = selectedText.toUpperCase();
        document.querySelector('.featured-products-categories').classList.remove('active');
    });
});


// ========== Popular Products Menu ==========
document.querySelector('.popular-products-header .menu-toggle span')
.addEventListener('click', function () {
    document.querySelector('.popular-products-categories').classList.toggle('active');
});

document.querySelectorAll('.popular-products-categories a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const selectedText = this.textContent.replace("•", "").trim();
        document.getElementById('selected-popular').textContent = selectedText.toUpperCase();
        document.querySelector('.popular-products-categories').classList.remove('active');
    });
});

// script.js
document.addEventListener('DOMContentLoaded', () => {
    const brandsContainer = document.querySelector('.imgs-brands');
    const brandDivs = document.querySelectorAll('.img-div-brand');
    const originalBrandCount = brandDivs.length;
    let currentBrandIndex = 0;
    let animationInterval;

    // Function to duplicate brands for seamless looping
    const duplicateBrands = () => {
        // Remove any previously duplicated brands before re-duplicating
        while (brandsContainer.children.length > originalBrandCount) {
            brandsContainer.removeChild(brandsContainer.lastChild);
        }
        brandDivs.forEach(brand => {
            const clone = brand.cloneNode(true);
            brandsContainer.appendChild(clone);
        });
    };

    // Check if it's a large screen (not in media query range for small/medium)
    const isLargeScreen = () => {
        // This checks if the current screen width is GREATER THAN 1024px
        return true;
    };

    const startAnimation = () => {
        // Clear any existing animation interval
        clearInterval(animationInterval);
        brandsContainer.style.transform = 'translateX(0)'; // Reset position
        currentBrandIndex = 0; // Reset index
        brandsContainer.style.transition = 'none'; // Ensure no transition when resetting or not animating

        if (!isLargeScreen()) {
            clearInterval(animationInterval);

            // نفس الشكل زي الكبير بس بدون حركة
            brandsContainer.style.transform = 'translateX(0)';
            brandsContainer.style.transition = 'none';
            brandsContainer.style.justifyContent = 'space-around';
            brandsContainer.style.flexWrap = 'nowrap';
            brandsContainer.style.width = '90%';
            brandsContainer.style.marginLeft = '0';
            brandsContainer.style.marginRight = '0';
            return;
        }


        // If it's a large screen, prepare for animation
        brandsContainer.style.justifyContent = 'space-around'; // Original justify for large screens
        brandsContainer.style.flexWrap = 'nowrap'; // Prevent wrapping for animation
        brandsContainer.style.width = '90%'; // Original width for large screens
        brandsContainer.style.marginLeft = '0'; // Reset margin if it was changed
        brandsContainer.style.marginRight = '0'; // Reset margin if it was changed

        duplicateBrands(); // Duplicate brands for continuous loop
        const allBrands = document.querySelectorAll('.img-div-brand');
        // Recalculate brand width including margins
        let brandWidth = 0;
        if (allBrands.length > 0) {
             brandWidth = allBrands[0].offsetWidth + (parseFloat(getComputedStyle(allBrands[0]).marginLeft) * 2);
        }

        animationInterval = setInterval(() => {
            currentBrandIndex++;
            brandsContainer.style.transition = 'transform 0.5s ease-in-out';
            brandsContainer.style.transform = `translateX(-${currentBrandIndex * brandWidth}px)`;

            if (currentBrandIndex >= originalBrandCount) {
                // Reset position instantly to simulate a loop, without visible jump
                setTimeout(() => {
                    brandsContainer.style.transition = 'none'; // No transition for instant reset
                    brandsContainer.style.transform = 'translateX(0)';
                    currentBrandIndex = 0;
                }, 500); // Must match the transition duration
            }
        }, 2000); // Moves every 2 seconds
    };

    // Start animation on initial load based on screen size
    startAnimation();

    // Re-evaluate and start/stop animation on window resize
    window.addEventListener('resize', () => {
        startAnimation(); // This will handle clearing, resetting, and restarting as needed
    });
});