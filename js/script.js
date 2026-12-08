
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

const menuBtn = document.getElementById("menuBtn");
const navContainer = document.getElementById("navContainer");

menuBtn.addEventListener("click", function () {

    navContainer.classList.toggle("active");

    const isOpen = navContainer.classList.contains("active");

    menuBtn.setAttribute("aria-expanded", isOpen);

});

// Close menu after clicking a link

document.querySelectorAll(".navcontainer a").forEach(link => {

    link.addEventListener("click", function () {
        navContainer.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
    });

});
