const burger = document.querySelector('.burger');
const menu = document.querySelector('.mobile-menu');
const closeButton = document.querySelector('.mobile-menu__close');
const menuLinks = document.querySelectorAll('.mobile-menu__link');

function openMenu() {
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
}

function closeMenu() {
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
}

burger.addEventListener('click', openMenu);
closeButton.addEventListener('click', closeMenu);

menu.addEventListener('click', function (event) {
    if (event.target.classList.contains('mobile-menu__shade')) {
        closeMenu();
    }
});

menuLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
});

window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        closeMenu();
    }
});

const animatedGroups = [
    {
        selector: '.benefit-card',
        direction: 'reveal-up',
        step: 90
    },
    {
        selector: '.offer-card',
        direction: 'reveal-up',
        step: 110
    },
    {
        selector: '.category',
        direction: 'reveal-scale',
        step: 65
    }
];

const animatedElements = [
    ['.benefits h2', 'reveal-left'],
    ['.offers h2', 'reveal-left'],
    ['.categories h2', 'reveal-left'],
    ['.steps h2', 'reveal-left'],
    ['.steps__picture', 'reveal-up'],
    ['.order__box', 'reveal-up'],
    ['.footer__inner', 'reveal-up']
];

animatedElements.forEach(function ([selector, animationClass]) {
    document.querySelectorAll(selector).forEach(function (element) {
        element.classList.add('reveal', animationClass);
    });
});

animatedGroups.forEach(function ({ selector, direction, step }) {
    document.querySelectorAll(selector).forEach(function (element, index) {
        element.classList.add('reveal', direction);
        element.style.setProperty('--reveal-delay', `${index * step}ms`);
    });
});

const revealElements = document.querySelectorAll('.reveal');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function showAllAnimatedElements() {
    revealElements.forEach(function (element) {
        element.classList.add('is-visible');
    });
}

if (reduceMotion || !('IntersectionObserver' in window)) {
    showAllAnimatedElements();
} else {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) {
                return;
            }

            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        });
    }, {
        threshold: 0.14,
        rootMargin: '0px 0px -7% 0px'
    });

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });
}

window.requestAnimationFrame(function () {
    document.body.classList.add('is-loaded');
});


const heroImage = document.querySelector('.hero__image');
const stepsPicture = document.querySelector('.steps__picture');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (finePointer && !reduceMotion && heroImage) {
    heroImage.addEventListener('pointermove', function (event) {
        const rect = heroImage.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        heroImage.style.setProperty('--hero-rotate-x', `${(-y * 4).toFixed(2)}deg`);
        heroImage.style.setProperty('--hero-rotate-y', `${(x * 5).toFixed(2)}deg`);
    });

    heroImage.addEventListener('pointerleave', function () {
        heroImage.style.setProperty('--hero-rotate-x', '0deg');
        heroImage.style.setProperty('--hero-rotate-y', '0deg');
    });
}

if (finePointer && !reduceMotion && stepsPicture) {
    stepsPicture.addEventListener('pointermove', function (event) {
        const rect = stepsPicture.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;

        stepsPicture.style.setProperty('--spot-x', `${x.toFixed(1)}%`);
        stepsPicture.style.setProperty('--spot-y', `${y.toFixed(1)}%`);
    });
}
