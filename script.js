// Countdown Timer
function initCountdown() {
    // Set countdown time (24 hours from now)
    const countdownDate = new Date().getTime() + 24 * 60 * 60 * 1000;

    const timer = setInterval(function () {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        if (distance < 0) {
            clearInterval(timer);
            // Reset countdown when it reaches zero
            initCountdown();
            return;
        }

        const hours = Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        );
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("hours").textContent = hours
            .toString()
            .padStart(2, "0");
        document.getElementById("minutes").textContent = minutes
            .toString()
            .padStart(2, "0");
        document.getElementById("seconds").textContent = seconds
            .toString()
            .padStart(2, "0");
    }, 1000);
}

// Spots left counter
function updateSpotsLeft() {
    const spotsElement = document.getElementById("spots-left");
    let spots = parseInt(spotsElement.textContent);

    // Randomly decrease spots to create urgency
    const interval = setInterval(
        function () {
            if (spots > 20) {
                spots--;
                spotsElement.textContent = spots;
            } else {
                clearInterval(interval);
            }
        },
        Math.random() * 30000 + 10000,
    ); // Random interval between 10-40 seconds
}

// Smooth scroll to order section
function scrollToOrder() {
    document.getElementById("order-section").scrollIntoView({
        behavior: "smooth",
    });
}

// Redirect to purchase
function redirectToPurchase() {
    // Redirect to Kiwify payment page
    window.open("https://pay.kiwify.com.br/jZT9SdZ", "_blank");
}

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll(
        ".content-item, .benefit-item, .testimonial-item, .bonus-item",
    );

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                }
            });
        },
        {
            threshold: 0.1,
        },
    );

    elements.forEach((element) => {
        element.style.opacity = "0";
        element.style.transform = "translateY(30px)";
        element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        observer.observe(element);
    });
}

// Add floating animation to CTA buttons
function addCTAAnimations() {
    const ctaButtons = document.querySelectorAll(".cta-button");

    ctaButtons.forEach((button) => {
        // Add pulse effect every 3 seconds
        setInterval(() => {
            button.style.animation = "none";
            setTimeout(() => {
                button.style.animation = "pulse 0.6s ease";
            }, 10);
        }, 3000);

        // Add click effect
        button.addEventListener("click", function () {
            this.style.transform = "scale(0.95)";
            setTimeout(() => {
                this.style.transform = "";
            }, 150);
        });
    });
}

// Add dynamic text effects
function addTextEffects() {
    const urgencyText = document.querySelector(".urgency-reminder");
    if (urgencyText) {
        setInterval(() => {
            urgencyText.style.animation = "none";
            setTimeout(() => {
                urgencyText.style.animation =
                    "bounce 1s ease, urgencyGlow 2s ease infinite";
            }, 10);
        }, 4000);
    }

    // Add dramatic title effects
    const heroTitle = document.querySelector(".hero-title");
    if (heroTitle) {
        setInterval(() => {
            heroTitle.classList.add("super-glow");
            setTimeout(() => {
                heroTitle.classList.remove("super-glow");
            }, 2000);
        }, 8000);
    }
}

// Track user interaction for social proof
function trackInteraction() {
    let interactionCount = localStorage.getItem("pageInteractions") || 0;
    interactionCount++;
    localStorage.setItem("pageInteractions", interactionCount);

    // Update social proof numbers based on interactions
    const socialProofElements = document.querySelectorAll(".social-proof p");
    if (socialProofElements.length > 0 && interactionCount > 1) {
        socialProofElements[0].innerHTML = `✅ Mais de ${5000 + parseInt(interactionCount) * 3} alunos certificados`;
    }
}

// Add mobile touch enhancements
function addMobileEnhancements() {
    if (window.innerWidth <= 768) {
        // Add touch feedback for buttons
        const buttons = document.querySelectorAll(
            ".cta-button, .content-item, .benefit-item",
        );

        buttons.forEach((button) => {
            button.addEventListener(
                "touchstart",
                function (e) {
                    this.style.transform = "scale(0.98)";
                    this.style.transition = "transform 0.1s ease";
                },
                { passive: true },
            );

            button.addEventListener(
                "touchend",
                function (e) {
                    setTimeout(() => {
                        this.style.transform = "";
                    }, 100);
                },
                { passive: true },
            );
        });

        // Reduce animation intensity on mobile
        const animatedElements = document.querySelectorAll(
            ".hero-title, .urgency-box",
        );
        animatedElements.forEach((element) => {
            element.style.animationDuration = "4s";
        });
    }
}

// Initialize page behaviors
function initializePage() {
    // Start countdown timer
    initCountdown();

    // Start spots counter
    updateSpotsLeft();

    // Initialize scroll animations
    animateOnScroll();

    // Add CTA animations
    addCTAAnimations();

    // Add text effects
    addTextEffects();

    // Track user interaction
    trackInteraction();

    // Add mobile enhancements
    addMobileEnhancements();

    // Add window resize handler for responsive adjustments
    window.addEventListener("resize", () => {
        addMobileEnhancements();
    });

    // Add scroll event for sticky effects
    let lastScrollTop = 0;
    window.addEventListener("scroll", () => {
        const scrollTop =
            window.pageYOffset || document.documentElement.scrollTop;

        // Add parallax effect to hero section
        const hero = document.querySelector(".hero-section");
        if (hero && scrollTop < hero.offsetHeight) {
            hero.style.transform = `translateY(${scrollTop * 0.5}px)`;
        }

        lastScrollTop = scrollTop;
    });
}

// Page loaded event
document.addEventListener("DOMContentLoaded", initializePage);

// Add emergency exit intent popup (optional)
document.addEventListener("mouseleave", function (e) {
    if (e.clientY <= 0) {
        // Exit intent detected - could show special offer popup
        // This is commented out but can be enabled if needed
        /*
        if (!localStorage.getItem('exitIntentShown')) {
            localStorage.setItem('exitIntentShown', 'true');
            if (confirm('ESPERE! Antes de sair, que tal garantir o curso com 90% de desconto?')) {
                scrollToOrder();
            }
        }
        */
    }
});

// Add keyboard navigation support
document.addEventListener("keydown", function (e) {
    // Space or Enter on CTA buttons
    if (e.code === "Space" || e.code === "Enter") {
        const focusedElement = document.activeElement;
        if (focusedElement.classList.contains("cta-button")) {
            e.preventDefault();
            focusedElement.click();
        }
    }

    // Escape key to scroll to top
    if (e.code === "Escape") {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
});
