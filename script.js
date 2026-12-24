document.addEventListener("DOMContentLoaded", () => {

    /* ========== 1. VIEW ALL / SHOW LESS (stack) ========== */
    const viewAllBtn = document.getElementById("viewAllBtn");
    const stackMore = document.getElementById("stackMore");

    if (viewAllBtn && stackMore) {
        viewAllBtn.setAttribute("aria-expanded", "false");

        viewAllBtn.addEventListener("click", () => {
            const isHidden = stackMore.hidden;
            stackMore.hidden = !isHidden;
            viewAllBtn.textContent = isHidden ? "Show less" : "View all";
            viewAllBtn.setAttribute("aria-expanded", String(isHidden));
        });
    }

    /* ========== 2. HIGHLIGHT THE NAV LINK FOR THE SECTION IN VIEW ========== */
    const navLinks = document.querySelectorAll(".nav-links a");
    const sections = ["home", "certificates", "projects", "stack", "contact"]
        .map(id => document.getElementById(id))
        .filter(Boolean);

    function setActiveLink() {
        const marker = window.innerHeight * 0.4;
        let currentId = null;

        sections.forEach(section => {
            if (section.getBoundingClientRect().top <= marker) {
                currentId = section.id;
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
        });
    }

    window.addEventListener("scroll", setActiveLink, { passive: true });
    window.addEventListener("resize", setActiveLink);
    setActiveLink();

    /* ========== 3. CERTIFICATE VIEWER (also used by project pictures) ========== */
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.innerHTML = `
        <button class="lightbox-close" aria-label="Close">&times;</button>
        <img src="" alt="">
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector("img");
    const closeBtn = lightbox.querySelector(".lightbox-close");

    function openLightbox(src, alt) {
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        lightbox.classList.add("open");
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        lightbox.classList.remove("open");
        document.body.style.overflow = "";
    }

    document.querySelectorAll(".cert-pic").forEach(img => {
        const link = img.closest("a");
        if (!link) return;

        link.addEventListener("click", event => {
            event.preventDefault();
            openLightbox(img.src, img.alt);
        });
    });

    closeBtn.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeLightbox();
    });

    /* ========== 4. ZOOM PROJECT PICTURES (screenshot and icon) ========== */
    document.querySelectorAll(".zoom-pic").forEach(img => {
        img.addEventListener("click", () => {
            openLightbox(img.src, img.alt);
        });
    });
});

  