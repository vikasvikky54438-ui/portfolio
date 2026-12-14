const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Typing effect ---------- */
const roles = [
    "BCA Student",
    "Learning Web Development",
    "Python Enthusiast",
    "Future Software Developer"
];

const typingEl = document.getElementById("typing");

if (prefersReducedMotion) {
    typingEl.textContent = roles.join(" · ");
} else {
    let roleIndex = 0;
    let charIndex = 0;

    function type() {
        const current = roles[roleIndex];
        charIndex++;
        typingEl.textContent = current.slice(0, charIndex);

        if (charIndex === current.length) {
            roleIndex = (roleIndex + 1) % roles.length;
            charIndex = 0;
            setTimeout(type, 1400);
        } else {
            setTimeout(type, 90);
        }
    }

    type();
}

/* ---------- Particles background ---------- */
if (typeof particlesJS === "function" && !prefersReducedMotion) {
    particlesJS("particles-js", {
        particles: {
            number: { value: 45 },
            color: { value: "#38bdf8" },
            shape: { type: "circle" },
            opacity: { value: 0.35 },
            size: { value: 2.5, random: true },
            line_linked: {
                enable: true,
                distance: 150,
                color: "#38bdf8",
                opacity: 0.15,
                width: 1
            },
            move: { enable: true, speed: 1.2 }
        },
        interactivity: {
            events: { onhover: { enable: true, mode: "repulse" } }
        },
        retina_detect: true
    });
}

/* ---------- Mobile menu ---------- */
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");

function setMenu(open) {
    siteNav.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

navToggle.addEventListener("click", () => {
    setMenu(!siteNav.classList.contains("open"));
});

siteNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape") setMenu(false);
});

/* ---------- Highlight current section in the nav ---------- */
const navLinks = Array.from(siteNav.querySelectorAll("a"));
const sections = navLinks
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
                });
            }
        });
    }, { rootMargin: "-40% 0px -55% 0px" });

    sections.forEach(section => observer.observe(section));
}

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
