// Welcome message in browser console
console.log("Welcome to my Personal Portfolio!");

// Display current year in footer
const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML = `
        <p>© ${new Date().getFullYear()} My Personal Portfolio. All Rights Reserved.</p>
    `;
}

// Smooth navigation feedback
const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        console.log("Navigating to: " + link.textContent);
    });
});