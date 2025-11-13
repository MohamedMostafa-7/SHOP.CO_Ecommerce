// Category Page JavaScript

// ===== Filter Sidebar Toggle (Mobile) =====
const filterToggle = document.getElementById('filterToggle');
const filtersSidebar = document.getElementById('filtersSidebar');
const filterClose = document.getElementById('filterClose');

// Open filters sidebar
filterToggle?.addEventListener('click', () => {
    filtersSidebar.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Close filters sidebar
filterClose?.addEventListener('click', () => {
    filtersSidebar.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close sidebar when clicking outside
document.addEventListener('click', (e) => {
    if (filtersSidebar && filtersSidebar.classList.contains('active')) {
        const isClickInside = filtersSidebar.contains(e.target);
        const isClickOnToggle = filterToggle.contains(e.target);

        if (!isClickInside && !isClickOnToggle) {
            filtersSidebar.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
});

// ===== Filter Group Accordion =====
const filterHeaders = document.querySelectorAll('.filter-group-header');

filterHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const content = header.nextElementSibling;
        const isActive = content.classList.contains('active');

        // Toggle current group
        if (isActive) {
            content.classList.remove('active');
            header.classList.add('collapsed');
        } else {
            content.classList.add('active');
            header.classList.remove('collapsed');
        }
    });
});

// ===== Price Range Slider =====
const priceRange = document.getElementById('priceRange');
const priceValue = document.getElementById('priceValue');

priceRange?.addEventListener('input', (e) => {
    priceValue.textContent = `$${e.target.value}`;
});

// ===== Sort Dropdown =====
const sortButton = document.getElementById('sortButton');
const sortMenu = document.getElementById('sortMenu');
const sortOptions = document.querySelectorAll('.sort-option');

// Toggle sort menu
sortButton?.addEventListener('click', (e) => {
    e.stopPropagation();
    sortMenu.classList.toggle('active');
    sortButton.classList.toggle('active');
});

// Close sort menu when clicking outside
document.addEventListener('click', (e) => {
    if (sortMenu && !sortMenu.contains(e.target) && e.target !== sortButton) {
        sortMenu.classList.remove('active');
        sortButton?.classList.remove('active');
    }
});

// Sort option selection
sortOptions.forEach(option => {
    option.addEventListener('click', (e) => {
        // Remove active class from all options
        sortOptions.forEach(opt => opt.classList.remove('active'));

        // Add active class to clicked option
        option.classList.add('active');

        // Update button text
        const sortText = option.textContent;
        sortButton.querySelector('span').textContent = sortText;

        // Close menu
        sortMenu.classList.remove('active');
        sortButton.classList.remove('active');

        // Here you would typically trigger sorting logic
        const sortType = option.dataset.sort;
        console.log('Sort by:', sortType);
    });
});

// ===== Pagination =====
const paginationNumbers = document.querySelectorAll('.pagination-number');
const prevBtn = document.querySelector('.pagination-btn.prev-btn');
const nextBtn = document.querySelector('.pagination-btn.next-btn');

let currentPage = 1;
const totalPages = 10;

paginationNumbers.forEach(number => {
    number.addEventListener('click', () => {
        if (number.textContent !== '...') {
            currentPage = parseInt(number.textContent);
            updatePagination();

            // Scroll to top of products
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
});

prevBtn?.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        updatePagination();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

nextBtn?.addEventListener('click', () => {
    if (currentPage < totalPages) {
        currentPage++;
        updatePagination();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

function updatePagination() {
    // Update active state
    paginationNumbers.forEach(number => {
        number.classList.remove('active');
        if (parseInt(number.textContent) === currentPage) {
            number.classList.add('active');
        }
    });

    // Update prev/next buttons
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
}

// ===== Apply Filters =====
const applyFilterBtn = document.querySelector('.btn-apply-filter');

applyFilterBtn?.addEventListener('click', () => {
    // Collect all selected filters
    const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked'))
        .map(input => input.value);

    const selectedColors = Array.from(document.querySelectorAll('input[name="color"]:checked'))
        .map(input => input.value);

    const selectedSizes = Array.from(document.querySelectorAll('input[name="size"]:checked'))
        .map(input => input.value);

    const selectedStyles = Array.from(document.querySelectorAll('input[name="style"]:checked'))
        .map(input => input.value);

    const priceMax = priceRange.value;

    console.log('Filters Applied:', {
        categories: selectedCategories,
        colors: selectedColors,
        sizes: selectedSizes,
        styles: selectedStyles,
        priceMax: priceMax
    });

    // Close sidebar on mobile
    if (window.innerWidth < 768) {
        filtersSidebar.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // Here you would typically trigger product filtering
    // For demo purposes, we'll just show a message
    alert('Filters applied! (In a real app, products would be filtered here)');
});
