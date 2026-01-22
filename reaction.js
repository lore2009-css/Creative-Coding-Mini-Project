let startTime;
let ready = false;

function clickButton() {
    if (!ready) {
        document.body.style.background = "red";
        document.getElementById("text").innerText = "Wait...";
        ready = true;

        setTimeout(() => {
            document.body.style.background = "green";
            startTime = Date.now();
            document.getElementById("text").innerText = "CLICK!";
        }, Math.random() * 3000 + 1000);
    } else {
        let reaction = Date.now() - startTime;
        document.getElementById("text").innerText = `Your time: ${reaction} ms`;
        document.body.style.background = "#f2f2f2";
        ready = false;
    }
}
