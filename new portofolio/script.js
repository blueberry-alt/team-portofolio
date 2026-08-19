/* =========================================================
   REJINA NAPIT — INTERACTIVE PORTFOLIO
   SCRIPT.JS — PART 1

   This file uses JavaScript DOM manipulation to make
   the portfolio dynamic and interactive.
========================================================= */


/* =========================================================
   1. WAIT FOR THE HTML DOCUMENT TO LOAD
========================================================= */

/*
   DOMContentLoaded means:

   "Wait until the HTML has been loaded before trying
   to find or change HTML elements."

   This prevents JavaScript from trying to manipulate
   elements that don't exist yet.
*/

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       2. SELECT HTML ELEMENTS
    ===================================================== */

    /*
       querySelector() finds the FIRST element that matches
       a CSS selector.

       Example:

       document.querySelector(".header")

       means:

       Find the element whose class is "header".
    */

    const body =
        document.body;

    const header =
        document.querySelector(".header");

    const themeToggle =
        document.querySelector(".theme-toggle");

    const menuToggle =
        document.querySelector(".menu-toggle");

    const navLinks =
        document.querySelector(".nav-links");

    const navLinkItems =
        document.querySelectorAll(".nav-link");

    const scrollTopButton =
        document.querySelector(".scroll-top");

    const loader =
        document.querySelector(".loader");

    const cursorDot =
        document.querySelector(".cursor-dot");

    const cursorRing =
        document.querySelector(".cursor-ring");


    /* =====================================================
       3. PAGE LOADER
    ===================================================== */

    /*
       The loader is shown while the website loads.

       After the page finishes loading, JavaScript adds
       the "hidden" class.

       CSS then changes:

       .loader
       →
       .loader.hidden

       This is DOM manipulation because JavaScript is
       changing the HTML element's class.
    */

    window.addEventListener("load", () => {

        if (loader) {

            setTimeout(() => {

                loader.classList.add("hidden");

            }, 700);

        }

    });


    /* =====================================================
       4. MOBILE MENU
    ===================================================== */

    /*
       When the hamburger button is clicked:

       navLinks.classList.toggle("open");

       If "open" doesn't exist → add it.

       If "open" already exists → remove it.

       This is one of the easiest examples of
       DOM manipulation.
    */

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            navLinks.classList.toggle("open");


            /*
               Change the hamburger icon.

               Find the <i> inside the button.
            */

            const icon =
                menuToggle.querySelector("i");


            if (navLinks.classList.contains("open")) {

                icon.classList.remove("fa-bars");

                icon.classList.add("fa-xmark");

            } else {

                icon.classList.remove("fa-xmark");

                icon.classList.add("fa-bars");

            }

        });

    }


    /* =====================================================
       5. CLOSE MOBILE MENU AFTER CLICKING A LINK
    ===================================================== */

    /*
       querySelectorAll() selects MULTIPLE elements.

       navLinkItems contains all navigation links.

       forEach() lets us perform an action on every link.
    */

    navLinkItems.forEach((link) => {

        link.addEventListener("click", () => {

            if (navLinks) {

                navLinks.classList.remove("open");

            }


            if (menuToggle) {

                const icon =
                    menuToggle.querySelector("i");

                if (icon) {

                    icon.classList.remove("fa-xmark");

                    icon.classList.add("fa-bars");

                }

            }

        });

    });


    /* =====================================================
       6. DARK MODE
    ===================================================== */

    /*
       When the theme button is clicked:

       body.classList.toggle("dark");

       This adds/removes:

       <body class="dark">

       Our CSS already contains:

       body.dark {
           --pink: ...
           --text: ...
       }

       So changing ONE class changes the entire theme.
    */

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            body.classList.toggle("dark");


            /*
               Find the Font Awesome icon inside
               the theme button.
            */

            const icon =
                themeToggle.querySelector("i");


            if (
                body.classList.contains("dark")
            ) {

                /*
                   Change moon → sun
                */

                icon.classList.remove("fa-moon");

                icon.classList.add("fa-sun");

            } else {

                /*
                   Change sun → moon
                */

                icon.classList.remove("fa-sun");

                icon.classList.add("fa-moon");

            }


            /*
               Save the user's choice.

               localStorage allows the browser to remember
               the selected theme.
            */

            localStorage.setItem(
                "portfolioTheme",
                body.classList.contains("dark")
                    ? "dark"
                    : "light"
            );

        });

    }


    /* =====================================================
       7. REMEMBER DARK MODE
    ===================================================== */

    /*
       When the user refreshes the page, check whether
       they previously selected dark mode.
    */

    const savedTheme =
        localStorage.getItem("portfolioTheme");


    if (savedTheme === "dark") {

        body.classList.add("dark");


        if (themeToggle) {

            const icon =
                themeToggle.querySelector("i");

            if (icon) {

                icon.classList.remove("fa-moon");

                icon.classList.add("fa-sun");

            }

        }

    }


    /* =====================================================
       8. HEADER CHANGES WHEN SCROLLING
    ===================================================== */

    /*
       window.scrollY tells us how far the user has
       scrolled vertically.

       Example:

       scrollY = 0
       → user is at the top.

       scrollY = 500
       → user has scrolled 500 pixels.
    */

    window.addEventListener("scroll", () => {

        if (!header) return;


        if (window.scrollY > 50) {

            /*
               Add the "scrolled" class.
            */

            header.classList.add("scrolled");

        } else {

            /*
               Remove the "scrolled" class.
            */

            header.classList.remove("scrolled");

        }

    });


    /* =====================================================
       9. SCROLL TO TOP BUTTON
    ===================================================== */

    window.addEventListener("scroll", () => {

        if (!scrollTopButton) return;


        if (window.scrollY > 500) {

            scrollTopButton.classList.add("visible");

        } else {

            scrollTopButton.classList.remove("visible");

        }

    });


    /*
       When the button is clicked, smoothly return
       to the top of the website.
    */

    if (scrollTopButton) {

        scrollTopButton.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }


    /* =====================================================
       10. CUSTOM CURSOR
    ===================================================== */

    /*
       This makes the little pink cursor circle follow
       the user's mouse.

       mousemove gives us:

       event.clientX → mouse X position

       event.clientY → mouse Y position
    */

    document.addEventListener(
        "mousemove",
        (event) => {

            if (!cursorDot || !cursorRing) return;


            cursorDot.style.left =
                `${event.clientX}px`;

            cursorDot.style.top =
                `${event.clientY}px`;


            /*
               The ring moves slightly slower, creating
               a smooth floating cursor effect.
            */

            cursorRing.animate(

                {

                    left:
                        `${event.clientX}px`,

                    top:
                        `${event.clientY}px`

                },

                {

                    duration: 400,

                    fill: "forwards"

                }

            );

        }
    );


    /* =====================================================
       11. CURSOR HOVER EFFECT
    ===================================================== */

    /*
       Select elements that should react when the mouse
       moves over them.
    */

    const interactiveElements =
        document.querySelectorAll(
            "a, button, .project-card, input, textarea"
        );


    interactiveElements.forEach((element) => {


        element.addEventListener(
            "mouseenter",
            () => {

                if (cursorRing) {

                    cursorRing.classList.add("hover");

                }

            }
        );


        element.addEventListener(
            "mouseleave",
            () => {

                if (cursorRing) {

                    cursorRing.classList.remove("hover");

                }

            }
        );

    });


    /* =====================================================
       12. SCROLL REVEAL
    ===================================================== */

    /*
       IntersectionObserver watches elements.

       When an element enters the screen,
       JavaScript adds:

       class="show"

       CSS then animates it into view.
    */

    const revealElements =
        document.querySelectorAll(".reveal");


    const revealObserver =
        new IntersectionObserver(

            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        /*
                           Once shown, we don't need to
                           observe it anymore.
                        */

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {

                threshold: 0.15

            }

        );


    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });


    /* =====================================================
       13. ACTIVE NAVIGATION LINK
    ===================================================== */

    /*
       Find every section that has an ID.

       Example:

       #home
       #about
       #projects
       #skills
       #contact
    */

    const sections =
        document.querySelectorAll(
            "section[id]"
        );


    const sectionObserver =
        new IntersectionObserver(

            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        const currentSection =
                            entry.target.id;


                        navLinkItems.forEach(
                            (link) => {

                                link.classList.remove(
                                    "active"
                                );


                                /*
                                   Check which link points
                                   to the current section.
                                */

                                if (
                                    link.getAttribute(
                                        "href"
                                    ) ===
                                    `#${currentSection}`
                                ) {

                                    link.classList.add(
                                        "active"
                                    );

                                }

                            }
                        );

                    }

                });

            },

            {

                threshold: 0.4

            }

        );


    sections.forEach((section) => {

        sectionObserver.observe(section);

    });


});
/* =========================================================
   REJINA NAPIT — INTERACTIVE PORTFOLIO
   SCRIPT.JS — PART 2
========================================================= */


/* =========================================================
   14. PROJECT FILTERING
========================================================= */

/*
   The project filter allows the user to select:

   ALL
   WEB
   PYTHON
   JAVA
   IOT

   Instead of reloading the page, JavaScript changes
   which project cards are visible.

   THIS IS DOM MANIPULATION.
*/


const filterButtons =
    document.querySelectorAll(".filter-btn");

const projectCards =
    document.querySelectorAll(".project-card");


filterButtons.forEach((button) => {

    button.addEventListener("click", () => {


        /* -----------------------------------------------
           Remove "active" from every filter button
        ------------------------------------------------ */

        filterButtons.forEach((btn) => {

            btn.classList.remove("active");

        });


        /* -----------------------------------------------
           Make the clicked button active
        ------------------------------------------------ */

        button.classList.add("active");


        /*
           Read the category from the button.

           Example:

           data-filter="python"

           becomes:

           "python"
        */

        const selectedFilter =
            button.dataset.filter;


        /* -----------------------------------------------
           Show / hide project cards
        ------------------------------------------------ */

        projectCards.forEach((card) => {

            const category =
                card.dataset.category;


            /*
               If the user selected "all",
               show every project.

               Otherwise only show cards whose
               category matches.
            */

            if (
                selectedFilter === "all" ||
                category === selectedFilter
            ) {

                card.classList.remove("hidden");


                /*
                   Small animation when the project
                   becomes visible.
                */

                card.animate(

                    [

                        {
                            opacity: 0,
                            transform:
                                "translateY(20px)"
                        },

                        {
                            opacity: 1,
                            transform:
                                "translateY(0)"
                        }

                    ],

                    {

                        duration: 400,

                        easing: "ease"

                    }

                );

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


/* =========================================================
   15. PROJECT DATA
========================================================= */

/*
   Instead of writing the popup content separately
   inside every project card, we store the information
   in JavaScript.

   When the user clicks a project, JavaScript will take
   the appropriate information and insert it into the DOM.

   This is a strong example of dynamic DOM manipulation.
*/


const projectData = {

    portfolio: {

        title: "Personal Portfolio",

        icon: "fa-solid fa-code",

        description:
            "A responsive personal portfolio created to showcase my web development skills, projects, education and experience. The website focuses on clean design, accessibility and responsive layouts.",

        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Responsive Design"
        ],

        features: [
            "Responsive layout for different screen sizes",
            "Semantic HTML5 structure",
            "Interactive navigation",
            "Animated sections",
            "Accessible form elements"
        ]

    },


    medstore: {

        title: "MedStore Inventory",

        icon: "fa-solid fa-pills",

        description:
            "A Python-based medicine inventory and billing system designed to manage stock, process sales and automatically generate invoices.",

        technologies: [
            "Python",
            "File Handling",
            "Dictionaries",
            "Functions"
        ],

        features: [
            "Medicine inventory management",
            "Tablet and strip sales",
            "Automatic stock updates",
            "Discount calculation",
            "Invoice generation"
        ]

    },


    ai: {

        title: "AI Subscription Manager",

        icon: "fa-solid fa-robot",

        description:
            "A Java Swing application that manages different AI subscription plans using object-oriented programming concepts such as inheritance, polymorphism and abstraction.",

        technologies: [
            "Java",
            "Swing GUI",
            "OOP",
            "File Handling"
        ],

        features: [
            "Personal subscription plans",
            "Professional subscription plans",
            "Member management",
            "Prompt token calculation",
            "Save and load functionality"
        ]

    },


    streetlight: {

        title: "Smart Street Light",

        icon: "fa-solid fa-lightbulb",

        description:
            "An IoT-based adaptive streetlight concept using sensors and a microcontroller to respond to environmental conditions and movement.",

        technologies: [
            "ESP32",
            "PIR Sensor",
            "LDR",
            "Ultrasonic",
            "MQ135"
        ],

        features: [
            "Automatic light control",
            "Motion detection",
            "Light intensity detection",
            "Environmental sensing",
            "LCD information display"
        ]

    }

};


/* =========================================================
   16. PROJECT MODAL ELEMENTS
========================================================= */


const modal =
    document.querySelector(".modal");

const modalClose =
    document.querySelector(".modal-close");

const modalOverlay =
    document.querySelector(".modal-overlay");

const modalIcon =
    document.querySelector(".modal-icon");

const modalTitle =
    document.querySelector("#modalTitle");

const modalBody =
    document.querySelector("#modalBody");


/* =========================================================
   17. OPEN PROJECT MODAL
========================================================= */

/*
   Find every "Open Project" button.

   Each button should have:

   data-project="portfolio"

   or:

   data-project="medstore"

   etc.
*/


const projectOpenButtons =
    document.querySelectorAll(".project-open");


projectOpenButtons.forEach((button) => {

    button.addEventListener("click", () => {


        /*
           Get the project name from
           data-project.
        */

        const projectName =
            button.dataset.project;


        /*
           Find the matching project inside
           our projectData object.
        */

        const project =
            projectData[projectName];


        /*
           If no matching project exists,
           stop the function.
        */

        if (!project) return;


        /* -----------------------------------------------
           Insert project icon
        ------------------------------------------------ */

        modalIcon.innerHTML =
            `<i class="${project.icon}"></i>`;


        /* -----------------------------------------------
           Insert project title
        ------------------------------------------------ */

        modalTitle.textContent =
            project.title;


        /* -----------------------------------------------
           Dynamically create the description
        ------------------------------------------------ */

        modalBody.innerHTML = `

            <p>
                ${project.description}
            </p>


            <div class="modal-tech">

                ${project.technologies
                    .map((technology) => {

                        return `
                            <span>
                                ${technology}
                            </span>
                        `;

                    })
                    .join("")}

            </div>


            <div class="modal-feature-list">

                ${project.features
                    .map((feature) => {

                        return `
                            <div>

                                <i class="fa-solid fa-check"></i>

                                <span>
                                    ${feature}
                                </span>

                            </div>
                        `;

                    })
                    .join("")}

            </div>

        `;


        /*
           Add "active" to the modal.

           CSS then makes it visible.
        */

        modal.classList.add("active");


        /*
           Prevent the page behind the modal
           from scrolling.
        */

        document.body.classList.add("no-scroll");

    });

});


/* =========================================================
   18. CLOSE PROJECT MODAL
========================================================= */


function closeModal() {

    if (!modal) return;


    modal.classList.remove("active");


    document.body.classList.remove("no-scroll");

}


/*
   Close using the X button.
*/

if (modalClose) {

    modalClose.addEventListener(
        "click",
        closeModal
    );

}


/*
   Close when clicking outside the popup.
*/

if (modalOverlay) {

    modalOverlay.addEventListener(
        "click",
        closeModal
    );

}


/*
   Close when pressing ESC.
*/

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape" &&
            modal &&
            modal.classList.contains("active")
        ) {

            closeModal();

        }

    }
);


/* =========================================================
   19. ANIMATED STATISTICS
========================================================= */

/*
   These are the numbers in the About section.

   Example:

   4+
   6+
   10+

   JavaScript will animate them from 0 to their
   final number when they become visible.
*/


const statNumbers =
    document.querySelectorAll(".stat-number");


function animateCounter(element) {

    /*
       Get the final number from data-target.

       Example:

       data-target="4"
    */

    const target =
        Number(element.dataset.target);


    let current = 0;


    /*
       The speed controls how quickly the number
       increases.
    */

    const duration = 1200;


    const startTime =
        performance.now();


    function updateCounter(currentTime) {

        const elapsed =
            currentTime - startTime;


        const progress =
            Math.min(
                elapsed / duration,
                1
            );


        /*
           Ease-out effect.

           Starts fast and finishes smoothly.
        */

        const easedProgress =
            1 -
            Math.pow(
                1 - progress,
                3
            );


        current =
            Math.floor(
                easedProgress * target
            );


        element.textContent =
            current;


        if (progress < 1) {

            requestAnimationFrame(
                updateCounter
            );

        } else {

            element.textContent =
                target;

        }

    }


    requestAnimationFrame(
        updateCounter
    );

}


/* =========================================================
   20. OBSERVE STATISTICS
========================================================= */


const statsSection =
    document.querySelector(".about-stats");


if (statsSection) {

    const statsObserver =
        new IntersectionObserver(

            (entries, observer) => {

                entries.forEach((entry) => {

                    if (
                        entry.isIntersecting
                    ) {


                        statNumbers.forEach(
                            (number) => {

                                /*
                                   Prevent the counter from
                                   running more than once.
                                */

                                if (
                                    number.dataset.animated !==
                                    "true"
                                ) {

                                    number.dataset.animated =
                                        "true";


                                    animateCounter(
                                        number
                                    );

                                }

                            }
                        );


                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {

                threshold: 0.5

            }

        );


    statsObserver.observe(
        statsSection
    );

}


/* =========================================================
   21. ANIMATED SKILL BARS
========================================================= */

/*
   The HTML skill bar should contain something like:

   <span data-width="90%"></span>

   JavaScript reads "90%" and changes the width
   dynamically.
*/


const skillBars =
    document.querySelectorAll(
        ".skill-bar span"
    );


const skillsSection =
    document.querySelector(".skills-list");


if (skillsSection) {

    const skillsObserver =
        new IntersectionObserver(

            (entries, observer) => {

                entries.forEach((entry) => {

                    if (
                        entry.isIntersecting
                    ) {


                        skillBars.forEach(
                            (bar) => {

                                const width =
                                    bar.dataset.width;


                                if (width) {

                                    bar.style.width =
                                        width;

                                }

                            }
                        );


                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {

                threshold: 0.3

            }

        );


    skillsObserver.observe(
        skillsSection
    );

}


/* =========================================================
   22. MAGNETIC BUTTON EFFECT
========================================================= */

/*
   This gives buttons a subtle movement toward
   the user's mouse.

   It creates the kind of interactive feeling
   commonly seen on modern company websites.
*/


const magneticButtons =
    document.querySelectorAll(
        ".btn-primary, .project-open"
    );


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
                `translate(
                    ${x * 0.12}px,
                    ${y * 0.12}px
                )`;

        }
    );


    button.addEventListener(
        "mouseleave",
        () => {

            button.style.transform =
                "translate(0, 0)";

        }
    );

});


/* =========================================================
   23. CONTACT FORM VALIDATION
========================================================= */

/*
   Instead of allowing the browser to simply submit
   the form, JavaScript checks the user's input.

   This is another example of DOM manipulation because
   JavaScript changes error messages and CSS classes.
*/


const contactForm =
    document.querySelector(".contact-form");


const formStatus =
    document.querySelector(".form-status");


if (contactForm) {


    contactForm.addEventListener(
        "submit",
        (event) => {


            /*
               Prevent the page from refreshing.
            */

            event.preventDefault();


            /*
               Find form fields.
            */

            const nameInput =
                document.querySelector("#name");

            const emailInput =
                document.querySelector("#email");

            const messageInput =
                document.querySelector("#message");


            let valid = true;


            /* -------------------------------------------
               Clear previous errors
            -------------------------------------------- */

            document
                .querySelectorAll(".form-group")
                .forEach((group) => {

                    group.classList.remove(
                        "error",
                        "success"
                    );

                });


            if (formStatus) {

                formStatus.textContent = "";

                formStatus.className =
                    "form-status";

            }


            /* =================================================
               NAME VALIDATION
            ================================================= */

            if (
                !nameInput ||
                nameInput.value.trim() === ""
            ) {

                showFormError(
                    nameInput,
                    "Please enter your name."
                );

                valid = false;

            } else {

                markFormSuccess(
                    nameInput
                );

            }


            /* =================================================
               EMAIL VALIDATION
            ================================================= */

            if (
                !emailInput ||
                !isValidEmail(
                    emailInput.value.trim()
                )
            ) {

                showFormError(
                    emailInput,
                    "Please enter a valid email."
                );

                valid = false;

            } else {

                markFormSuccess(
                    emailInput
                );

            }


            /* =================================================
               MESSAGE VALIDATION
            ================================================= */

            if (
                !messageInput ||
                messageInput.value.trim().length < 10
            ) {

                showFormError(
                    messageInput,
                    "Message must contain at least 10 characters."
                );

                valid = false;

            } else {

                markFormSuccess(
                    messageInput
                );

            }


            /* =================================================
               SUCCESS
            ================================================= */

            if (valid) {

                if (formStatus) {

                    formStatus.textContent =
                        "Message ready to send! 💗";

                    formStatus.classList.add(
                        "success"
                    );

                }


                /*
                   Reset the form after successful
                   validation.
                */

                contactForm.reset();


                /*
                   Remove success borders shortly
                   after resetting.
                */

                setTimeout(() => {

                    document
                        .querySelectorAll(
                            ".form-group"
                        )
                        .forEach((group) => {

                            group.classList.remove(
                                "success"
                            );

                        });

                }, 1500);

            } else {

                if (formStatus) {

                    formStatus.textContent =
                        "Please correct the highlighted fields.";

                    formStatus.classList.add(
                        "error"
                    );

                }

            }

        }
    );

}


/* =========================================================
   24. EMAIL VALIDATION FUNCTION
========================================================= */


function isValidEmail(email) {

    /*
       Basic email pattern.

       Example of valid:

       example@gmail.com

       Example of invalid:

       example
    */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    return emailPattern.test(email);

}


/* =========================================================
   25. SHOW FORM ERROR
========================================================= */


function showFormError(
    input,
    message
) {

    if (!input) return;


    /*
       Find the parent .form-group.
    */

    const group =
        input.closest(".form-group");


    if (!group) return;


    /*
       Add the error class.

       CSS changes the border color.
    */

    group.classList.add("error");


    /*
       Find the error message element.
    */

    const error =
        group.querySelector(
            ".error-message"
        );


    if (error) {

        error.textContent =
            message;

    }

}


/* =========================================================
   26. MARK FORM FIELD SUCCESS
========================================================= */


function markFormSuccess(input) {

    if (!input) return;


    const group =
        input.closest(".form-group");


    if (!group) return;


    group.classList.add(
        "success"
    );


    const error =
        group.querySelector(
            ".error-message"
        );


    if (error) {

        error.textContent = "";

    }

}


/* =========================================================
   27. 3D TILT EFFECT ON PROJECT CARDS
========================================================= */

/*
   When the mouse moves over a project card,
   the card slightly tilts toward the mouse.

   This creates a modern interactive card effect.
*/


projectCards.forEach((card) => {


    card.addEventListener(
        "mousemove",
        (event) => {


            /*
               Don't use this effect on mobile-sized
               screens.
            */

            if (
                window.innerWidth <= 700
            ) return;


            const rect =
                card.getBoundingClientRect();


            const x =
                event.clientX -
                rect.left;


            const y =
                event.clientY -
                rect.top;


            const centerX =
                rect.width / 2;


            const centerY =
                rect.height / 2;


            const rotateX =
                (y - centerY) / 20;


            const rotateY =
                (centerX - x) / 20;


            card.style.transform =
                `perspective(800px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-8px)`;

        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "";

        }
    );

});


/* =========================================================
   28. DYNAMIC TYPING EFFECT
========================================================= */

/*
   This creates the typing animation in the hero.

   Example:

   Web Developer
   →
   Designer
   →
   Programmer
   →
   Student
*/


const typingElement =
    document.querySelector(
        ".typing-text"
    );


const typingWords = [

    "Web Developer",

    "Designer",

    "Programmer",

    "Creative Student"

];


let wordIndex = 0;

let characterIndex = 0;

let deleting = false;


/*
   Only start the effect if the HTML element exists.
*/

if (typingElement) {

    function typeEffect() {


        const currentWord =
            typingWords[wordIndex];


        /*
           If we are typing:
           increase character count.

           If deleting:
           decrease character count.
        */

        if (!deleting) {

            characterIndex++;

        } else {

            characterIndex--;

        }


        /*
           Update the actual HTML text.

           THIS IS DOM MANIPULATION.

           JavaScript is changing the text
           displayed inside an HTML element.
        */

        typingElement.textContent =
            currentWord.substring(
                0,
                characterIndex
            );


        let speed =
            deleting
                ? 55
                : 100;


        /*
           When the complete word is visible,
           wait before deleting.
        */

        if (
            !deleting &&
            characterIndex ===
            currentWord.length
        ) {

            speed = 1300;

            deleting = true;

        }


        /*
           When the word has been completely deleted,
           move to the next word.
        */

        if (
            deleting &&
            characterIndex === 0
        ) {

            deleting = false;

            wordIndex++;

            if (
                wordIndex >=
                typingWords.length
            ) {

                wordIndex = 0;

            }

            speed = 400;

        }


        setTimeout(
            typeEffect,
            speed
        );

    }


    typeEffect();

}


/* =========================================================
   29. PARALLAX EFFECT FOR BACKGROUND ORBS
========================================================= */

/*
   The background decorations move slightly when
   the user scrolls.

   This makes the page feel more alive.
*/


const orbOne =
    document.querySelector(".orb-one");


const orbTwo =
    document.querySelector(".orb-two");


window.addEventListener(
    "scroll",
    () => {


        const scrollPosition =
            window.scrollY;


        if (orbOne) {

            orbOne.style.transform =
                `translate(
                    ${scrollPosition * 0.04}px,
                    ${scrollPosition * 0.08}px
                )`;

        }


        if (orbTwo) {

            orbTwo.style.transform =
                `translate(
                    ${scrollPosition * -0.03}px,
                    ${scrollPosition * -0.06}px
                )`;

        }

    }
);


/* =========================================================
   30. CONSOLE MESSAGE
========================================================= */

/*
   This isn't required for the portfolio itself,
   but it's a nice little developer touch.

   Open Inspect → Console to see it.
*/


console.log(
    "%c💗 Welcome to Rejina's Portfolio!",
    "font-size: 18px; font-weight: bold;"
);


console.log(
    "Interactive features loaded successfully."
);