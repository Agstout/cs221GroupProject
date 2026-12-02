const generateBtn = document.getElementById("generateBtn");
const colorGrid = document.getElementById("colorGrid");
const themeBtn = document.getElementById("themeBtn");

<<<<<<< HEAD
const decreaseBtn = document.getElementById("decreaseBtn");
const increaseBtn = document.getElementById("increaseBtn");
const paletteSizeDisplay = document.getElementById("paletteSize");

let paletteSize = 8;

// Generate a random HEX color
function generateRandomColor() {
    const randomColor = Math.floor(Math.random() * 16777215).toString(16);
    return "#" + randomColor.padStart(6, "0");
}

// Get RGB value and color name from The Color API
// https://www.thecolorapi.com/docs
async function getColorInfo(color, rgbValue, colorName) {
    try {
        const response = await fetch(
            `https://www.thecolorapi.com/id?hex=${color.replace("#", "")}`
        );

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        rgbValue.textContent = data.rgb.value;
        colorName.textContent = data.name.value;

    } catch (error) {
        console.log("Error getting color information:", error);
        rgbValue.textContent = "RGB Unavailable";
        colorName.textContent = "Name Unavailable";
    }
}

=======
// Generate a random HEX color
function generateRandomColor() {
    const randomColor = Math.floor(
        Math.random() * 16777215
    ).toString(16);
    return "#" + randomColor.padStart(6, "0");
}

>>>>>>> 1707ae186e04abcd85a3e278aa546567c8bb77f8
// Generate the color palette
function generatePalette() {
    // Clear previous colors
    colorGrid.innerHTML = "";

<<<<<<< HEAD
    // Generate colors based on selected palette size
    for (let i = 0; i < paletteSize; i++) {
        const color = generateRandomColor();

=======
    // Generate 8 random colors
    for (let i = 0; i < 8; i++) {
        const color = generateRandomColor();
>>>>>>> 1707ae186e04abcd85a3e278aa546567c8bb77f8
        // Color card
        const colorCard = document.createElement("div");
        colorCard.classList.add("color-card");

        // Color box
        const colorBox = document.createElement("div");

        colorBox.style.backgroundColor = color;
<<<<<<< HEAD
        colorBox.style.height = "150px";
        colorBox.style.width = "90%";
        colorBox.style.flexShrink = "0";
        colorBox.style.borderRadius = "12px 12px 0 0";

        // Color information box
        const colorCode = document.createElement("div");
        colorCode.classList.add("color-code");

        // HEX code
        const hexCode = document.createElement("span");
        hexCode.classList.add("hex-code");
        hexCode.textContent = color;

        // RGB value
        const rgbValue = document.createElement("span");
        rgbValue.classList.add("rgb-value");
        rgbValue.textContent = "Loading RGB...";

        // Color name
        const colorName = document.createElement("span");
        colorName.classList.add("color-name");
        colorName.textContent = "Loading name...";

        // Color box
        colorCode.appendChild(hexCode);
        colorCode.appendChild(rgbValue);
        colorCode.appendChild(colorName);

        // Color card
        colorCard.appendChild(colorBox);
        colorCard.appendChild(colorCode);
        colorGrid.appendChild(colorCard);

        // Get information for generated color
        getColorInfo(color, rgbValue, colorName);
    }
}

// Update the palette size display
function updatePaletteSize() {
    paletteSizeDisplay.textContent = paletteSize;
}

if (decreaseBtn) {
    decreaseBtn.addEventListener("click", function() {

        if (paletteSize > 1) {
            paletteSize--;
            updatePaletteSize();
        }
    });
}

if (increaseBtn) {
    increaseBtn.addEventListener("click", function() {

        if (paletteSize < 8) {
            paletteSize++;

            updatePaletteSize();
        }
    });
}

=======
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

>>>>>>> 1707ae186e04abcd85a3e278aa546567c8bb77f8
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