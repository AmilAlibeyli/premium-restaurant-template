
/* ========================================
   MOBILE NAVIGATION
======================================== */

const menuToggle = document.querySelector("#menu-toggle");
const navbar = document.querySelector("#navbar");

// Open and close mobile menu
menuToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("active");
    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

// Close menu after clicking a navigation link
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});



/* ========================================
   RESET MOBILE MENU ON RESIZE
======================================== */

window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        navbar.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }
});



// GALLERY LIGHTBOX

(() => {
    const galleryItems = document.querySelectorAll(".gallery-item");
    const lightbox = document.querySelector("#gallery-lightbox");
    const lightboxImage = document.querySelector("#lightbox-image");
    const lightboxClose = document.querySelector("#lightbox-close");
    const lightboxPrev = document.querySelector("#lightbox-prev");
    const lightboxNext = document.querySelector("#lightbox-next");
    const lightboxCounter = document.querySelector("#lightbox-counter");

    if (!galleryItems.length || !lightbox) return;

    let currentIndex = 0;
    let previousFocus = null;

    const openLightbox = (index) => {
        currentIndex = index;
        previousFocus = document.activeElement;

        updateLightbox();

        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        lightboxClose.focus();
    };

    const closeLightbox = () => {
        lightbox.classList.remove("active");
        lightbox.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        if (previousFocus) {
            previousFocus.focus();
        }
    };

    const updateLightbox = () => {
        const image = galleryItems[currentIndex].querySelector("img");

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightboxCounter.textContent =
            `${currentIndex + 1} / ${galleryItems.length}`;
    };

    const showNextImage = () => {
        currentIndex = (currentIndex + 1) % galleryItems.length;
        updateLightbox();
    };

    const showPreviousImage = () => {
        currentIndex =
            (currentIndex - 1 + galleryItems.length) % galleryItems.length;

        updateLightbox();
    };

    galleryItems.forEach((item, index) => {
        item.addEventListener("click", () => {
            openLightbox(index);
        });
    });

    lightboxClose.addEventListener("click", closeLightbox);
    lightboxNext.addEventListener("click", showNextImage);
    lightboxPrev.addEventListener("click", showPreviousImage);

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowRight") {
            showNextImage();
        }

        if (event.key === "ArrowLeft") {
            showPreviousImage();
        }

        if (event.key === "Tab") {
            const focusableElements = [
                lightboxClose,
                lightboxPrev,
                lightboxNext
            ];

            const firstElement = focusableElements[0];
            const lastElement =
                focusableElements[focusableElements.length - 1];

            if (event.shiftKey && document.activeElement === firstElement) {
                event.preventDefault();
                lastElement.focus();
            } else if (
                !event.shiftKey &&
                document.activeElement === lastElement
            ) {
                event.preventDefault();
                firstElement.focus();
            }
        }
    });
})();



// TESTIMONIALS SLIDER

(() => {
    const cards = document.querySelectorAll(".testimonial-card");
    const prevButton = document.querySelector(".testimonial-prev");
    const nextButton = document.querySelector(".testimonial-next");
    const dots = document.querySelectorAll(".testimonial-dot");

    if (!cards.length || !prevButton || !nextButton || !dots.length) return;

    let currentIndex = 0;
    let autoSlide;
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const showSlide = (index) => {
        currentIndex = (index + cards.length) % cards.length;

        cards.forEach((card, i) => {
            card.classList.toggle("active", i === currentIndex);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentIndex);

            if (i === currentIndex) {
                dot.setAttribute("aria-current", "true");
            } else {
                dot.removeAttribute("aria-current");
            }
        });
    };

    const nextSlide = () => {
        showSlide(currentIndex + 1);
    };

    const prevSlide = () => {
        showSlide(currentIndex - 1);
    };

    const startAutoSlide = () => {
        clearInterval(autoSlide);

        if (document.hidden || prefersReducedMotion.matches) return;

        autoSlide = setInterval(nextSlide, 5000);
    };

    nextButton.addEventListener("click", () => {
        nextSlide();
        startAutoSlide();
    });

    prevButton.addEventListener("click", () => {
        prevSlide();
        startAutoSlide();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
            startAutoSlide();
        });
    });

    showSlide(0);
    startAutoSlide();

    document.addEventListener("visibilitychange", startAutoSlide);

    prefersReducedMotion.addEventListener("change", startAutoSlide);
})();



// STATISTICS COUNTER

(() => {
    const counters = document.querySelectorAll(".statistic-number");

    if (!counters.length) return;

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const animateCounter = (counter) => {
        const target = Number(counter.dataset.target);

        if (!Number.isFinite(target)) return;

        if (prefersReducedMotion.matches) {
            counter.textContent = target.toFixed(
                Number.isInteger(target) ? 0 : 1
            );
            return;
        }

        const duration = 1500;
        const startTime = performance.now();

        const updateCounter = (currentTime) => {
            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const easedProgress = 1 - Math.pow(1 - progress, 3);
            const currentValue = target * easedProgress;

            counter.textContent = currentValue.toFixed(
                Number.isInteger(target) ? 0 : 1
            );

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        };

        requestAnimationFrame(updateCounter);
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    counters.forEach((counter) => {
        observer.observe(counter);
    });
})();


