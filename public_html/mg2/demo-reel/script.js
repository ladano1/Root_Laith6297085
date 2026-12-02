/* CINEMATIC DEMO REEL ANIMATIONS */
const cards = document.querySelectorAll(".card");
const heading = document.querySelector(".eyebrow");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const desktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ANIMATION STYLES */
const styles = document.createElement("style");
styles.textContent = `
    body {
        isolation: isolate;
    }
    header, main, footer {
        position: relative;
        z-index: 1;
    }
    .ambient-light {
        position: fixed;
        inset: 0;
        z-index: -1;
        pointer-events: none;
        overflow: hidden;
    }
    .ambient-light::before,
    .ambient-light::after {
        content: "";
        position: absolute;
        width: 650px;
        height: 650px;
        border-radius: 50%;
        filter: blur(120px);
    }
    .ambient-light::before {
        top: -200px;
        left: -150px;
        background: rgba(0, 255, 130, 0.09);
        animation: ambientOne 14s ease-in-out infinite alternate;
    }
    .ambient-light::after {
        bottom: -200px;
        right: -150px;
        background: rgba(0, 200, 170, 0.08);
        animation: ambientTwo 18s ease-in-out infinite alternate;
    }
    .cinematic-heading {
        animation: headingReveal 1.6s cubic-bezier(0.16, 1, 0.3, 1) both;
    }
    .cinematic-card {
        animation: cardReveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) both;
        animation-delay: var(--reveal-delay, 0ms);
    }
    .awaiting-reveal {
        opacity: 0;
    }
    .light-sweep {
        position: absolute;
        inset: 0;
        overflow: hidden;
        pointer-events: none;
    }
    .light-sweep::before {
        content: "";
        position: absolute;
        top: 0;
        left: -100%;
        width: 50%;
        height: 100%;
        background: linear-gradient(
            110deg,
            transparent,
            rgba(153, 255, 170, 0.045),
            transparent
        );
        transform: skewX(-20deg);
    }
    .card:hover .light-sweep::before {
        animation: lightSweep 1.2s ease-out forwards;
    }
    .interactive-highlight {
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: 0;
        background: radial-gradient(
            400px circle at var(--x, 50%) var(--y, 50%),
            rgba(153, 255, 170, 0.065),
            transparent 70%
        );
        transition: opacity 0.5s ease;
    }
    .card:hover .interactive-highlight {
        opacity: 1;
    }
    .return-button {
        position: relative;
        overflow: hidden;
    }
    .return-button::after {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(
            110deg,
            transparent 20%,
            rgba(255, 255, 255, 0.4),
            transparent 80%
        );
        transform: translateX(-120%);
        pointer-events: none;
    }
    .return-button:hover::after {
        animation: buttonSweep 0.8s ease;
    }
    @keyframes headingReveal {
        from {
            opacity: 0;
            transform: translateY(18px);
            filter: blur(8px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
        }
    }
    @keyframes cardReveal {
        from {
            opacity: 0;
            translate: 0 35px;
        }
        to {
            opacity: 1;
            translate: 0 0;
        }
    }
    @keyframes ambientOne {
        from {
            transform: translate(0, 0);
        }
        to {
            transform: translate(30vw, 20vh);
        }
    }
    @keyframes ambientTwo {
        from {
            transform: translate(0, 0);
        }
        to {
            transform: translate(-25vw, -20vh);
        }
    }
    @keyframes lightSweep {
        from {
            left: -100%;
        }
        to {
            left: 150%;
        }
    }
    @keyframes buttonSweep {
        from {
            transform: translateX(-120%);
        }
        to {
            transform: translateX(120%);
        }
    }
    @media (max-width: 700px) {
        .ambient-light::before,
        .ambient-light::after {
            width: 300px;
            height: 300px;
            filter: blur(80px);
        }
        .interactive-highlight,
        .light-sweep {
            display: none;
        }
    }
    @media (prefers-reduced-motion: reduce) {
        .cinematic-heading,
        .cinematic-card,
        .ambient-light::before,
        .ambient-light::after,
        .light-sweep::before,
        .return-button::after {
            animation: none !important;
        }
        .awaiting-reveal {
            opacity: 1;
        }
        .interactive-highlight {
            display: none;
        }
    }
`;
document.head.appendChild(styles);

/* AMBIENT CINEMATIC BACKGROUND */
if (!reducedMotion) {
    const ambient = document.createElement("div");
    ambient.className = "ambient-light";
    ambient.setAttribute("aria-hidden", "true");
    document.body.prepend(ambient);
}

/* SMOOTH TITLE ENTRANCE */
if (heading && !reducedMotion) {
    heading.classList.add("cinematic-heading");
}

/* STAGGERED SCROLL REVEAL */
if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.remove("awaiting-reveal");
                entry.target.classList.add("cinematic-card");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08
    });
    cards.forEach((card, index) => {
        card.classList.add("awaiting-reveal");
        card.style.setProperty("--reveal-delay", `${index * 150}ms`);
        observer.observe(card);
    });
}

/* HOLOGRAPHIC CARD HIGHLIGHTS */
if (desktop && !reducedMotion) {
    cards.forEach(card => {
        const sweep = document.createElement("div");
        sweep.className = "light-sweep";
        sweep.setAttribute("aria-hidden", "true");
        card.appendChild(sweep);
        const highlight = document.createElement("div");
        highlight.className = "interactive-highlight";
        highlight.setAttribute("aria-hidden", "true");
        card.appendChild(highlight);
        card.addEventListener("pointermove", event => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty("--x", `${event.clientX - rect.left}px`);
            card.style.setProperty("--y", `${event.clientY - rect.top}px`);
        });
    });
}