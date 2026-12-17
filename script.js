
// Dark and light mode

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }

});

// Mobile navigation

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    menuBtn.textContent =
        navLinks.classList.contains("show") ? "✖" : "☰";

});

// Close menu after clicking a link

document.querySelectorAll("#navLinks a").forEach(function(link) {

    link.addEventListener("click", function() {
        navLinks.classList.remove("show");
        menuBtn.textContent = "☰";
    });

});

// Automatically update copyright year

document.querySelector("footer p").innerHTML =
    `© ${new Date().getFullYear()} Your Name | All Rights Reserved`;

