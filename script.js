
let btn = document.querySelector(".btn");
let container = document.querySelector(".container");
let isDrag = false;
let isEraserMode = false;
let eraserBtn = document.querySelector(".eraser");
let resetBtn = document.querySelector(".reset");

// make a reset button
resetBtn.addEventListener("click", ()=> {
    location.reload();
});

// make a function to do that
function addSquare() {

    let container = document.querySelector(".container");
    // make it 16 x 16
    let side = 16;
    let size = 100 / side;

    let squareNumHor = 1;
    for (let i = 0; i < 16; i++) {
        for (let j = 0; j < 16; j++) {

            const square = document.createElement("div");
            square.classList.add("square");
            square.innerText = squareNumHor++;

            // apply the new dimensions;
            square.style.width = `${size}%`;
            square.style.height = `${size}%`;

            // append it to the container
            square.style.aspectRatio = "1 / 1";
            container.appendChild(square);
        }
    }
}

window.addEventListener("DOMContentLoaded", addSquare);


// make hover:
function createTrail(e) {
    const particle = document.createElement("div");
    particle.classList.add("trail");

    // position the mouse
    particle.style.left = `${e.pageX}px`;
    particle.style.top = `${e.pageY}px`;
    document.body.appendChild(particle);

    // Trigger Css
    requestAnimationFrame(() => {
        particle.classList.add("fade");
    })

    setTimeout(() => {
        particle.remove();
    }, 500);

    let square = e.target;
    let red = Math.floor(Math.random() * 256);
    let blue = Math.floor(Math.random() * 256);
    let green = Math.floor(Math.random() * 256);

    if(!isEraserMode){
        square.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
    } else {
        square.style.backgroundColor = "";
    }
};

container.addEventListener("mousedown", (e)=>{
    isDrag = true;
    createTrail(e);
});

container.addEventListener("mousemove", (e)=> {
    if(!isDrag) return;
    createTrail(e);
});

window.addEventListener("mouseup", () => {
    isDrag = false;
});


// add a function to change the grid layout


btn.addEventListener("click", (e) => {
    let value = "";

    value = document.querySelector("input").value;
    if (parseInt(value) > 100) {
        alert("Enter a number <= 100!");
    }
    // now change the size
    value = parseInt(value);
    let size = 100 / parseInt(value);

    // clear the container
    container.innerHTML = "";

    let squareNumHor = 1;
    // create new grids
    for (let i = 0; i < value; i++) {
        for (let j = 0; j < value; j++) {
            const square = document.createElement("div");
            square.classList.add("square");
            square.innerHTML = squareNumHor++;

            // apply the new dimensions;
            square.style.width = `${size}%`;
            square.style.height = `${size}%`;

            // append it to the container
            square.style.aspectRatio = "1 / 1";
            container.appendChild(square);

        }
    }
});

eraserBtn.addEventListener("click", () => {
    isEraserMode = !isEraserMode;
    eraserBtn.style.filter = isEraserMode ? "brightness(0.7)" : "none";
});