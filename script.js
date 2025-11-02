// Dark Mode Toggle
document.getElementById("toggleDarkMode").addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});

// Skill Progress Circles
document.querySelectorAll(".circle").forEach(circle => {
    let percent = circle.getAttribute("data-percent");
    circle.innerHTML = percent + "%";
});
