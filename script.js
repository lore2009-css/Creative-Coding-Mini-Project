// Habit Counter
let count = 0;

function increase() {
    count++;
    document.getElementById("count").innerText = count;
}

function reset() {
    count = 0;
    document.getElementById("count").innerText = count;
}

// Mood Changer
function setMood(mood) {
    if (mood === "calm") {
        document.body.style.backgroundColor = "#cce7e8";
    } else if (mood === "energy") {
        document.body.style.backgroundColor = "#ffe066";
    } else if (mood === "dark") {
        document.body.style.backgroundColor = "#1e1e1e";
        document.body.style.color = "white";
    }
}

// Reflection
function saveReflection() {
    let text = document.getElementById("reflection").value;
    document.getElementById("saved").innerText = "Reflection saved ✔️";
}
