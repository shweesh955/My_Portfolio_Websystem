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
    
    
    /* ========== 5. SNOW EFFECT ========== */
   
(() => {
    const canvas = document.createElement("canvas");
    canvas.id = "snow-canvas";
    Object.assign(canvas.style, {
        position: "fixed",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: "999"
    });
    document.body.appendChild(canvas);

    const toggle = document.createElement("button");
    toggle.className = "snow-toggle";
    document.body.appendChild(toggle);

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let flakes = [];
    let frameId = null;
    let enabled = localStorage.getItem("snowEnabled") !== "false";

    function makeFlake(startAnywhere) {
        return {
            x: Math.random() * width,
            y: startAnywhere ? Math.random() * height : -30,
            size: 6 + Math.random() * 7,
            speed: 0.4 + Math.random() * 0.8,
            drift: Math.random() * Math.PI * 2,
            rotation: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.02,
            opacity: 0.5 + Math.random() * 0.5
        };
    }

    function drawSnowflake(f) {
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rotation);
        ctx.globalAlpha = f.opacity;
        ctx.strokeStyle = "#8ebbe4";
        ctx.lineWidth = Math.max(1, f.size / 7);
        ctx.lineCap = "round";

        for (let i = 0; i < 6; i++) {
            ctx.rotate(Math.PI / 3);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, -f.size);
            ctx.moveTo(0, -f.size * 0.5);
            ctx.lineTo(-f.size * 0.3, -f.size * 0.75);
            ctx.moveTo(0, -f.size * 0.5);
            ctx.lineTo(f.size * 0.3, -f.size * 0.75);
            ctx.stroke();
        }

        ctx.restore();
    }

    function resize() {
        const dpr = window.devicePixelRatio || 1;
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = Math.min(80, Math.floor((width * height) / 15000));
        flakes = Array.from({ length: count }, () => makeFlake(true));
    }

    function draw() {
        if (!enabled) {
            frameId = null;
            return;
        }

        ctx.clearRect(0, 0, width, height);

        for (const flake of flakes) {
            flake.y += flake.speed;
            flake.drift += 0.02;
            flake.x += Math.sin(flake.drift) * 0.6;
            flake.rotation += flake.spin;

            if (flake.y > height + 30) {
                Object.assign(flake, makeFlake(false));
            }

            drawSnowflake(flake);
        }

        frameId = requestAnimationFrame(draw);
    }

    function updateButton() {
        toggle.textContent = enabled ? "Snow: On" : "Snow: Off";
        toggle.setAttribute("aria-pressed", String(enabled));
    }

    toggle.addEventListener("click", () => {
        enabled = !enabled;
        localStorage.setItem("snowEnabled", String(enabled));
        updateButton();
        canvas.style.display = enabled ? "block" : "none";

        if (enabled) {
            if (frameId === null) frameId = requestAnimationFrame(draw);
        } else {
            ctx.clearRect(0, 0, width, height);
        }
    });

    window.addEventListener("resize", resize);

    resize();
    updateButton();
    canvas.style.display = enabled ? "block" : "none";
    if (enabled) draw();
})();


         /* ========== TEMPORARY: highlight Contact at the bottom of the page ========== */
    const tempNavLinks = document.querySelectorAll(".nav-links a");
    const tempContact = document.getElementById("contact");
    let tempLockUntil = 0;

    tempNavLinks.forEach(link => {
        link.addEventListener("click", () => {
            tempLockUntil = Date.now() + 1200;

            setTimeout(() => {
                tempNavLinks.forEach(l => {
                    l.classList.toggle("active", l === link);
                });
            }, 1200);
        });
    });

    function tempHighlightBottom() {
        if (Date.now() < tempLockUntil) return;

        const atBottom = tempContact.getBoundingClientRect().bottom <= window.innerHeight + 5;

        if (atBottom) {
            tempNavLinks.forEach(link => {
                link.classList.toggle("active", link.getAttribute("href") === "#contact");
            });
        }
    }

    window.addEventListener("scroll", tempHighlightBottom, { passive: true });
    tempHighlightBottom();


/*  moving background test ====== */

   (() => {
    const canvas = document.createElement("canvas");
    canvas.id = "dot-bg";
    Object.assign(canvas.style, {
        position: "fixed",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        zIndex: "-1",
        pointerEvents: "none"
    });
    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const DOT_COLOR = "#9a9aa0";
    const RADIUS = 110;
    const PUSH = 26;
    const EASE = 0.15;

    const mouse = { x: -9999, y: -9999 };
    let dots = [];
    let width = 0;
    let height = 0;

    function field(x, y) {
        const a = Math.sin(x * 0.012 + 1.3);
        const b = Math.cos(y * 0.01 + 0.4);
        const c = Math.sin((x * 0.6 + y * 0.8) * 0.02 + 2.1);
        return (a * b + c + 2) / 4;
    }

    function build() {
        const dpr = window.devicePixelRatio || 1;
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const spacing = width < 600 ? 22 : 28;
        const cols = Math.ceil(width / spacing) + 1;
        const rows = Math.ceil(height / spacing) + 1;
        dots = [];

        for (let j = 0; j < rows; j++) {
            for (let i = 0; i < cols; i++) {
                const hx = i * spacing + spacing / 2;
                const hy = j * spacing + spacing / 2;
                const v = field(hx, hy);
                const r = (0.6 + Math.pow(v, 2.5) * 2.4) * (0.85 + Math.random() * 0.3);
                dots.push({ hx, hy, x: hx, y: hy, r });
            }
        }
    }

    function step() {
        for (const d of dots) {
            const dx = d.hx - mouse.x;
            const dy = d.hy - mouse.y;
            const dist = Math.hypot(dx, dy);
            let tx = d.hx;
            let ty = d.hy;

            if (dist < RADIUS && dist > 0.01) {
                const push = (1 - dist / RADIUS) ** 2 * PUSH;
                tx += (dx / dist) * push;
                ty += (dy / dist) * push;
            }

            d.x += (tx - d.x) * EASE;
            d.y += (ty - d.y) * EASE;
        }
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = DOT_COLOR;
        ctx.beginPath();
        for (const d of dots) {
            ctx.moveTo(d.x + d.r, d.y);
            ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        }
        ctx.fill();
    }

    function loop() {
        step();
        draw();
        requestAnimationFrame(loop);
    }

    window.addEventListener("resize", () => {
        build();
        if (reduceMotion) draw();
    });

    if (finePointer && !reduceMotion) {
        window.addEventListener("pointermove", event => {
            mouse.x = event.clientX;
            mouse.y = event.clientY;
        }, { passive: true });

        window.addEventListener("mouseout", event => {
            if (!event.relatedTarget) {
                mouse.x = -9999;
                mouse.y = -9999;
            }
        });
    }

    build();
    if (reduceMotion) {
        draw();
    } else {
        loop();
    }
})();
});

  