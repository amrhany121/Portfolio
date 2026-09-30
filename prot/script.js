// Amr Hany Ehab - Portfolio Scripts

document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       ELEMENTS
    ========================================= */

    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    const overlay = document.querySelector(".mobile-menu-overlay");
    const navbar = document.querySelector(".navbar");
    const backToTopBtn = document.getElementById("backToTop");
    const progressBar = document.getElementById("scrollProgress");
    const sections = document.querySelectorAll("section");
    const reveals = document.querySelectorAll(".reveal");
    const contactForm = document.getElementById("contactForm");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const isCoarsePointer = window.matchMedia(
        "(pointer: coarse)"
    ).matches;


    if (prefersReducedMotion) {
        document.documentElement.classList.add("reduce-motion");
    }


    /* =========================================
       MOBILE MENU
    ========================================= */

    function toggleMenu(forceState = null) {

        if (!hamburger || !navMenu || !overlay) {
            return;
        }

        const shouldOpen =
            forceState !== null
                ? forceState
                : !navMenu.classList.contains("active");

        hamburger.classList.toggle(
            "active",
            shouldOpen
        );

        navMenu.classList.toggle(
            "active",
            shouldOpen
        );

        overlay.classList.toggle(
            "active",
            shouldOpen
        );

        hamburger.setAttribute(
            "aria-expanded",
            shouldOpen ? "true" : "false"
        );

        document.body.style.overflow =
            shouldOpen ? "hidden" : "";
    }


    if (hamburger && navMenu && overlay) {

        hamburger.addEventListener(
            "click",
            () => toggleMenu()
        );


        hamburger.addEventListener(
            "keydown",
            (event) => {

                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {

                    event.preventDefault();

                    toggleMenu();
                }
            }
        );


        overlay.addEventListener(
            "click",
            () => toggleMenu(false)
        );


        navLinks.forEach((link) => {

            link.addEventListener(
                "click",
                () => {

                    if (
                        navMenu.classList.contains("active")
                    ) {

                        toggleMenu(false);
                    }
                }
            );
        });
    }


    /* =========================================
       SCROLL PROGRESS
    ========================================= */

    let ticking = false;


    function updateScrollProgress(scrollY) {

        if (!progressBar) {
            return;
        }

        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress =
            documentHeight > 0
                ? (scrollY / documentHeight) * 100
                : 0;

        progressBar.style.width =
            `${Math.min(progress, 100)}%`;
    }


    function handleScroll() {

        const scrollY = window.scrollY;


        /* Navbar */

        if (navbar) {

            navbar.classList.toggle(
                "scrolled",
                scrollY > 50
            );
        }


        /* Back To Top */

        if (backToTopBtn) {

            backToTopBtn.classList.toggle(
                "show",
                scrollY > 500
            );
        }


        /* Progress */

        updateScrollProgress(scrollY);

        ticking = false;
    }


    window.addEventListener(
        "scroll",
        () => {

            if (!ticking) {

                window.requestAnimationFrame(
                    handleScroll
                );

                ticking = true;
            }
        },
        {
            passive: true
        }
    );


    handleScroll();


    /* =========================================
       ACTIVE NAVIGATION
    ========================================= */

    function updateActiveNav() {

        const scrollPosition =
            window.scrollY +
            (navbar
                ? navbar.offsetHeight + 120
                : 180);

        let currentSection = "";


        sections.forEach((section) => {

            const sectionTop =
                section.offsetTop;

            const sectionBottom =
                sectionTop +
                section.offsetHeight;


            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionBottom
            ) {

                currentSection =
                    section.getAttribute("id");
            }
        });


        navLinks.forEach((link) => {

            link.classList.remove("active");

            const href =
                link.getAttribute("href");


            if (
                href === `#${currentSection}`
            ) {

                link.classList.add("active");
            }
        });
    }


    window.addEventListener(
        "scroll",
        updateActiveNav,
        {
            passive: true
        }
    );


    window.addEventListener(
        "resize",
        updateActiveNav
    );


    updateActiveNav();


    /* =========================================
       REVEAL HELPER
    ========================================= */

    function activateRevealGroup(parent) {

        if (!parent) {
            return;
        }

        parent.classList.add("active");


        /*
         * Services
         */
        if (
            parent.classList.contains("why-hire-me")
        ) {

            parent
                .querySelectorAll(".feature-card")
                .forEach((card, index) => {

                    card.classList.add("active");

                    card.style.setProperty(
                        "--animation-delay",
                        `${index * 0.1}s`
                    );
                });
        }


        /*
         * About Stats
         */
        if (
            parent.classList.contains("about-stats")
        ) {

            parent
                .querySelectorAll(".stat-card")
                .forEach((card, index) => {

                    card.classList.add("active");

                    card.style.setProperty(
                        "--animation-delay",
                        `${index * 0.1}s`
                    );
                });
        }


        /*
         * Skills
         */
        if (
            parent.classList.contains("skills-container")
        ) {

            parent
                .querySelectorAll(".skill-category")
                .forEach((card, index) => {

                    card.classList.add("active");

                    card.style.setProperty(
                        "--animation-delay",
                        `${index * 0.1}s`
                    );
                });
        }


        /*
         * Timeline / Certifications
         */
        if (
            parent.classList.contains("timeline")
        ) {

            parent
                .querySelectorAll(".timeline-item")
                .forEach((item, index) => {

                    item.classList.add("active");

                    item.style.setProperty(
                        "--animation-delay",
                        `${index * 0.1}s`
                    );
                });
        }
    }


    /* =========================================
       SCROLL REVEAL
    ========================================= */

    if (prefersReducedMotion) {

        reveals.forEach((element) => {

            activateRevealGroup(element);
        });


        document
            .querySelectorAll(
                ".feature-card, .stat-card, .skill-category, .timeline-item"
            )
            .forEach((element) => {

                element.classList.add("active");
            });

    } else if ("IntersectionObserver" in window) {

        const revealObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach((entry) => {

                        if (
                            entry.isIntersecting
                        ) {

                            activateRevealGroup(
                                entry.target
                            );

                            observer.unobserve(
                                entry.target
                            );
                        }
                    });
                },
                {
                    threshold: 0.10,
                    rootMargin:
                        "0px 0px -50px 0px"
                }
            );


        reveals.forEach((element) => {

            revealObserver.observe(element);
        });

    } else {

        function revealOnScroll() {

            const windowHeight =
                window.innerHeight;


            reveals.forEach((element) => {

                const elementTop =
                    element
                        .getBoundingClientRect()
                        .top;


                if (
                    elementTop <
                    windowHeight - 80
                ) {

                    activateRevealGroup(
                        element
                    );
                }
            });
        }


        window.addEventListener(
            "scroll",
            revealOnScroll,
            {
                passive: true
            }
        );


        revealOnScroll();
    }


    /* =========================================
       SECTION TITLES
    ========================================= */

    const sectionTitles =
        document.querySelectorAll(
            ".section-title"
        );


    sectionTitles.forEach((title) => {

        title.classList.add("reveal");
    });


    if (prefersReducedMotion) {

        sectionTitles.forEach((title) => {

            title.classList.add("active");
        });

    } else if ("IntersectionObserver" in window) {

        const titleObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach((entry) => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "active"
                            );

                            observer.unobserve(
                                entry.target
                            );
                        }
                    });
                },
                {
                    threshold: 0.2
                }
            );


        sectionTitles.forEach((title) => {

            titleObserver.observe(title);
        });

    } else {

        sectionTitles.forEach((title) => {

            title.classList.add("active");
        });
    }


    /* =========================================
       STAGGER - EXPERIENCE
    ========================================= */

    document
        .querySelectorAll(
            ".experience-grid .experience-card"
        )
        .forEach((card, index) => {

            card.style.setProperty(
                "--animation-delay",
                `${index * 0.12}s`
            );
        });


    /* =========================================
       STAGGER - PROJECTS
    ========================================= */

    document
        .querySelectorAll(
            ".projects-grid .project-card"
        )
        .forEach((card, index) => {

            card.style.setProperty(
                "--animation-delay",
                `${index * 0.12}s`
            );
        });


    /* =========================================
       SKILL TAG DELAYS
    ========================================= */

    document
        .querySelectorAll(".skill-tags")
        .forEach((container) => {

            container
                .querySelectorAll("span")
                .forEach((tag, index) => {

                    tag.style.setProperty(
                        "--skill-index",
                        index
                    );

                    tag.style.setProperty(
                        "--skill-delay",
                        `${index * 0.06}s`
                    );
                });
        });


    /* =========================================
       BACK TO TOP
    ========================================= */

    if (backToTopBtn) {

        backToTopBtn.addEventListener(
            "click",
            (event) => {

                event.preventDefault();


                window.scrollTo({

                    top: 0,

                    behavior:
                        prefersReducedMotion
                            ? "auto"
                            : "smooth"
                });
            }
        );
    }


    /* =========================================
       SMOOTH ANCHOR SCROLL
    ========================================= */

    document
        .querySelectorAll(
            'a[href^="#"]'
        )
        .forEach((link) => {

            link.addEventListener(
                "click",
                (event) => {

                    const targetId =
                        link.getAttribute(
                            "href"
                        );


                    if (
                        !targetId ||
                        targetId === "#"
                    ) {
                        return;
                    }


                    const target =
                        document.querySelector(
                            targetId
                        );


                    if (!target) {
                        return;
                    }


                    event.preventDefault();


                    const navbarHeight =
                        navbar
                            ? navbar.offsetHeight
                            : 0;


                    const targetPosition =
                        target
                            .getBoundingClientRect()
                            .top +
                        window.scrollY -
                        navbarHeight -
                        10;


                    window.scrollTo({

                        top: Math.max(
                            0,
                            targetPosition
                        ),

                        behavior:
                            prefersReducedMotion
                                ? "auto"
                                : "smooth"
                    });
                }
            );
        });


    /* =========================================
       CONTACT FORM - FORMSPREE
    ========================================= */

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            async function (event) {

                event.preventDefault();


                const button =
                    this.querySelector(
                        'button[type="submit"]'
                    );


                if (!button) {
                    return;
                }


                const originalHTML =
                    button.innerHTML;


                button.innerHTML =
                    '<i class="fas fa-spinner fa-spin"></i> Sending...';


                button.disabled = true;


                try {

                    const response =
                        await fetch(
                            this.action,
                            {
                                method: "POST",

                                body:
                                    new FormData(
                                        this
                                    ),

                                headers: {
                                    Accept:
                                        "application/json"
                                }
                            }
                        );


                    if (!response.ok) {

                        throw new Error(
                            "Form submission failed"
                        );
                    }


                    button.innerHTML =
                        '<i class="fas fa-check"></i> Message Sent!';


                    button.style.background =
                        "#27c93f";


                    button.style.boxShadow =
                        "none";


                    this.reset();


                    setTimeout(() => {

                        button.innerHTML =
                            originalHTML;

                        button.disabled =
                            false;

                        button.style.background =
                            "";

                        button.style.boxShadow =
                            "";

                    }, 3000);

                } catch (error) {

                    console.error(
                        "Formspree Error:",
                        error
                    );


                    button.innerHTML =
                        '<i class="fas fa-times"></i> Failed to Send';


                    button.style.background =
                        "#ff5f56";


                    setTimeout(() => {

                        button.innerHTML =
                            originalHTML;

                        button.disabled =
                            false;

                        button.style.background =
                            "";

                    }, 3000);
                }
            }
        );
    }


    /* =========================================
       MAGNETIC BUTTON EFFECT
    ========================================= */

    const magneticButtons =
        document.querySelectorAll(
            ".btn-primary, .btn-outline"
        );


    if (
        !prefersReducedMotion &&
        !isCoarsePointer
    ) {

        magneticButtons.forEach((button) => {

            button.addEventListener(
                "mousemove",
                (event) => {

                    const rect =
                        button.getBoundingClientRect();


                    const x =
                        event.clientX -
                        rect.left -
                        rect.width / 2;


                    const y =
                        event.clientY -
                        rect.top -
                        rect.height / 2;


                    button.style.transform =
                        `translate(${x * 0.06}px, ${y * 0.06}px)`;
                }
            );


            button.addEventListener(
                "mouseleave",
                () => {

                    button.style.transform =
                        "";
                }
            );
        });
    }


    /* =========================================
       PROJECT CARD TILT
       Uses CSS variables to avoid destroying
       reveal / hover transforms.
    ========================================= */

    const projectCards =
        document.querySelectorAll(
            ".project-card"
        );


    if (
        !prefersReducedMotion &&
        !isCoarsePointer
    ) {

        projectCards.forEach((card) => {

            card.addEventListener(
                "mousemove",
                (event) => {

                    const rect =
                        card.getBoundingClientRect();


                    const x =
                        event.clientX -
                        rect.left;


                    const y =
                        event.clientY -
                        rect.top;


                    const rotateX =
                        ((y / rect.height) - 0.5) * -4;


                    const rotateY =
                        ((x / rect.width) - 0.5) * 4;


                    card.style.setProperty(
                        "--rotate-x",
                        `${rotateX}deg`
                    );


                    card.style.setProperty(
                        "--rotate-y",
                        `${rotateY}deg`
                    );
                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    card.style.setProperty(
                        "--rotate-x",
                        "0deg"
                    );

                    card.style.setProperty(
                        "--rotate-y",
                        "0deg"
                    );
                }
            );
        });
    }


    /* =========================================
       GLASS CARD MOUSE GLOW
    ========================================= */

    const glassCards =
        document.querySelectorAll(
            ".glass-card"
        );


    if (
        !prefersReducedMotion &&
        !isCoarsePointer
    ) {

        glassCards.forEach((card) => {

            card.addEventListener(
                "mousemove",
                (event) => {

                    const rect =
                        card.getBoundingClientRect();


                    const x =
                        event.clientX -
                        rect.left;


                    const y =
                        event.clientY -
                        rect.top;


                    card.style.setProperty(
                        "--mouse-x",
                        `${x}px`
                    );


                    card.style.setProperty(
                        "--mouse-y",
                        `${y}px`
                    );
                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    card.style.setProperty(
                        "--mouse-x",
                        "50%"
                    );

                    card.style.setProperty(
                        "--mouse-y",
                        "50%"
                    );
                }
            );
        });
    }


    /* =========================================
       HERO PARALLAX
    ========================================= */

    const heroVisual =
        document.querySelector(
            ".hero-visual"
        );


    const heroImageWrapper =
        document.querySelector(
            ".hero-image-wrapper"
        );


    if (
        heroVisual &&
        heroImageWrapper &&
        !prefersReducedMotion &&
        !isCoarsePointer
    ) {

        window.addEventListener(
            "mousemove",
            (event) => {

                const x =
                    (
                        event.clientX /
                        window.innerWidth -
                        0.5
                    ) * 2;


                const y =
                    (
                        event.clientY /
                        window.innerHeight -
                        0.5
                    ) * 2;


                heroImageWrapper.style.transform =
                    `translate(${x * 8}px, ${y * 8}px)`;
            },
            {
                passive: true
            }
        );


        heroVisual.addEventListener(
            "mouseleave",
            () => {

                heroImageWrapper.style.transform =
                    "";
            }
        );
    }


    /* =========================================
       HERO MOUSE GLOW
    ========================================= */

    const hero =
        document.querySelector(
            ".hero"
        );


    if (
        hero &&
        !prefersReducedMotion &&
        !isCoarsePointer
    ) {

        hero.addEventListener(
            "mousemove",
            (event) => {

                const rect =
                    hero.getBoundingClientRect();


                hero.style.setProperty(
                    "--mouse-x",
                    `${event.clientX - rect.left}px`
                );


                hero.style.setProperty(
                    "--mouse-y",
                    `${event.clientY - rect.top}px`
                );
            }
        );
    }


    /* =========================================
       RESIZE FIX
    ========================================= */

    window.addEventListener(
        "resize",
        () => {

            updateActiveNav();
            updateScrollProgress(
                window.scrollY
            );
        }
    );


    /* =========================================
       PAGE LOADED
    ========================================= */

    requestAnimationFrame(() => {

        document.body.classList.add(
            "loaded"
        );
    });

});