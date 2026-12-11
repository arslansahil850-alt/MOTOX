
/* ==========================================
   MOTOX MOTORCYCLE WEBSITE
   COMPLETE MAIN JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {


    /* ======================================
       1. PRELOADER
    ====================================== */

    const preloader = document.getElementById("preloader");

    window.addEventListener("load", () => {

        setTimeout(() => {

            if (preloader) {
                preloader.style.opacity = "0";
                preloader.style.visibility = "hidden";

                setTimeout(() => {
                    preloader.style.display = "none";
                }, 500);
            }

        }, 700);

    });


    /* ======================================
       2. MOBILE NAVIGATION
    ====================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-links a");

    function closeMenu() {

        if (!menuToggle || !navLinks) return;

        menuToggle.classList.remove("active");
        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        document.body.classList.remove("menu-open");

    }


    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            document.body.classList.toggle(
                "menu-open",
                isOpen
            );

        });


        // Close menu after clicking navigation links

        navItems.forEach(link => {

            link.addEventListener("click", closeMenu);

        });


        // Close menu when clicking outside

        document.addEventListener("click", (event) => {

            const clickedInside =
                navLinks.contains(event.target) ||
                menuToggle.contains(event.target);

            if (!clickedInside) {
                closeMenu();
            }

        });


        // Close menu with Escape key

        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });


        // Close menu when switching to desktop

        window.addEventListener("resize", () => {

            if (window.innerWidth > 768) {
                closeMenu();
            }

        });

    }


    /* ======================================
       3. NAVBAR SCROLL EFFECT
    ====================================== */

    const header = document.querySelector(".header");

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 80) {

            header.style.background = "rgba(8, 9, 11, 0.97)";
            header.style.boxShadow = "0 5px 30px rgba(0,0,0,0.3)";

        } else {

            header.style.background = "rgba(8, 9, 11, 0.45)";
            header.style.boxShadow = "none";

        }

    }

    window.addEventListener("scroll", updateHeader);

    updateHeader();


    /* ======================================
       4. ACTIVE NAVIGATION LINK
    ====================================== */

    const sections = document.querySelectorAll("section[id]");

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 160;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {

                currentSection = section.getAttribute("id");

            }

        });


        navItems.forEach(link => {

            link.classList.remove("active");

            const target = link.getAttribute("href");

            if (target === `#${currentSection}`) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation);

    updateActiveNavigation();


    /* ======================================
       5. MOTORCYCLE FAVORITE BUTTONS
    ====================================== */

    const favoriteButtons = document.querySelectorAll(".bike-favorite");

    favoriteButtons.forEach(button => {

        button.addEventListener("click", () => {

            const icon = button.querySelector("i");

            const isLiked = button.classList.toggle("liked");

            if (isLiked) {

                icon.classList.remove("far");
                icon.classList.add("fas");

                button.setAttribute(
                    "aria-label",
                    "Remove from favorites"
                );

            } else {

                icon.classList.remove("fas");
                icon.classList.add("far");

                button.setAttribute(
                    "aria-label",
                    "Add to favorites"
                );

            }

        });

    });


    /* ======================================
       6. SCROLL REVEAL ANIMATIONS
    ====================================== */

    const revealElements = document.querySelectorAll(
        ".section-heading, .bike-card, .category-card, " +
        ".performance-content, .performance-image, " +
        ".stat-box, .about-content, .about-image, " +
        ".news-card, .contact-content, .contact-form"
    );

    revealElements.forEach(element => {

        element.classList.add("reveal");

    });


    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }

    );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });


    /* ======================================
       7. BACK TO TOP BUTTON
    ====================================== */

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 500) {

                backToTop.classList.add("show");

            } else {

                backToTop.classList.remove("show");

            }

        });


        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* ======================================
       8. CONTACT FORM
    ====================================== */

    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (contactForm) {

        contactForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();

            const email = document.getElementById("email").value.trim();

            const subject = document.getElementById("subject").value;

            const message = document.getElementById("message").value.trim();


            if (!name || !email || !subject || !message) {

                showContactMessage(
                    "Please complete all fields.",
                    false
                );

                return;

            }


            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                showContactMessage(
                    "Please enter a valid email address.",
                    false
                );

                return;

            }


            // Frontend demonstration only.
            // Connect a backend or email service to send messages.

            showContactMessage(
                "This is frontend demo project. So it needs backend for email delivery",
                true
            );

            contactForm.reset();

        });

    }


    function showContactMessage(message, success) {

        if (!formStatus) return;

        formStatus.textContent = message;

        formStatus.style.color = success
            ? "#4ade80"
            : "#ff3030";

    }


    /* ======================================
       9. NEWSLETTER FORM
    ====================================== */

    const newsletterForm = document.getElementById("newsletterForm");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const emailInput = newsletterForm.querySelector("input");

            const email = emailInput.value.trim();

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (!emailPattern.test(email)) {

                alert("Please enter a valid email address.");

                return;

            }


            // Frontend demonstration only.
            // Connect a newsletter service to store subscriptions.

            alert(
                "Your email is valid! Newsletter subscription is not connected yet."
            );

            newsletterForm.reset();

        });

    }


    /* ======================================
       10. SMOOTH SCROLLING
    ====================================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function(event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* ======================================
       11. NEWS CARD HOVER EFFECT
    ====================================== */

    const newsCards = document.querySelectorAll(".news-card");

    newsCards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.borderColor = "rgba(255,48,48,0.5)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.borderColor = "transparent";

        });

    });


    /* ======================================
       12. DYNAMIC COPYRIGHT YEAR
    ====================================== */

    const copyrightText = document.querySelector(".footer-bottom p");

    if (copyrightText) {

        copyrightText.textContent =
            `© ${new Date().getFullYear()} MOTOX. All Rights Reserved.`;

    }


    /* ======================================
       13. PAGE LOADED
    ====================================== */

    console.log(
        "%c MOTOX MOTORCYCLE EXPERIENCE ",
        "background:#ff3030;color:white;font-size:18px;font-weight:bold;padding:12px;"
    );

    console.log("Website JavaScript initialized successfully.");

});