document.addEventListener("DOMContentLoaded", () => {
    // ==========================================================================
    // Neumorphic Theme Toggling (Light / Dark Mode)
    // ==========================================================================
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    const htmlElement = document.documentElement;

    // Check saved theme or system preference
    const savedTheme = localStorage.getItem("yashas-neumorphic-theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    // Set initial theme
    if (savedTheme) {
        htmlElement.setAttribute("data-theme", savedTheme);
    } else {
        const defaultTheme = systemPrefersDark ? "dark" : "light";
        htmlElement.setAttribute("data-theme", defaultTheme);
    }

    // Toggle theme action
    themeToggleBtn.addEventListener("click", () => {
        const currentTheme = htmlElement.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";

        htmlElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("yashas-neumorphic-theme", newTheme);
    });

    // ==========================================================================
    // Typewriter Typing Animation
    // ==========================================================================
    const typewriterElement = document.getElementById("typewriter");
    const words = ["Fullstack Developer.", "Designer.", "AI Enthusiast.", "Embedded Systems Engineer."];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            // Remove character
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting speed is faster
        } else {
            // Add character
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Regular typing speed
        }

        // If word is completely typed
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at the end of word
        }
        // If word is completely deleted
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length; // Move to next word
            typingSpeed = 500; // Pause before starting next word
        }

        setTimeout(typeEffect, typingSpeed);
    }

    // Start typewriter loop
    if (typewriterElement) {
        setTimeout(typeEffect, 1000);
    }

    // ==========================================================================
    // Mobile Hamburger Navigation Menu
    // ==========================================================================
    const mobileToggleBtn = document.getElementById("mobileToggleBtn");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");

    mobileToggleBtn.addEventListener("click", () => {
        navMenu.classList.toggle("open");
    });

    // Close mobile menu when clicking links
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
        });
    });

    // Close mobile menu when clicking outside of navbar
    document.addEventListener("click", (e) => {
        if (!navMenu.contains(e.target) && !mobileToggleBtn.contains(e.target)) {
            navMenu.classList.remove("open");
        }
    });

    // ==========================================================================
    // Smooth Scrolling with Sticky Navbar Offset
    // ==========================================================================
    const navbar = document.getElementById("navbar");
    const navbarHeight = navbar.offsetHeight;

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            const targetId = this.getAttribute("href");
            if (targetId === "#") return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // ==========================================================================
    // Scroll Spy (Update Active Class on Nav Links)
    // ==========================================================================
    const sections = document.querySelectorAll("section[id]");

    function scrollActiveSpy() {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - navbarHeight - 30; // offset threshold
            const sectionId = current.getAttribute("id");
            const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove("active"));
                    navLink.classList.add("active");
                }
            }
        });
    }

    window.addEventListener("scroll", scrollActiveSpy);

    // ==========================================================================
    // Contact Form Submission Handler
    // ==========================================================================
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");
    const submitBtn = contactForm.querySelector('.btn-submit');

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        // Visual sending state
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            SENDING...
            <svg class="btn-submit-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;">
                <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
                <path d="M12 2v4M12 18v4M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41"></path>
            </svg>
        `;
        formStatus.className = "form-status";
        formStatus.textContent = "";

        // Add spinner styles
        if (!document.getElementById("submit-spin-style")) {
            const style = document.createElement("style");
            style.id = "submit-spin-style";
            style.innerHTML = `
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `;
            document.head.appendChild(style);
        }

        // Collect form data
        const templateParams = {
            from_name:    document.getElementById("name").value.trim(),
            phone:        document.getElementById("phone").value.trim(),
            from_email:   document.getElementById("email").value.trim(),
            subject:      document.getElementById("subject").value.trim(),
            message:      document.getElementById("message").value.trim(),
        };

        // Send via EmailJS
        // ⚠️  Replace the three strings below with your actual EmailJS credentials:
        //   - Service ID  → Dashboard → Email Services
        //   - Template ID → Dashboard → Email Templates
        //   - Public Key  → Account → API Keys
        emailjs.send("service_b2qctwa", "template_ppzp2j2", templateParams)
            .then(() => {
                // ✅ Success
                submitBtn.disabled = false;
                submitBtn.innerHTML = `
                    SEND MESSAGE
                    <svg class="btn-submit-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13"></line>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                `;
                formStatus.className = "form-status success";
                formStatus.textContent = "✅ Message sent successfully! Yashas will get back to you shortly.";
                contactForm.reset();

                // Fade out after 5 seconds
                setTimeout(() => {
                    formStatus.style.transition = "opacity 0.5s ease";
                    formStatus.style.opacity = "0";
                    setTimeout(() => {
                        formStatus.className = "form-status";
                        formStatus.textContent = "";
                        formStatus.style.opacity = "1";
                    }, 500);
                }, 5000);
            })
            .catch((error) => {
                // ❌ Error
                console.error("EmailJS error:", error);
                submitBtn.disabled = false;
                submitBtn.innerHTML = `
                    SEND MESSAGE
                    <svg class="btn-submit-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13"></line>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                `;
                formStatus.className = "form-status error";
                formStatus.textContent = "❌ Failed to send your message. Please try again.";
            });

    }); // end contactForm submit

    // ==========================================================================
    // Resume Selection Modal Handlers
    // ==========================================================================
    const resumeModal = document.getElementById("resumeModal");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const cancelModalBtn = document.getElementById("cancelModalBtn");
    const itResumeBtn = document.getElementById("itResumeBtn");
    const coreResumeBtn = document.getElementById("coreResumeBtn");
    const cvButtons = document.querySelectorAll(".btn-nav-download, .btn-hero-secondary");

    function openModal(e) {
        e.preventDefault();
        resumeModal.classList.add("open");
        document.body.style.overflow = "hidden"; // Prevent background scroll
    }

    function closeModal() {
        resumeModal.classList.remove("open");
        document.body.style.overflow = ""; // Restore background scroll
    }

    // Attach click triggers to both Download CV buttons
    cvButtons.forEach(btn => {
        btn.addEventListener("click", openModal);
    });

    // Dismiss modal events
    closeModalBtn.addEventListener("click", closeModal);
    cancelModalBtn.addEventListener("click", closeModal);
    itResumeBtn.addEventListener("click", closeModal);
    coreResumeBtn.addEventListener("click", closeModal);

    // Dismiss when clicking backdrop
    resumeModal.addEventListener("click", (e) => {
        if (e.target === resumeModal) {
            closeModal();
        }
    });

    // Dismiss when pressing Escape key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && resumeModal.classList.contains("open")) {
            closeModal();
        }
    });

    // ==========================================================================
    // Wearable Project Card Modal Handlers
    // ==========================================================================
    const projectModal = document.getElementById("projectModal");
    const wearableCard = document.getElementById("wearableProjectCard");
    const closeProjectModalBtn = document.getElementById("closeProjectModalBtn");
    const cancelProjectModalBtn = document.getElementById("cancelProjectModalBtn");

    function openProjectModal(e) {
        // Allow clicks on anchor links (GitHub / Live Demo) to pass through
        if (e.target.closest("a")) return;
        e.preventDefault();
        projectModal.classList.add("open");
        document.body.style.overflow = "hidden";
    }

    function closeProjectModal() {
        projectModal.classList.remove("open");
        document.body.style.overflow = "";
    }

    if (wearableCard) {
        wearableCard.addEventListener("click", openProjectModal);
    }

    if (closeProjectModalBtn) closeProjectModalBtn.addEventListener("click", closeProjectModal);
    if (cancelProjectModalBtn) cancelProjectModalBtn.addEventListener("click", closeProjectModal);

    // Dismiss when clicking backdrop
    if (projectModal) {
        projectModal.addEventListener("click", (e) => {
            if (e.target === projectModal) closeProjectModal();
        });
    }

    // Dismiss project modal on Escape
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && projectModal && projectModal.classList.contains("open")) {
            closeProjectModal();
        }
    });

    // ==========================================================================
    // Shopify Project Card Modal Handlers
    // ==========================================================================
    const shopifyProjectModal = document.getElementById("shopifyProjectModal");
    const shopifyCard = document.getElementById("shopifyProjectCard");
    const closeShopifyModalBtn = document.getElementById("closeShopifyModalBtn");
    const cancelShopifyModalBtn = document.getElementById("cancelShopifyModalBtn");

    function openShopifyModal(e) {
        if (e.target.closest("a")) return;
        e.preventDefault();
        shopifyProjectModal.classList.add("open");
        document.body.style.overflow = "hidden";
    }

    function closeShopifyModal() {
        shopifyProjectModal.classList.remove("open");
        document.body.style.overflow = "";
    }

    if (shopifyCard) {
        shopifyCard.addEventListener("click", openShopifyModal);
    }

    if (closeShopifyModalBtn) closeShopifyModalBtn.addEventListener("click", closeShopifyModal);
    if (cancelShopifyModalBtn) cancelShopifyModalBtn.addEventListener("click", closeShopifyModal);

    if (shopifyProjectModal) {
        shopifyProjectModal.addEventListener("click", (e) => {
            if (e.target === shopifyProjectModal) closeShopifyModal();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && shopifyProjectModal && shopifyProjectModal.classList.contains("open")) {
            closeShopifyModal();
        }
    });

    // ==========================================================================
    // Learn Spot Project Card Modal Handlers
    // ==========================================================================
    const learnSpotProjectModal = document.getElementById("learnSpotProjectModal");
    const learnSpotCard = document.getElementById("learnSpotProjectCard");
    const closeLearnSpotModalBtn = document.getElementById("closeLearnSpotModalBtn");
    const cancelLearnSpotModalBtn = document.getElementById("cancelLearnSpotModalBtn");

    function openLearnSpotModal(e) {
        if (e.target.closest("a")) return;
        e.preventDefault();
        learnSpotProjectModal.classList.add("open");
        document.body.style.overflow = "hidden";
    }

    function closeLearnSpotModal() {
        learnSpotProjectModal.classList.remove("open");
        document.body.style.overflow = "";
    }

    if (learnSpotCard) {
        learnSpotCard.addEventListener("click", openLearnSpotModal);
    }

    if (closeLearnSpotModalBtn) closeLearnSpotModalBtn.addEventListener("click", closeLearnSpotModal);
    if (cancelLearnSpotModalBtn) cancelLearnSpotModalBtn.addEventListener("click", closeLearnSpotModal);

    if (learnSpotProjectModal) {
        learnSpotProjectModal.addEventListener("click", (e) => {
            if (e.target === learnSpotProjectModal) closeLearnSpotModal();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && learnSpotProjectModal && learnSpotProjectModal.classList.contains("open")) {
            closeLearnSpotModal();
        }
    });

    // ==========================================================================
    // AES Project Card Modal Handlers
    // ==========================================================================
    const aesProjectModal = document.getElementById("aesProjectModal");
    const aesCard = document.getElementById("aesProjectCard");
    const closeAesModalBtn = document.getElementById("closeAesModalBtn");
    const cancelAesModalBtn = document.getElementById("cancelAesModalBtn");

    function openAesModal(e) {
        if (e.target.closest("a")) return;
        e.preventDefault();
        aesProjectModal.classList.add("open");
        document.body.style.overflow = "hidden";
    }

    function closeAesModal() {
        aesProjectModal.classList.remove("open");
        document.body.style.overflow = "";
    }

    if (aesCard) {
        aesCard.addEventListener("click", openAesModal);
    }

    if (closeAesModalBtn) closeAesModalBtn.addEventListener("click", closeAesModal);
    if (cancelAesModalBtn) cancelAesModalBtn.addEventListener("click", closeAesModal);

    if (aesProjectModal) {
        aesProjectModal.addEventListener("click", (e) => {
            if (e.target === aesProjectModal) closeAesModal();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && aesProjectModal && aesProjectModal.classList.contains("open")) {
            closeAesModal();
        }
    });

    // ==========================================================================
    // Certifications Modal Handlers (1 to 6)
    // ==========================================================================
    for (let i = 1; i <= 6; i++) {
        const certCard = document.getElementById(`certCard${i}`);
        const certModal = document.getElementById(`certModal${i}`);
        const closeCertBtn = document.getElementById(`closeCertModal${i}`);
        const cancelCertBtn = document.getElementById(`cancelCertModal${i}`);

        if (certCard && certModal) {
            certCard.addEventListener("click", (e) => {
                if (e.target.closest("a")) return;
                e.preventDefault();
                certModal.classList.add("open");
                document.body.style.overflow = "hidden";
            });

            const closeThisModal = () => {
                certModal.classList.remove("open");
                document.body.style.overflow = "";
            };

            if (closeCertBtn) closeCertBtn.addEventListener("click", closeThisModal);
            if (cancelCertBtn) cancelCertBtn.addEventListener("click", closeThisModal);

            certModal.addEventListener("click", (e) => {
                if (e.target === certModal) closeThisModal();
            });

            document.addEventListener("keydown", (e) => {
                if (e.key === "Escape" && certModal.classList.contains("open")) {
                    closeThisModal();
                }
            });
        }
    }
});
