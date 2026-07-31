
let count = 0;


let incrementClicks = 0;
let decrementClicks = 0;


function inc() {
    count++;
    incrementClicks++;

    document.getElementById("count").innerHTML = count;
    document.getElementById("incCount").innerHTML = incrementClicks;
}

// Decrement function
function dec() {
    count--;
    decrementClicks++;

    document.getElementById("count").innerHTML = count;
    document.getElementById("decCount").innerHTML = decrementClicks;
}