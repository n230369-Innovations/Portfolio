const text = "Dynamic";
const typing = document.getElementById("typing");
let index = 0;
function typeEffect() {
    if (index < text.length) {
        typing.textContent += text[index];
        index++;
        setTimeout(typeEffect, 150);
    }
}
typeEffect();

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
// theme
const themeBtn = document.getElementById("themeBtn");
if (themeBtn) {
    themeBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }
        else {
            themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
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
document.querySelectorAll(".navcontainer a").forEach(link => {
    link.addEventListener("click", function () {
        navContainer.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
    }
    )
});
// profile
const profile = document.getElementById("profile");

profile.addEventListener("click", () => {
    profile.classList.toggle("active");
}); 

// scroll btn
const topBtn = document.getElementById("topBtn");
// Show button when scrolling
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } 
    else {
        topBtn.style.display = "none";
    }
});
// Scroll to top when clicked
topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});