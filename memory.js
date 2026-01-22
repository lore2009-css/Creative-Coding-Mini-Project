const colors = ["red", "blue", "green", "yellow", "purple", "orange"];
let cards = [...colors, ...colors].sort(() => 0.5 - Math.random());

const grid = document.getElementById("grid");
let first = null;
let second = null;
let lock = false;

cards.forEach(color => {
    const card = document.createElement("div");
    card.classList.add("card", "hidden");
    card.dataset.color = color;

    card.addEventListener("click", () => {
        if (lock || card === first) return;

        card.style.background = color;

        if (!first) {
            first = card;
        } else {
            second = card;
            lock = true;

            if (first.dataset.color === second.dataset.color) {
                first = null;
                second = null;
                lock = false;
            } else {
                setTimeout(() => {
                    first.style.background = "gray";
                    second.style.background = "gray";
                    first = null;
                    second = null;
                    lock = false;
                }, 800);
            }
        }
    });

    grid.appendChild(card);
});
