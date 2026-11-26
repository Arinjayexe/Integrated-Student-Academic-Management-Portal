
/* ==========================================
   EDUSPHERE - STUDENT ACADEMIC PORTAL
   Main JavaScript File
========================================== */


/* ==========================================
   1. CURRENT DATE
========================================== */

const currentDate = document.getElementById("currentDate");

if (currentDate) {
    const today = new Date();

    currentDate.textContent = today.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}


/* ==========================================
   2. NOTIFICATION BUTTON
========================================== */

const notificationBtn = document.getElementById("notificationBtn");

if (notificationBtn) {
    notificationBtn.addEventListener("click", function () {
        alert("You are all caught up! No new notifications.");
    });
}


/* ==========================================
   3. ASSIGNMENT FILTER SYSTEM
========================================== */

const assignmentFilters = document.querySelectorAll(".assignment-filter");

const assignmentCards = document.querySelectorAll(
    ".assignment-page-card"
);

assignmentFilters.forEach(function (filter) {

    filter.addEventListener("click", function () {

        // Remove active class from all filters
        assignmentFilters.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // Activate selected filter
        this.classList.add("active");

        // Get selected filter value
        const selectedFilter = this.dataset.filter;

        // Filter assignment cards
        assignmentCards.forEach(function (card) {

            const status = card.dataset.status;

            if (
                selectedFilter === "all" ||
                selectedFilter === status
            ) {
                card.hidden = false;
            } else {
                card.hidden = true;
            }

        });

    });

});


/* ==========================================
   4. SIDEBAR ACTIVE NAVIGATION
========================================== */

const navLinks = document.querySelectorAll(".sidebar-nav .nav-link");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (nav) {
            nav.classList.remove("active");
        });

        this.classList.add("active");

    });

});


/* ==========================================
   5. CARD HOVER EFFECT SUPPORT
========================================== */

const dashboardCards = document.querySelectorAll(
    ".stat-card, .class-card, .announcement-card"
);

dashboardCards.forEach(function (card) {

    card.addEventListener("mouseenter", function () {
        this.style.transition = "0.3s ease";
    });

});


/* ==========================================
   6. CONSOLE MESSAGE
========================================== */

console.log(
    "EduSphere Student Academic Portal Loaded Successfully!"
);

console.log(
    "Learn. Progress. Succeed."
);


/* ==========================================
   END OF EDUSPHERE JAVASCRIPT
========================================== */
