document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("has-js");

    const header = document.querySelector(".site-header");
    const navToggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");

    const closeMenu = () => {
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Abrir menú");
        navLinks.classList.remove("is-open");
    };

    navToggle.addEventListener("click", () => {
        const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
        navToggle.setAttribute("aria-expanded", String(!isExpanded));
        navToggle.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
        navLinks.classList.toggle("is-open", !isExpanded);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
            closeMenu();
            navToggle.focus();
        }
    });

    const updateHeader = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    const navAnchors = [...navLinks.querySelectorAll('a[href^="#"]')];
    const sections = [...document.querySelectorAll("main section[id]")];
    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                navAnchors.forEach((anchor) => {
                    if (anchor.hash === `#${entry.target.id}`) {
                        anchor.setAttribute("aria-current", "location");
                    } else {
                        anchor.removeAttribute("aria-current");
                    }
                });
            });
        }, { rootMargin: "-30% 0px -60% 0px" });

        sections.forEach((section) => sectionObserver.observe(section));
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion && "IntersectionObserver" in window) {
        const revealElements = document.querySelectorAll(
            ".service-card, .labs-board, .about-detail, .contact-form"
        );
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12 });

        revealElements.forEach((element) => {
            element.classList.add("js-reveal");
            revealObserver.observe(element);
        });
    }

    const contactForm = document.querySelector("#contact-form");
    const formNote = document.querySelector("#form-note");
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!contactForm.reportValidity()) return;

        const formData = new FormData(contactForm);
        const name = formData.get("name").toString().trim();
        const email = formData.get("email").toString().trim();
        const service = formData.get("service").toString();
        const project = formData.get("project").toString().trim();
        const subject = `Consulta FAZZE: ${service}`;
        const body = [
            `Nombre: ${name}`,
            `Correo: ${email}`,
            `Tipo de servicio: ${service}`,
            "",
            "Descripción del proyecto:",
            project
        ].join("\n");
        const mailto = `mailto:developer@fazzecreativa.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        formNote.textContent = "Se abrirá tu aplicación de correo con el mensaje preparado. Revísalo y envíalo allí; el sitio no lo envía por ti.";
        window.location.href = mailto;
    });
});
