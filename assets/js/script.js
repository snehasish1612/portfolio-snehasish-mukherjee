/* ------------------------------------------------------
   PORTFOLIO JS — Premium Version
------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {

    /* ------------------------------------------------------
       SMOOTH SCROLLING
    ------------------------------------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const targetID = this.getAttribute("href");
            const targetEl = document.querySelector(targetID);

            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
            }

            // Auto-close mobile menu
            const navCollapse = document.querySelector(".navbar-collapse");
            if (navCollapse.classList.contains("show")) {
                new bootstrap.Collapse(navCollapse).toggle();
            }
        });
    });


    /* ------------------------------------------------------
       NAVBAR ACTIVE LINK ON SCROLL
    ------------------------------------------------------- */
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    const updateActiveLink = () => {
        let activeSection = "";

        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 150 && rect.bottom >= 150) {
                activeSection = section.id;
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle(
                "active-link",
                link.getAttribute("href") === `#${activeSection}`
            );
        });
    };

    window.addEventListener("scroll", updateActiveLink);
    updateActiveLink(); // init


    /* ------------------------------------------------------
       NAVBAR TRANSPARENT TO GLASS ON SCROLL
    ------------------------------------------------------- */
    const navbar = document.querySelector(".navbar");

    const updateNavbar = () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    };

    window.addEventListener("scroll", updateNavbar);
    updateNavbar(); // init


    /* ------------------------------------------------------
       DARK / LIGHT MODE TOGGLE
    ------------------------------------------------------- */
    const themeToggle = document.getElementById("themeToggle");
    const savedTheme = localStorage.getItem("theme");

    const applyTheme = (theme) => {
        document.body.classList.remove("light-mode", "dark-mode");
        document.body.classList.add(`${theme}-mode`);

        themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
        localStorage.setItem("theme", theme);
    };

    // Apply saved theme on load
    applyTheme(savedTheme === "dark" ? "dark" : "light");

    themeToggle.addEventListener("click", () => {
        themeToggle.style.transform = "rotate(180deg)";
        setTimeout(() => (themeToggle.style.transform = "rotate(0deg)"), 300);

        const newTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
        applyTheme(newTheme);
    });


    /* ------------------------------------------------------
       ABOUT SECTION COLLAPSE
    ------------------------------------------------------- */
    const aboutToggle = document.querySelector(".about-toggle");
    const aboutContent = document.getElementById("about-content");
    const aboutArrow = document.getElementById("about-arrow");

    aboutToggle.addEventListener("click", () => {
        const isOpen = aboutContent.style.maxHeight && aboutContent.style.maxHeight !== "0px";

        if (isOpen) {
            aboutContent.style.maxHeight = "0px";
            aboutArrow.style.transform = "rotate(0deg)";
        } else {
            aboutContent.style.maxHeight = aboutContent.scrollHeight + "px";
            aboutArrow.style.transform = "rotate(180deg)";
        }
    });


    /* ------------------------------------------------------
       TYPEWRITER — CONTROLLED VERSION
    ------------------------------------------------------- */

    // NAME — show once
    document.getElementById("typing-name").textContent = "Snehasish Mukherjee";

    // TITLE — Loop with smooth deletion
    const titleWriter = new Typewriter('#typing-title', {
        loop: true,
        delay: 40,
        deleteSpeed: 30
    });

    titleWriter
        .typeString('Java Developer')
        .pauseFor(1500)
        .deleteAll()
        .typeString('Full-Stack Web Application Creator')
        .pauseFor(1500)
        .deleteAll()
        .typeString('Backend Engineer (Java, SQL)')
        .pauseFor(1500)
        .deleteAll()
        .start();
        

    // Description static
    document.getElementById("typing-desc").textContent =
        "Passionate about building robust and scalable Java-based backend systems and modern responsive frontend applications.";


    // Show/hide button on scroll
    window.onscroll = function () {
        let btn = document.getElementById("backToTopBtn");
        if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
            btn.style.display = "block";
        } else {
            btn.style.display = "none";
        }
    };

    // Smooth scroll to top
    document.getElementById("backToTopBtn").addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
