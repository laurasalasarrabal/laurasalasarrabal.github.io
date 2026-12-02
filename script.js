
/* =========================================
   SYS.PORTFOLIO — INTERACTIVE ENGINE
   Systems · Networking · Cloud · Security
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    const projects = window.PROJECTS || [];
    const categories = window.CATEGORIES || {};

    let activeCategory = "all";
    let searchQuery = "";
    let sortMode = "default";

    const $ = (selector) => document.querySelector(selector);
    const $$ = (selector) => [...document.querySelectorAll(selector)];

    const grid = $("#projects-grid") || $(".projects-grid");
    const search = $("#project-search") || $(".search-box input");
    const sort = $("#project-sort") || $(".project-results select");
    const counter = $("#project-count") || $("#results-count");
    const emptyState = $("#empty-state") || $(".empty-state");
    const modal = $("#project-modal") || $(".project-modal");
    const modalContent = $("#modal-content");
    const themeToggle = $("#theme-toggle");
    const menuToggle = $("#menu-toggle") || $(".menu-toggle");
    const navigation = $("#nav-links") || $(".nav-links");
    const backToTop = $("#back-to-top") || $(".back-to-top");

    /* 01. ICON SYSTEM */

    function refreshIcons() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }

    /* 02. SAFE TEXT */

    function escapeHTML(value) {
        const element = document.createElement("div");
        element.textContent = String(value ?? "");
        return element.innerHTML;
    }

    function normalize(value) {
        return String(value ?? "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase();
    }

    function safeURL(value) {
        try {
            const url = new URL(value);
            return url.protocol === "https:" ? url.href : null;
        } catch {
            return null;
        }
    }

    /* 03. DARK AND LIGHT MODE */

    function applyTheme(theme) {

        document.documentElement.dataset.theme = theme;

        if (themeToggle) {
            themeToggle.innerHTML = theme === "dark"
                ? '<i data-lucide="sun"></i>'
                : '<i data-lucide="moon"></i>';

            themeToggle.setAttribute(
                "aria-label",
                theme === "dark"
                    ? "Activar modo claro"
                    : "Activar modo oscuro"
            );
        }

        try {
            localStorage.setItem("portfolio-theme", theme);
        } catch {}

        refreshIcons();
    }

    let savedTheme = "dark";

    try {
        savedTheme = localStorage.getItem("portfolio-theme") || "dark";
    } catch {}

    applyTheme(savedTheme === "light" ? "light" : "dark");

    themeToggle?.addEventListener("click", () => {
        const current = document.documentElement.dataset.theme;
        applyTheme(current === "dark" ? "light" : "dark");
    });

    /* 04. PROJECT CARD GENERATOR */

    function createProjectCard(project, index) {

        const category = categories[project.category] || {};

        const card = document.createElement("article");

        card.className = "project-card";
        card.dataset.category = project.category;
        card.style.animationDelay = `${Math.min(index, 10) * 45}ms`;

        const tags = project.technologies
            .map(technology => `<span>${escapeHTML(technology)}</span>`)
            .join("");

        card.innerHTML = `
            <div class="project-card-header">

                <div class="project-icon">
                    <i data-lucide="${escapeHTML(project.icon || "folder")}"></i>
                </div>

                <span class="project-code">
                    ${escapeHTML(project.id)}
                </span>

            </div>

            <span class="project-category">
                ${escapeHTML(category.label || project.category)}
            </span>

            <h3>${escapeHTML(project.title)}</h3>

            <p>${escapeHTML(project.description)}</p>

            <div class="project-tags">
                ${tags}
            </div>

            <div class="project-card-footer">

                <button class="project-detail-button" type="button">
                    Ver proyecto
                    <i data-lucide="arrow-up-right"></i>
                </button>

            </div>
        `;

        card.querySelector("button").addEventListener("click", () => {
            openProject(project);
        });

        return card;
    }

    /* 05. SEARCH ENGINE */

    function getFilteredProjects() {

        const query = normalize(searchQuery);

        let filtered = projects.filter(project => {

            const matchesCategory =
                activeCategory === "all" ||
                project.category === activeCategory;

            const searchable = normalize([
                project.id,
                project.title,
                project.description,
                project.category,
                categories[project.category]?.label,
                ...project.technologies,
                ...project.objectives
            ].join(" "));

            return matchesCategory && searchable.includes(query);
        });

        if (["az", "name", "title", "alphabetical"].includes(sortMode)) {
            filtered.sort((a, b) =>
                a.title.localeCompare(b.title, "es")
            );
        }

        if (["za", "name-desc"].includes(sortMode)) {
            filtered.sort((a, b) =>
                b.title.localeCompare(a.title, "es")
            );
        }

        if (["featured", "recommended"].includes(sortMode)) {
            filtered.sort((a, b) =>
                Number(Boolean(b.featured)) -
                Number(Boolean(a.featured))
            );
        }

        if (["newest", "recent", "desc"].includes(sortMode)) {
            filtered.reverse();
        }

        return filtered;
    }

    /* 06. RENDER PROJECTS */

    function renderProjects() {

        if (!grid) return;

        const filtered = getFilteredProjects();

        grid.replaceChildren();

        filtered.forEach((project, index) => {
            grid.appendChild(createProjectCard(project, index));
        });

        if (counter) {
            counter.textContent =
                `${filtered.length} de ${projects.length} proyectos`;
        }

        if (emptyState) {
            emptyState.hidden = filtered.length !== 0;
        }

        grid.hidden = filtered.length === 0;

        refreshIcons();
    }

    search?.addEventListener("input", event => {
        searchQuery = event.target.value.trim();
        renderProjects();
    });

    sort?.addEventListener("change", event => {
        sortMode = event.target.value;
        renderProjects();
    });

    /* 07. CATEGORY FILTERS */

    function setCategory(category, scroll = false) {

        if (category !== "all" && !categories[category]) {
            return;
        }

        activeCategory = category;

        $$(".filter-button").forEach(button => {

            const value =
                button.dataset.filter ||
                button.dataset.category;

            const selected = value === category;

            button.classList.toggle("active", selected);
            button.setAttribute("aria-pressed", String(selected));
        });

        renderProjects();

        if (scroll) {
            ($("#projects") || grid)?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }

    $$(".filter-button").forEach(button => {

        button.addEventListener("click", () => {

            setCategory(
                button.dataset.filter ||
                button.dataset.category ||
                "all"
            );
        });
    });

    $$(".category-card").forEach(card => {

        card.addEventListener("click", event => {

            const category =
                card.dataset.category ||
                card.dataset.filter ||
                card.className.match(
                    /category-(security|cloud|systems|docs|web|automation)/
                )?.[1];

            if (!category) return;

            event.preventDefault();

            searchQuery = "";

            if (search) search.value = "";

            setCategory(
                category === "docs" ? "documentation" : category,
                true
            );
        });
    });

    /* 08. RESET FILTERS */

    function resetFilters() {

        searchQuery = "";
        sortMode = "default";

        if (search) search.value = "";
        if (sort) sort.selectedIndex = 0;

        setCategory("all");
    }

    $$("#reset-filters, #clear-filters, #reset-search")
        .forEach(button => {
            button.addEventListener("click", resetFilters);
        });

    emptyState?.querySelector("button")
        ?.addEventListener("click", resetFilters);

    /* 09. PROJECT DETAILS */

    function openProject(project) {

        if (!modal || !modalContent) return;

        const category = categories[project.category] || {};

        const objectives = project.objectives
            .map(objective => `<li>${escapeHTML(objective)}</li>`)
            .join("");

        const technologies = project.technologies
            .map(technology => `<span>${escapeHTML(technology)}</span>`)
            .join("");

        const githubURL = safeURL(project.github);
        const documentationURL = safeURL(project.documentation);

        const githubLink = githubURL ? `
            <a class="button button-primary"
               href="${escapeHTML(githubURL)}"
               target="_blank"
               rel="noopener noreferrer">
                <i data-lucide="github"></i>
                Ver repositorio
            </a>
        ` : "";

        const docsLink = documentationURL ? `
            <a class="button button-secondary"
               href="${escapeHTML(documentationURL)}"
               target="_blank"
               rel="noopener noreferrer">
                <i data-lucide="book-open"></i>
                Documentación
            </a>
        ` : "";

        modalContent.innerHTML = `

            <span class="section-number">
                ${escapeHTML(project.id)} /
                ${escapeHTML(category.label || project.category)}
            </span>

            <h2>${escapeHTML(project.title)}</h2>

            <p>${escapeHTML(project.description)}</p>

            <h3>Objetivos técnicos</h3>

            <ul>${objectives}</ul>

            <h3>Tecnologías utilizadas</h3>

            <div class="project-tags">
                ${technologies}
            </div>

            <h3>Resultado del proyecto</h3>

            <p>${escapeHTML(project.result)}</p>

            <div class="modal-actions">
                ${githubLink}
                ${docsLink}
            </div>

            ${!githubURL && !documentationURL
                ? "<p>Documentación pública pendiente de incorporación.</p>"
                : ""}
        `;

        refreshIcons();

        if (typeof modal.showModal === "function") {
            if (!modal.open) modal.showModal();
        } else {
            modal.hidden = false;
        }
    }

    function closeProject() {

        if (!modal) return;

        if (typeof modal.close === "function") {
            if (modal.open) modal.close();
        } else {
            modal.hidden = true;
        }
    }

    $$("#close-modal, #modal-close, .modal-close")
        .forEach(button => {
            button.addEventListener("click", closeProject);
        });

    modal?.addEventListener("click", event => {
        if (event.target === modal) closeProject();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeProject();
    });

    /* 10. MOBILE NAVIGATION */

    function closeMenu() {

        navigation?.classList.remove("open");

        menuToggle?.setAttribute("aria-expanded", "false");

        if (menuToggle) {
            menuToggle.innerHTML = '<i data-lucide="menu"></i>';
        }

        refreshIcons();
    }

    menuToggle?.addEventListener("click", () => {

        if (!navigation) return;

        const opened = navigation.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(opened)
        );

        menuToggle.innerHTML = opened
            ? '<i data-lucide="x"></i>'
            : '<i data-lucide="menu"></i>';

        refreshIcons();
    });

    $$(".nav-link").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {

        if (
            navigation?.classList.contains("open") &&
            !navigation.contains(event.target) &&
            !menuToggle?.contains(event.target)
        ) {
            closeMenu();
        }
    });

    /* 11. ACTIVE NAVIGATION SECTION */

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                $$(".nav-link").forEach(link => {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") ===
                        `#${entry.target.id}`
                    );
                });
            });

        }, {
            rootMargin: "-20% 0px -55% 0px",
            threshold: 0
        });

        $$("main section[id]").forEach(section => {
            observer.observe(section);
        });
    }

    /* 12. BACK TO TOP */

    function updateScrollButton() {

        if (backToTop) {
            backToTop.hidden = window.scrollY < 450;
        }
    }

    window.addEventListener(
        "scroll",
        updateScrollButton,
        { passive: true }
    );

    backToTop?.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    /* 13. DYNAMIC METRICS */

    const totalProjects =
        $("#total-projects") || $("#project-total");

    const totalCategories = $("#total-categories");

    const totalTechnologies = $("#total-technologies");

    const technologies = new Set(
        projects.flatMap(project => project.technologies)
    );

    if (totalProjects) {
        totalProjects.textContent = projects.length;
    }

    if (totalCategories) {
        totalCategories.textContent =
            Object.keys(categories).filter(key => key !== "all").length;
    }

    if (totalTechnologies) {
        totalTechnologies.textContent = technologies.size;
    }

    const year = $("#current-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    /* 14. INITIALIZATION */

    renderProjects();
    updateScrollButton();
    refreshIcons();

    console.info(
        "SYS.PORTFOLIO initialized successfully."
    );

    console.info(
        `${projects.length} technical projects loaded.`
    );

});
