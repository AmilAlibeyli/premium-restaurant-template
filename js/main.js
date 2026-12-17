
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

