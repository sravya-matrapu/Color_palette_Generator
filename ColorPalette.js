const generateBtn = document.querySelector(".GenerateBtn");
const paletteContainer = document.querySelector(".colorsContainer");

generateBtn.addEventListener("click", generateColors);
function generateColors(){
    const colors = [];
    for(let i=0; i<5;i++){
        colors.push(generateRandomColor());
    }
    updateColorPalette(colors);
}
function generateRandomColor(){
    const letters = "0123456789ABCDEF";
    let color ="#";
    for(let i=0;i<6;i++){
        color += letters[Math.floor(Math.random()*16)];
    }
    return color
}
function updateColorPalette(colors){
    paletteContainer.innerHTML = "";
    colors.forEach((color) => {
        const indiColor = document.createElement("div");
        indiColor.classList.add("indiColor");

        const colorSection = document.createElement("div");
        colorSection.classList.add("colorSection");
        colorSection.style.backgroundColor = color;

        const colorCode = document.createElement("div");
        colorCode.classList.add("colorCode");

        const colorCodeSpan = document.createElement("span");
        colorCodeSpan.classList.add("colorCodeSpan");
        colorCodeSpan.textContent = color;

        const copyIcon = document.createElement("i");
        copyIcon.classList.add("far", "fa-copy", "copyBtn");
        copyIcon.title = "Copy to clipboard"

        colorCode.append(colorCodeSpan,copyIcon);
        indiColor.append(colorSection,colorCode);
        paletteContainer.appendChild(indiColor)

        copyIcon.addEventListener("click", ()=>{
            navigator.clipboard.writeText(color);
            alert(`Color ${color} copied to clipboard.`)
        });
    });
}
generateColors();
