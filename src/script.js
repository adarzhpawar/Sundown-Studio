// Lenis Smooth Scroll Initialization
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    smoothTouch: false,
    touchMultiplier: 2,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Add Lenis scroll listener
lenis.on('scroll', () => {
    // Scroll event listener
});

// Swiper Function
var swiper = new Swiper(".mySwiper", {});
var swiper = new Swiper(".mySwiper", {
    slidesPerView: 3,
    spaceBetween: 30,
    breakpoints: {
        320: {
            slidesPerView: 1.5,
            spaceBetween: 16
        },
        768: {
            slidesPerView: 3,
            spaceBetween: 30
        }
    }
});

// Image on Hover Function
var view = document.getElementById('view');
var bars = document.querySelectorAll('main #page3 #container .item');
var hoverImages = [
    './assests/images/i1.webp',
    './assests/images/i2.webp',
    './assests/images/i3.webp',
    './assests/images/i4.webp',
    './assests/images/i5.webp',
    './assests/images/i6.webp',
    './assests/images/i7.webp',
];

if (view) {
    view.style.backgroundSize = 'cover';
    view.style.backgroundPosition = 'center';
    view.style.backgroundRepeat = 'no-repeat';
}

bars.forEach((bar, index) => {
    var imgSrc = hoverImages[index % hoverImages.length];

    bar.addEventListener('mouseenter', () => {
        if (!view) return;
        view.style.display = 'block';
        view.style.backgroundImage = 'url(' + imgSrc + ')';
    });

    bar.addEventListener('mouseleave', () => {
        if (!view) return;
        view.style.display = 'none';
    });
});

// Image on Click Function
var page4Right = document.querySelector('main #page4 #box #right');
var w1 = document.getElementById('w1');
var w2 = document.getElementById('w2');
var w3 = document.getElementById('w3');

var page4Images = {
    w1: 'url(/assests/images/b1.webp)',
    w2: 'url(/assests/images/b2.webp)',
    w3: 'url(/assests/images/b3.webp)'
};

function setActiveWord(activeEl) {
    [w1, w2, w3].forEach(el => {
        if (el) el.classList.remove('active');
    });
    if (activeEl) activeEl.classList.add('active');
}

var l1 = document.getElementById('l1');
var l2 = document.getElementById('l2');
var l3 = document.getElementById('l3');

function setActiveLine(activeLineEl) {
    [l1, l2, l3].forEach(el => {
        if (el) el.classList.remove('active');
    });
    if (activeLineEl) activeLineEl.classList.add('active');
}


if (w1) w1.classList.add('active');
if (l1) l1.classList.add('active');

if (w1 && page4Right) {
    w1.addEventListener('click', () => {
        page4Right.style.backgroundImage = page4Images.w1;
        setActiveWord(w1);
        setActiveLine(l1);
    });
}

if (w2 && page4Right) {
    w2.addEventListener('click', () => {
        page4Right.style.backgroundImage = page4Images.w2;
        setActiveWord(w2);
        setActiveLine(l2);
    });
}

if (w3 && page4Right) {
    w3.addEventListener('click', () => {
        page4Right.style.backgroundImage = page4Images.w3;
        setActiveWord(w3);
        setActiveLine(l3);
    });
}

// Loader Function
var loaderH1 = document.querySelector("#loader h1");
var words = ["Environment", "Experiences", "Content"];

if (loaderH1) {
    loaderH1.textContent = words[0];
    
    setTimeout(() => {
        loaderH1.textContent = words[1];
    }, 1000);

    setTimeout(() => {
        loaderH1.textContent = words[2];
    }, 2000);
    
    setTimeout(() => {
        var loader = document.getElementById("loader");
        if (loader) {
            loader.style.transform = "translateY(-100%)";
        }
    }, 3000);
}