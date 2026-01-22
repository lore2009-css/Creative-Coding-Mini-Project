let secret = Math.floor(Math.random() * 100) + 1;

function check() {
    let g = Number(document.getElementById("guess").value);
    let result = document.getElementById("result");

    if (g === secret) {
        result.innerText = "🎉 Correct!";
    } else if (g < secret) {
        result.innerText = "Too low!";
    } else {
        result.innerText = "Too high!";
    }
}
