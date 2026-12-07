
/* =====================================
   LATEEF DIGITAL SOLUTION
   MAIN WEBSITE JAVASCRIPT
===================================== */


/* 1. AUTOMATIC FOOTER YEAR */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* 2. MOBILE NAVIGATION AND SMOOTH SCROLLING */

const navigationLinks = document.querySelectorAll(".navigation a");

navigationLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
        const targetId = link.getAttribute("href");

        if (targetId && targetId.startsWith("#")) {
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        }
    });
});


/* 3. SMOOTH SCROLLING FOR ALL INTERNAL LINKS */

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
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


/* 4. ACTIVE NAVIGATION LINK ON SCROLL */

const pageSections = document.querySelectorAll("main section[id]");

function updateActiveNavigation() {
    let currentSection = "";

    pageSections.forEach(function (section) {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navigationLinks.forEach(function (link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveNavigation);

updateActiveNavigation();


/* 5. SCROLL REVEAL ANIMATIONS */

const revealElements = document.querySelectorAll(
    ".service-card, .project-card, .why-item, .about-content, .intro-content"
);

if ("IntersectionObserver" in window) {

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


/* 6. WHATSAPP CONTACT BUTTON */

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


/* 7. PREVENT EMPTY LINKS FROM JUMPING TO TOP */

const emptyLinks = document.querySelectorAll('a[href="#"]');

emptyLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();
    });
});


/* 8. WEBSITE LOADED */

console.log("Lateef Digital Solution website loaded successfully.");

