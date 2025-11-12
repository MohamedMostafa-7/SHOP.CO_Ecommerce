function closeTopBar() {
    const topBar = document.getElementById('topBar');
    topBar.style.display = 'none';

    // حفظ الحالة في Local Storage
    localStorage.setItem('topBarClosed', 'true');
}

// // عند تحميل الصفحة، شيك لو المستخدم أخفى الـ Top Bar قبل كده
// window.addEventListener('DOMContentLoaded', () => {
//     const topBarClosed = localStorage.getItem('topBarClosed');
//     if (topBarClosed === 'true') {
//         document.getElementById('topBar').style.display = 'none';
//     }
// });


// الحصول على العناصر
const navbarToggle = document.getElementById('navbarToggle');
const navMenu = document.getElementById('navMenu');

// عند الضغط على زرار التوجل
navbarToggle?.addEventListener('click', () => {
    navbarToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// إغلاق القائمة عند الضغط خارجها
document.addEventListener('click', (e) => {
    const isClickInsideNav = navMenu.contains(e.target);
    const isClickOnToggle = navbarToggle.contains(e.target);

    if (!isClickInsideNav && !isClickOnToggle && navMenu.classList.contains('active')) {
        navbarToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ✅ Dropdown للموبايل فقط (على الشاشات الصغيرة)
if (window.innerWidth < 768) {
    const dropdownToggles = document.querySelectorAll('.has-dropdown > .nav-link');

    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', e => {
            e.preventDefault();
            const parent = toggle.parentElement;
            const menu = parent.querySelector('.dropdown-menu');
            const isOpen = parent.classList.contains('active');

            // اقفل كل القوائم المفتوحة
            document.querySelectorAll('.has-dropdown.active').forEach(item => {
                if (item !== parent) {
                    const openMenu = item.querySelector('.dropdown-menu');
                    openMenu.style.maxHeight = '0';
                    openMenu.style.opacity = '0';
                    item.classList.remove('active');
                }
            });

            // افتح أو اقفل القائمة الحالية
            if (!isOpen) {
                parent.classList.add('active');
                menu.style.maxHeight = menu.scrollHeight + 'px';
                menu.style.opacity = '1';
            } else {
                menu.style.maxHeight = '0';
                menu.style.opacity = '0';
                setTimeout(() => {
                    parent.classList.remove('active');
                }, 400);
            }
        });
    });
}



// Mobile search overlay
const searchIconMobile = document.getElementById('searchIconMobile');
const searchOverlay = document.getElementById('searchOverlay');
const searchClose = document.getElementById('searchClose');

searchIconMobile?.addEventListener('click', () => {
    searchOverlay.classList.add('active');
});

searchClose?.addEventListener('click', () => {
    searchOverlay.classList.remove('active');
});

searchOverlay?.addEventListener('click', (e) => {
    if (e.target === searchOverlay) {
        searchOverlay.classList.remove('active');
    }
});


// Testimonials Slider
const initTestimonialsSlider = () => {
    const track = document.querySelector('.testimonials-track');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    const cards = document.querySelectorAll('.testimonial-card');

    if (!track || !prevBtn || !nextBtn || cards.length === 0) return;

    let currentIndex = 0;
    let cardsPerView = 1;

    // Calculate cards per view based on screen size
    const updateCardsPerView = () => {
        const width = window.innerWidth;
        if (width >= 1024) {
            cardsPerView = 3;
        } else if (width >= 768) {
            cardsPerView = 2;
        } else {
            cardsPerView = 1;
        }
    };

    // Update slider position
    const updateSlider = () => {
        const cardWidth = cards[0].offsetWidth;
        const gap = 20;
        const offset = -(currentIndex * (cardWidth + gap));
        track.style.transform = `translateX(${offset}px)`;
    };

    // Next button
    nextBtn.addEventListener('click', () => {
        if (currentIndex < cards.length - cardsPerView) {
            currentIndex++;
            updateSlider();
        }
    });

    // Previous button
    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    });

    // Update on resize
    window.addEventListener('resize', () => {
        updateCardsPerView();
        currentIndex = 0;
        updateSlider();
    });

    // Initialize
    updateCardsPerView();
    updateSlider();

    // Auto play (optional)
    let autoPlayInterval = setInterval(() => {
        if (currentIndex < cards.length - cardsPerView) {
            currentIndex++;
        } else {
            currentIndex = 0;
        }
        updateSlider();
    }, 5000);

    // Stop autoplay on hover
    track.addEventListener('mouseenter', () => {
        clearInterval(autoPlayInterval);
    });

    // Resume autoplay on mouse leave
    track.addEventListener('mouseleave', () => {
        autoPlayInterval = setInterval(() => {
            if (currentIndex < cards.length - cardsPerView) {
                currentIndex++;
            } else {
                currentIndex = 0;
            }
            updateSlider();
        }, 5000);
    });
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', initTestimonialsSlider);



// Focus on input when modal opens
const searchModal = document.getElementById('searchOverlay');
searchModal.addEventListener('shown.bs.modal', function () {
    const input = this.querySelector('.search-input');
    input.focus();
});

// Close on ESC key
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        const modalInstance = bootstrap.Modal.getInstance(searchModal);
        if (modalInstance) {
            modalInstance.hide();
        }
    }
});