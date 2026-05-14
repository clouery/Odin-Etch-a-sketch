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
let container = document.querySelector(".container");

container.addEventListener("mouseover", (e) => {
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
})


// add a function to change the grid layout

let btn = document.querySelector(".btn");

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
