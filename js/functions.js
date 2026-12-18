// ==========================================================================
// Edwin Martínez - Web Glider Portfolio Functions
// ==========================================================================

// 1. Dynamic Typing Effect
const words = [
    { text: "Android", color: "var(--accent-primary)" },
    { text: "Backend", color: "var(--accent-secondary)" },
    { text: "Jetpack Compose", color: "var(--accent-primary)" },
    { text: "Clean Architecture", color: "var(--accent-secondary)" }
];

const typingElement = document.getElementById("typing-text");
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    if (!typingElement) return;
    const current = words[wordIndex];

    typingElement.style.color = current.color;

    if (!isDeleting) {
        charIndex++;
        typingElement.textContent = current.text.substring(0, charIndex);

        if (charIndex === current.text.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1400);
            return;
        }
    } else {
        charIndex--;
        typingElement.textContent = current.text.substring(0, charIndex);

        if (charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typeEffect, isDeleting ? 45 : 90);
}

// 2. Mobile Menu Toggler
const menu = document.getElementById("menu");
const icon = document.getElementById("menuIcon");

if (menu && icon) {
    menu.addEventListener("show.bs.collapse", () => {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    });

    menu.addEventListener("hide.bs.collapse", () => {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    });
}

// 3. Kickresume "Web-Glider" Interactive Section Controller
const gliderSections = ["hero", "about", "work-experience", "education", "skills", "projects", "contact"];
const gliderSectionLabels = {
    "hero": "Inicio",
    "about": "Sobre mí",
    "work-experience": "Experiencia",
    "education": "Formación",
    "skills": "Habilidades",
    "projects": "Proyectos",
    "contact": "Contacto"
};

const gliderIndicator = document.getElementById("gliderIndicator");
const gliderTrack = document.getElementById("gliderTrack");
const gliderTabBtns = document.querySelectorAll(".glider-tab-btn");
const gliderFloatPrev = document.getElementById("gliderFloatPrev");
const gliderFloatNext = document.getElementById("gliderFloatNext");
const gliderFloatStatus = document.getElementById("gliderFloatStatus");

let activeGliderSection = "hero";

function updateGliderPill(activeBtn) {
    if (!gliderIndicator || !activeBtn || !gliderTrack) return;
    if (window.innerWidth < 1200) return; // In mobile drawer, buttons stack with direct active class

    const btnRect = activeBtn.getBoundingClientRect();
    const trackRect = gliderTrack.getBoundingClientRect();

    // Position relative to the track container
    const leftOffset = (btnRect.left - trackRect.left) + gliderTrack.scrollLeft;
    const width = btnRect.width;

    gliderIndicator.style.transform = `translateX(${leftOffset}px)`;
    gliderIndicator.style.width = `${width}px`;
}

function setActiveGliderSection(sectionId) {
    if (!gliderSections.includes(sectionId)) return;
    activeGliderSection = sectionId;

    gliderTabBtns.forEach(btn => {
        if (btn.getAttribute("data-target") === sectionId) {
            btn.classList.add("active");
            updateGliderPill(btn);
        } else {
            btn.classList.remove("active");
        }
    });

    // Update floating bottom indicator status
    if (gliderFloatStatus) {
        const index = gliderSections.indexOf(sectionId) + 1;
        const total = gliderSections.length;
        const label = gliderSectionLabels[sectionId] || sectionId;
        gliderFloatStatus.textContent = `${label} (${index}/${total})`;
    }
}

// Tab button click events
gliderTabBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = btn.getAttribute("data-target");
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            const navHeight = document.querySelector(".navbar")?.offsetHeight || 60;
            const targetPos = targetId === "hero" ? 0 : targetElement.offsetTop - navHeight;
            window.scrollTo({
                top: targetPos,
                behavior: "smooth"
            });
            setActiveGliderSection(targetId);

            // Auto-collapse mobile drawer if open
            if (window.innerWidth < 1200 && menu && menu.classList.contains("show")) {
                const bsCollapse = bootstrap.Collapse.getInstance(menu);
                if (bsCollapse) bsCollapse.hide();
            }
        }
    });
});

// Navigate to previous or next section
function navigateGlider(direction) {
    let currentIndex = gliderSections.indexOf(activeGliderSection);
    if (currentIndex === -1) currentIndex = 0;

    let targetIndex = currentIndex + direction;
    if (targetIndex < 0) targetIndex = gliderSections.length - 1;
    if (targetIndex >= gliderSections.length) targetIndex = 0;

    const targetId = gliderSections[targetIndex];
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        const navHeight = document.querySelector(".navbar")?.offsetHeight || 60;
        const targetPos = targetId === "hero" ? 0 : targetElement.offsetTop - navHeight;
        window.scrollTo({
            top: targetPos,
            behavior: "smooth"
        });
        setActiveGliderSection(targetId);
    }
}

if (gliderFloatPrev) gliderFloatPrev.addEventListener("click", () => navigateGlider(-1));
if (gliderFloatNext) gliderFloatNext.addEventListener("click", () => navigateGlider(1));

// Keyboard arrow navigation between sections
window.addEventListener("keydown", (e) => {
    if (['input', 'textarea', 'select'].includes(document.activeElement.tagName.toLowerCase())) {
        return;
    }
    if (e.key === "ArrowRight") {
        navigateGlider(1);
    } else if (e.key === "ArrowLeft") {
        navigateGlider(-1);
    }
});

// 4. Skills Interactive Filter Tabs
const filterBtns = document.querySelectorAll(".skill-filter-btn");
const skillItems = document.querySelectorAll(".skill-card-item");

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        skillItems.forEach(item => {
            const category = item.getAttribute("data-category");
            if (filter === "all" || category === filter) {
                item.classList.remove("hidden");
                item.style.opacity = "0";
                item.style.transform = "translateY(15px)";
                setTimeout(() => {
                    item.style.transition = "opacity 0.4s ease, transform 0.4s ease";
                    item.style.opacity = "1";
                    item.style.transform = "translateY(0)";
                }, 30);
            } else {
                item.classList.add("hidden");
            }
        });
    });
});

// 5. Clipboard Helpers with Toast Notification
let toastTimeout;
function showToastMessage(msg) {
    const toast = document.getElementById("copyToast");
    if (toast) {
        const textSpan = toast.querySelector("span");
        if (textSpan && msg) textSpan.textContent = msg;
        toast.classList.add("show");
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove("show");
        }, 2600);
    }
}

function copyEmailToClipboard() {
    const email = "eammartinez19@gmail.com";
    navigator.clipboard.writeText(email).then(() => {
        showToastMessage("¡Correo copiado al portapapeles!");
    }).catch(err => {
        console.error("No se pudo copiar el correo: ", err);
    });
}
window.copyEmailToClipboard = copyEmailToClipboard;

function copyPhoneToClipboard() {
    const phone = "+50369758576";
    navigator.clipboard.writeText(phone).then(() => {
        showToastMessage("¡Número copiado al portapapeles!");
    }).catch(err => {
        console.error("No se pudo copiar el teléfono: ", err);
    });
}
window.copyPhoneToClipboard = copyPhoneToClipboard;

// 6. Scroll Spy for Glider Navbar
const sections = document.querySelectorAll("section[id]");
const navbar = document.querySelector(".navbar");

let scrollTimeout;
window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
        navbar?.classList.add("navbar-scrolled");
    } else {
        navbar?.classList.remove("navbar-scrolled");
    }

    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        const scrollPosition = window.pageYOffset + 80;

        let currentSectionId = "hero";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop) {
                currentSectionId = section.getAttribute("id");
            }
        });

        if (gliderSections.includes(currentSectionId)) {
            setActiveGliderSection(currentSectionId);
        }
    }, 50);
});

// 7. Dynamic Year
const currentYear = new Date().getFullYear();
document.querySelectorAll("#current-year, .current-year").forEach((el) => {
    el.textContent = currentYear;
});

// 7.1 Years of Experience (counted from first job: Nov 2019)
const careerStart = new Date(2019, 10, 1);
const now = new Date();
let yearsOfExperience = now.getFullYear() - careerStart.getFullYear();
if (now.getMonth() < careerStart.getMonth()) yearsOfExperience--;
document.querySelectorAll(".js-years").forEach((el) => {
    el.textContent = yearsOfExperience;
});

// 8. Intersection Observer for Scroll Animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.12
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});

// 9. Projects Horizontal Carousel Controls
const projectsTrack = document.getElementById("projectsTrack");
const projectsPrevBtn = document.getElementById("projectsPrevBtn");
const projectsNextBtn = document.getElementById("projectsNextBtn");
const projectsCounter = document.getElementById("projectsCounter");

function updateProjectsCarouselUI() {
    if (!projectsTrack) return;
    const maxScroll = Math.max(0, projectsTrack.scrollWidth - projectsTrack.clientWidth);
    if (projectsPrevBtn) {
        projectsPrevBtn.disabled = projectsTrack.scrollLeft <= 2;
    }
    if (projectsNextBtn) {
        projectsNextBtn.disabled = projectsTrack.scrollLeft >= maxScroll - 2;
    }
    if (projectsCounter) {
        const slides = projectsTrack.querySelectorAll(".project-slide");
        const total = slides.length;
        if (total > 0) {
            const firstSlide = slides[0];
            const step = firstSlide.offsetWidth + 24;
            const visibleCount = Math.max(1, Math.round(projectsTrack.clientWidth / step));
            const currentIndex = Math.min(total - visibleCount, Math.round(projectsTrack.scrollLeft / step));
            const endNum = Math.min(total, currentIndex + visibleCount);
            projectsCounter.textContent = `${currentIndex + 1}–${endNum} / ${total}`;
        }
    }
}

function scrollProjectsBy(direction) {
    if (!projectsTrack) return;
    const firstSlide = projectsTrack.querySelector(".project-slide");
    const step = firstSlide ? firstSlide.offsetWidth + 24 : 360;
    projectsTrack.scrollBy({ left: direction * step, behavior: "smooth" });
}

if (projectsPrevBtn) {
    projectsPrevBtn.addEventListener("click", () => scrollProjectsBy(-1));
}
if (projectsNextBtn) {
    projectsNextBtn.addEventListener("click", () => scrollProjectsBy(1));
}
if (projectsTrack) {
    projectsTrack.addEventListener("scroll", () => updateProjectsCarouselUI(), { passive: true });
}

// Initialize on DOM Ready
document.addEventListener("DOMContentLoaded", () => {
    typeEffect();
    const initialTab = document.querySelector('.glider-tab-btn[data-target="hero"]');
    if (initialTab) {
        setTimeout(() => updateGliderPill(initialTab), 150);
    }
    updateProjectsCarouselUI();
});

// Adjust indicator on window resize
window.addEventListener("resize", () => {
    const activeBtn = document.querySelector(`.glider-tab-btn[data-target="${activeGliderSection}"]`);
    if (activeBtn) updateGliderPill(activeBtn);
    updateProjectsCarouselUI();
});
