
// =====================================
// 1. TIME-BASED GREETING
// =====================================

const timeWish = document.getElementById("timewish");

const currentHour = new Date().getHours();

if (timeWish) {
    if (currentHour < 12) {
        timeWish.innerText = "Morning";
    }
    else if (currentHour < 16) {
        timeWish.innerText = "Afternoon";
    }
    else {
        timeWish.innerText = "Evening";
    }
}


// =====================================
// 2. DARK / LIGHT THEME TOGGLE
// =====================================

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
    themeBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeBtn.innerText = "Light";
        }
        else {
            themeBtn.innerText = "Dark";
        }

    });
}


// =====================================
// 3. HAMBURGER MENU
// =====================================

const menuBtn = document.getElementById("menuBtn");
const navContainer = document.getElementById("navContainer");

if (menuBtn && navContainer) {

    menuBtn.addEventListener("click", function () {

        navContainer.classList.toggle("active");

        if (navContainer.classList.contains("active")) {
            menuBtn.innerText = "✕";
            menuBtn.setAttribute("aria-expanded", "true");
        }
        else {
            menuBtn.innerText = "☰";
            menuBtn.setAttribute("aria-expanded", "false");
        }

    });


    // Close menu after clicking a link

    const navLinks = document.querySelectorAll(".navcontainer nav a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navContainer.classList.remove("active");

            menuBtn.innerText = "☰";
            menuBtn.setAttribute("aria-expanded", "false");

        });

    });


    // Close menu when clicking outside

    document.addEventListener("click", function (event) {

        if (
            !navContainer.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {

            navContainer.classList.remove("active");

            menuBtn.innerText = "☰";
            menuBtn.setAttribute("aria-expanded", "false");

        }

    });

}
