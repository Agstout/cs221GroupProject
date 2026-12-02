const generateBtn = document.getElementById("generateBtn");
const colorGrid = document.getElementById("colorGrid");
const themeBtn = document.getElementById("themeBtn");

// Generate a random HEX color
function generateRandomColor() {
    const randomColor = Math.floor(
        Math.random() * 16777215
    ).toString(16);
    return "#" + randomColor.padStart(6, "0");
}

// Generate the color palette
function generatePalette() {
    // Clear previous colors
    colorGrid.innerHTML = "";

    // Generate 8 random colors
    for (let i = 0; i < 8; i++) {
        const color = generateRandomColor();
        // Color card
        const colorCard = document.createElement("div");
        colorCard.classList.add("color-card");

        // Color box
        const colorBox = document.createElement("div");

        colorBox.style.backgroundColor = color;
        colorBox.style.height = "180px";
        colorBox.style.width = "90%";
        colorBox.style.borderRadius = "12px 12px 0 0";

        // HEX code label
        const colorCode = document.createElement("span");

        colorCode.classList.add("color-code");
        colorCode.textContent = color;

        colorCard.appendChild(colorBox);
        colorCard.appendChild(colorCode);

        colorGrid.appendChild(colorCard);
    }
}

// Generate button
if (generateBtn) {
    generateBtn.addEventListener("click", generatePalette);
}

// Dark/Light mode
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-theme");
}

if (themeBtn) {
    themeBtn.addEventListener("click", function() {
        document.body.classList.toggle("dark-theme");

        // Save selected theme
        if (document.body.classList.contains("dark-theme")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }
    });
}

// Generate palette when site loads
if (colorGrid) {
    generatePalette();
}