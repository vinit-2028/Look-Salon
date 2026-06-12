/* ==========================================================================
   LOOK SALON - INTERACTIVE JAVASCRIPT
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. MOBILE MENU TOGGLE
    // ==========================================
    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const mobileLinks = document.querySelectorAll(".mobile-menu a");

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener("click", () => {
            menuBtn.classList.toggle("active");
            mobileMenu.classList.toggle("active");
        });

        mobileLinks.forEach(link => {
            link.addEventListener("click", () => {
                menuBtn.classList.remove("active");
                mobileMenu.classList.remove("active");
            });
        });
    }

    // ==========================================
    // 2. STICKY HEADER ON SCROLL
    // ==========================================
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // ==========================================
    // 3. SERVICE FILTER TABS
    // ==========================================
    const tabBtns = document.querySelectorAll(".tab-btn");
    const serviceItems = document.querySelectorAll(".service-item");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-tab");

            serviceItems.forEach(item => {
                if (filterValue === "all" || item.getAttribute("data-category") === filterValue) {
                    item.style.display = "flex";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });

    // ==========================================
    // 4. ANIMATED NUMBERS COUNTER
    // ==========================================
    const counters = document.querySelectorAll(".counter");
    
    const startCounting = (counter) => {
        const target = +counter.getAttribute("data-target");
        const speed = 200; // lower number = faster
        const increment = target / speed;

        const updateCount = () => {
            const count = +counter.innerText;
            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    };

    // Intersection Observer to trigger counter when visible
    const observerOptions = {
        threshold: 0.5
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounting(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    // ==========================================
    // 5. STEP-BY-STEP BOOKING WIZARD LOGIC
    // ==========================================
    const steps = document.querySelectorAll(".progress-step");
    const panels = document.querySelectorAll(".wizard-panel");
    const nextBtns = document.querySelectorAll(".next-step");
    const prevBtns = document.querySelectorAll(".prev-step");
    
    // Booking Form State Variables
    let selectedServices = [];
    let totalPrice = 0;
    let selectedDate = "";
    let selectedTime = "";

    // Step 1 Checkbox Change Listener
    const serviceCheckboxes = document.querySelectorAll('input[name="services"]');
    const totalPriceDisplay = document.getElementById("totalPriceDisplay");
    const step1NextBtn = document.querySelector('.wizard-panel[data-panel="1"] .next-step');

    serviceCheckboxes.forEach(checkbox => {
        checkbox.addEventListener("change", () => {
            selectedServices = [];
            totalPrice = 0;

            serviceCheckboxes.forEach(cb => {
                if (cb.checked) {
                    selectedServices.push(cb.value);
                    totalPrice += parseInt(cb.getAttribute("data-price"));
                }
            });

            // Update price text
            totalPriceDisplay.textContent = `₹${totalPrice}`;

            // Enable next button if at least one service selected
            if (selectedServices.length > 0) {
                step1NextBtn.removeAttribute("disabled");
            } else {
                step1NextBtn.setAttribute("disabled", "true");
            }
        });
    });

    // Step 2 Date & Time Selection
    const dateInput = document.getElementById("bookingDate");
    const timeSlots = document.querySelectorAll(".time-slot");
    const step2NextBtn = document.getElementById("dateNextBtn");

    // Restrict date input to today or future dates
    if (dateInput) {
        const today = new Date().toISOString().split("T")[0];
        dateInput.setAttribute("min", today);
        dateInput.addEventListener("change", (e) => {
            selectedDate = e.target.value;
            validateStep2();
        });
    }

    timeSlots.forEach(slot => {
        slot.addEventListener("click", () => {
            timeSlots.forEach(s => s.classList.remove("selected"));
            slot.classList.add("selected");
            selectedTime = slot.getAttribute("data-time");
            validateStep2();
        });
    });

    function validateStep2() {
        if (selectedDate && selectedTime) {
            step2NextBtn.removeAttribute("disabled");
        } else {
            step2NextBtn.setAttribute("disabled", "true");
        }
    }

    // Step Navigation Handlers
    nextBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const currentPanel = btn.closest(".wizard-panel");
            const currentStepNum = parseInt(currentPanel.getAttribute("data-panel"));
            const nextStepNum = currentStepNum + 1;

            if (nextStepNum === 3) {
                updateBookingSummary();
            }

            goToStep(nextStepNum);
        });
    });

    prevBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const currentPanel = btn.closest(".wizard-panel");
            const currentStepNum = parseInt(currentPanel.getAttribute("data-panel"));
            goToStep(currentStepNum - 1);
        });
    });

    function goToStep(stepNum) {
        // Hide all panels, show next
        panels.forEach(panel => panel.classList.remove("active"));
        document.querySelector(`.wizard-panel[data-panel="${stepNum}"]`).classList.add("active");

        // Update progress bar UI
        steps.forEach(step => {
            const stepIndex = parseInt(step.getAttribute("data-step"));
            if (stepIndex < stepNum) {
                step.classList.add("completed");
                step.classList.remove("active");
            } else if (stepIndex === stepNum) {
                step.classList.add("active");
                step.classList.remove("completed");
            } else {
                step.classList.remove("active", "completed");
            }
        });
    }

    function updateBookingSummary() {
        document.getElementById("summaryServices").textContent = selectedServices.join(", ");
        document.getElementById("summaryDateTime").textContent = `${selectedDate} at ${selectedTime}`;
        document.getElementById("summaryTotal").textContent = `₹${totalPrice}`;
    }

    // ==========================================
    // 6. WHATSAPP BOOKING REDIRECT
    // ==========================================
    const bookWhatsAppBtn = document.getElementById("bookWhatsAppBtn");

    if (bookWhatsAppBtn) {
        bookWhatsAppBtn.addEventListener("click", () => {
            const clientName = document.getElementById("bookingName").value.trim();
            const clientPhone = document.getElementById("bookingPhone").value.trim();

            if (!clientName || !clientPhone) {
                alert("Please fill in both your Name and Phone Number to book.");
                return;
            }

            // Format WhatsApp Message using bold formatting
            const message = 
`*LOOK SALON - NEW APPOINTMENT REQUEST*

*Guest Name:* ${clientName}
*Phone:* ${clientPhone}
*Services Selected:*
${selectedServices.map(s => `- ${s}`).join("\n")}

*Preferred Date:* ${selectedDate}
*Preferred Time:* ${selectedTime}
*Total Estimated:* ₹${totalPrice}

_Please confirm my grooming slot. Thank you!_`;

            // Yedenipani, Sangli Lookout Salon Number
            const whatsappNumber = "918956160337";
            const encodedText = encodeURIComponent(message);
            const waUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

            // Open in new tab
            window.open(waUrl, "_blank");
        });
    }
});