// ==========================
// MOBILE NAVIGATION
// ==========================

const menuToggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("show");
        });

    // Close menu after clicking a navigation link
    const links=navLinks.querySelectorAll("a");

    links.forEach(function (link) {
            link.addEventListener("click", function () {
                    navLinks.classList.remove("show");
                });
        });
}


// ==========================
// AUTOMATIC COPYRIGHT YEAR
// ==========================

const yearElements=document.querySelectorAll(".year");

yearElements.forEach(function (element) {
        element.textContent=new Date().getFullYear();
    });