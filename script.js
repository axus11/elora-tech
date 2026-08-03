// ===============================
// ELORA Tech Website
// script.js
// ===============================

// Initialize AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// -------------------------------
// Loading Screen
// -------------------------------

window.addEventListener("load", () => {

    setTimeout(() => {

        const loader = document.getElementById("loader");

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    }, 2200);

});

// -------------------------------
// Mobile Navigation
// -------------------------------

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("mobile-active");

});

// -------------------------------
// Sticky Navbar
// -------------------------------

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(5,8,22,.95)";
        navbar.style.boxShadow = "0 15px 40px rgba(0,0,0,.4)";
    }

    else {

        navbar.style.background = "rgba(255,255,255,.05)";
        navbar.style.boxShadow = "none";

    }

});

// -------------------------------
// Animated Statistics
// -------------------------------

const counters = document.querySelectorAll(".stat h2");

const speed = 200;

const animateCounter = (counter) => {

    const target = parseInt(counter.innerText);

    let count = 0;

    const update = () => {

        const increment = Math.ceil(target / speed);

        if (count < target) {

            count += increment;

            counter.innerText = count + "+";

            requestAnimationFrame(update);

        }

        else {

            counter.innerText = target + "+";

        }

    };

    update();

};

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            animateCounter(entry.target);

            observer.unobserve(entry.target);

        }

    });

}, {

    threshold: .5

});

counters.forEach(counter => {

    observer.observe(counter);

});

// -------------------------------
// Floating Hero Icon
// -------------------------------

const circle = document.querySelector(".glass-circle");

window.addEventListener("mousemove", (e) => {

    const x = (window.innerWidth / 2 - e.clientX) / 45;
    const y = (window.innerHeight / 2 - e.clientY) / 45;

    circle.style.transform =
        `translate(${x}px, ${y}px)`;

});

// -------------------------------
// Smooth Scroll
// -------------------------------

document.querySelectorAll("a[href^='#']").forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// -------------------------------
// Cursor Glow
// -------------------------------

const glow = document.createElement("div");

glow.style.position = "fixed";
glow.style.width = "20px";
glow.style.height = "20px";
glow.style.borderRadius = "50%";
glow.style.pointerEvents = "none";
glow.style.zIndex = "99999";
glow.style.background = "rgba(0,198,255,.45)";
glow.style.filter = "blur(14px)";
glow.style.transition = "transform .05s linear";

document.body.appendChild(glow);

window.addEventListener("mousemove", (e) => {

    glow.style.left = e.clientX - 10 + "px";
    glow.style.top = e.clientY - 10 + "px";

});

// -------------------------------
// Parallax Background
// -------------------------------

window.addEventListener("scroll", () => {

    const offset = window.pageYOffset;

    const hero = document.querySelector(".hero");

    hero.style.transform =
        `translateY(${offset * .12}px)`;

});

// -------------------------------
// Particles.js
// -------------------------------

particlesJS("particles-js", {

    particles: {

        number: {

            value: 90,

            density: {

                enable: true,

                value_area: 900

            }

        },

        color: {

            value: "#00c6ff"

        },

        shape: {

            type: "circle"

        },

        opacity: {

            value: .45

        },

        size: {

            value: 3

        },

        line_linked: {

            enable: true,

            distance: 150,

            color: "#00c6ff",

            opacity: .3,

            width: 1

        },

        move: {

            enable: true,

            speed: 2

        }

    },

    interactivity: {

        events: {

            onhover: {

                enable: true,

                mode: "grab"

            },

            onclick: {

                enable: true,

                mode: "push"

            }

        },

        modes: {

            grab: {

                distance: 200,

                line_linked: {

                    opacity: 1

                }

            },

            push: {

                particles_nb: 4

            }

        }

    },

    retina_detect: true

});

// -------------------------------
// Reveal Service Cards
// -------------------------------

const cards = document.querySelectorAll(".service-card, .card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-12px) scale(1.03)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0) scale(1)";

    });

});

// -------------------------------
// Console Easter Egg 😎
// -------------------------------

console.log(`
███████╗██╗      ██████╗ ██████╗  █████╗
██╔════╝██║     ██╔═══██╗██╔══██╗██╔══██╗
█████╗  ██║     ██║   ██║██████╔╝███████║
██╔══╝  ██║     ██║   ██║██╔══██╗██╔══██║
███████╗███████╗╚██████╔╝██║  ██║██║  ██║
╚══════╝╚══════╝ ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝

ELORA Tech
Logical Architecture for Global Solutions
`);
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if(navLinks.classList.contains("active")){
        menuBtn.innerHTML = '<i class="fas fa-times"></i>';
    }else{
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

    });

});
