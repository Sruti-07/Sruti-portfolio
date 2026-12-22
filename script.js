
// Welcome Message

console.log("Welcome to Sruti's Portfolio!");


// Navigation Click Events

const navLinks = document.querySelectorAll("nav ul a");

navLinks.forEach(link => {

    link.addEventListener("click", function() {

        console.log(
            "You selected: " + this.textContent
        );

    });

});


// Project Card Interaction

const projectCard = document.querySelector(".project-card");

projectCard.addEventListener("mouseenter", function() {
    console.log("Library Management System Project");
});


// Footer Year Update

const footer = document.querySelector("footer p");

footer.innerHTML =
    `© ${new Date().getFullYear()} Jannila Sruti | All Rights Reserved`;


