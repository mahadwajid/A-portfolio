// === À REMPLIR AVEC TES CLÉS EMAILJS ===
emailjs.init("YOUR_PUBLIC_KEY"); // ← Remplace par ta Public Key

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            // Close mobile menu if open
            const navPill = document.querySelector('.nav-center-pill');
            if (navPill.classList.contains('active')) {
                navPill.classList.remove('active');
            }
        }
    });
});

// Mobile Hamburger Toggle
const hamburger = document.querySelector('.hamburger');
const navPill = document.querySelector('.nav-center-pill');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navPill.classList.toggle('active');
    });
}

// GSAP animations

// Hero Animation
gsap.from(".hero-content-left > *", {
    y: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    delay: 0.2
});

gsap.from(".hero-image", {
    scale: 0.8,
    opacity: 0,
    duration: 1.5,
    ease: "back.out(1.7)",
    delay: 0.5
});

// 3D Parallax logic for Hero Image REMOVED in favor of CSS Animation
const heroSection = document.querySelector('.hero');
// No JS needed for the CSS globe rotation
gsap.from(".project-card", {
    y: 100,
    opacity: 0,
    stagger: 0.3,
    duration: 1,
    scrollTrigger: { trigger: ".projects", start: "top 80%" }
});

// Envoi du formulaire avec EmailJS
const form = document.getElementById("contact-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Bouton en attente (optionnel)
    const btn = this.querySelector("button");
    const originalText = btn.textContent;
    btn.textContent = "Sending...";
    btn.disabled = true;

    emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", this)
        .then(() => {
            message.textContent = "Message sent successfully! ✔️ I'll reply soon.";
            message.style.color = "#d4af37";
            form.reset();
        }, (error) => {
            message.textContent = "Error sending message. Try again later.";
            message.style.color = "#ff6b6b";
            console.error("EmailJS error:", error);
        })
        .finally(() => {
            btn.textContent = originalText;
            btn.disabled = false;
            setTimeout(() => message.textContent = "", 6000);
        });
});
