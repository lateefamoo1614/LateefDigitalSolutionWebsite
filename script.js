
/* =====================================
   LATEEF DIGITAL SOLUTION
   MAIN WEBSITE JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* 1. AUTOMATIC FOOTER YEAR */

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* 2. WEBSITE NAVIGATION */

    const navigationLinks = document.querySelectorAll(".navigation a");

    /* Smooth scrolling for internal links */

    const internalLinks = document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                event.preventDefault();
                return;
            }

            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                    ).matches ? "auto" : "smooth",
                    block: "start"
                });
            }

        });

    });


    /* 3. ACTIVE NAVIGATION LINK ON SCROLL */

    const pageSections = document.querySelectorAll("main section[id]");

    function updateActiveNavigation() {

        let currentSection = "";

        pageSections.forEach(function (section) {

            const sectionTop =
                section.getBoundingClientRect().top + window.scrollY - 160;

            if (window.scrollY >= sectionTop) {
                currentSection = section.id;
            }

        });

        navigationLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation, {
        passive: true
    });

    updateActiveNavigation();


    /* 4. SCROLL REVEAL ANIMATIONS */

    const revealElements = document.querySelectorAll(
        ".service-card, .project-card, .why-item, .about-content, .intro-content"
    );

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !reduceMotion) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });

    }


    /* 5. WHATSAPP CONTACT BUTTON */

    const whatsappNumber = "2347054161155";

    const whatsappMessage =
        "Hello Lateef Digital Solution. I would like to discuss a project with you.";

    const whatsappLink =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(whatsappMessage);

    const contactButtons = document.querySelectorAll(".contact-button");

    contactButtons.forEach(function (button) {

        button.setAttribute("href", whatsappLink);

        button.setAttribute("target", "_blank");

        button.setAttribute("rel", "noopener noreferrer");

    });


    /* 6. FOOTER AND EMPTY LINK PROTECTION */

    const emptyLinks = document.querySelectorAll('a[href="#"]');

    emptyLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {
            event.preventDefault();
        });

    });


    /* 7. WEBSITE INITIALIZATION */

    console.log(
        "Lateef Digital Solution website loaded successfully."
    );

});

