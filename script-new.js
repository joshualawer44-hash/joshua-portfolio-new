/* PROFESSIONAL TYPING ANIMATION */

const roles = [
    "Technology Enthusiast",
    "Python Programmer",
    "Cybersecurity Enthusiast",
    "Ethical Hacking Learner",
    "Software Developer"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
    const typing = document.getElementById("typing");

    if (!typing) return;

    const currentRole = roles[roleIndex];

    typing.textContent = deleting
        ? currentRole.substring(0, characterIndex - 1)
        : currentRole.substring(0, characterIndex + 1);

    characterIndex += deleting ? -1 : 1;

    if (!deleting && characterIndex === currentRole.length) {
        deleting = true;
        setTimeout(typeEffect, 1500);
        return;
    }

    if (deleting && characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

window.addEventListener("DOMContentLoaded", typeEffect);/* NAVIGATION MENU CONTROLS */

const menuToggle = document.getElementById("menuToggle");
const navigationMenu = document.getElementById("navigationMenu");
const menuClose = document.getElementById("menuClose");

menuToggle.addEventListener("click", () => {
    navigationMenu.classList.add("active");
});

menuClose.addEventListener("click", () => {
    navigationMenu.classList.remove("active");
});

document.querySelectorAll(".navigation-menu .nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navigationMenu.classList.remove("active");
    });
});/* SKILLS SCROLL ANIMATION */

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const progress = entry.target.style.getPropertyValue("--progress");
            entry.target.style.width = progress;
            skillObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.4
});

document.querySelectorAll(".skill-progress").forEach((bar) => {
    skillObserver.observe(bar);
});