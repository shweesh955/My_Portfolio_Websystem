document.addEventListener("DOMContentLoaded", () => {

    /* ========== 1. VIEW ALL / SHOW LESS ========== */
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
    const sectionIds = ["home", "certificates", "stack", "contact"];
    const sections = sectionIds
        .map(id => document.getElementById(id))
        .filter(Boolean);

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${entry.target.id}`
                    );
                });
            }
        });
    }, {
        rootMargin: "-40% 0px -55% 0px"
    });

    sections.forEach(section => observer.observe(section));

    /* ========== 3. CERTIFICATE VIEWER ========== */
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
});