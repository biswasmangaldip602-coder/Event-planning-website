// JavaScript for the interactive gallery
document.getElementById("toggleGallery").addEventListener("click", function() {
    let images = document.querySelectorAll(".gallery-item");
    images.forEach(function(img) {
        img.style.width = "200px"; // Expanding image size on click
        img.style.height = "200px"; // Expanding image size on click
    });
    this.textContent = "Show Less"; // Change button text
    this.removeEventListener("click", arguments.callee); // Disable further clicks
});
