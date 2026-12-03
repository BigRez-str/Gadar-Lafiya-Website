
document.addEventListener("DOMContentLoaded", function () {

    console.log("Gadar Lafiya Solutions website loaded successfully.");

    const navigationLinks = document.querySelectorAll(".nav-links a");

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("Navigation:", link.textContent);
        });
    });

});

