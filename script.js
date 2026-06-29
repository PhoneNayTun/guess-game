let target = 0;
let attempt = 0;
const maxAttempt = 5;

const guessInput = document.getElementById("guess-value");
const guessBtn = document.getElementById("guess-btn");
const restartBtn = document.getElementById("restart-btn");
const attemptSpan = document.getElementById("attempt");
const result = document.getElementById("result");

function isNumeric(value) {
    return !isNaN(value) && value.trim() !== "";
}

guessInput.value = "";
guessBtn.style.display = "none";
restartBtn.style.display = "inline-block";
attemptSpan.innerHTML = "0";
result.innerHTML = "";

restartBtn.onclick = function () {
    target = Math.floor(Math.random() * 20) + 1;
    attempt = 0;
    attemptSpan.innerHTML = "0";
    result.innerHTML = "";
    guessInput.value = "";
    restartBtn.style.display = "none";
    guessBtn.style.display = "inline-block";
    guessInput.focus();
};

guessBtn.onclick = function () {
    let value = guessInput.value;

    if (!isNumeric(value)) {
        return;
    }

    value = Number(value);

    attempt++;
    attemptSpan.innerHTML = attempt;

    if (value > target) {
        result.innerHTML = value + " is too high";
    } else if (value < target) {
        result.innerHTML = value + " is too low";
    } else {
        result.innerHTML = "You WIN";
        guessBtn.style.display = "none";
        restartBtn.style.display = "inline-block";
    }

    if (attempt >= maxAttempt && value !== target) {
        result.innerHTML = "You LOSE";
        guessBtn.style.display = "none";
        restartBtn.style.display = "inline-block";
    }

    guessInput.value = "0";
    guessInput.focus();
};