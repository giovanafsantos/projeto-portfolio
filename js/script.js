console.log("JavaScript está a funcionar!");

const footerText = document.getElementById("footer-text");

if (footerText) {
    footerText.textContent = "© " + new Date().getFullYear() + " Giovana Figueiredo";
}