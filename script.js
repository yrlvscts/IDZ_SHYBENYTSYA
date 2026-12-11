let words = [
    "ПРОГРАМА", "КНИГА", "МІСТО", "ВІКНО", "СОНЦЕ",
    "КВІТКА", "МОЛОКО", "МАГАЗИН", "СТУДЕНТ", "ХАРКІВ",
    "МАЛЮНОК", "КЛАВІАТУРА", "ВУЛИЦЯ", "УКРАЇНА", "СЕРЕДА"
];

let alphabet = "АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ";
let word = "";
let letters = "";
let errors = 0;
let finished = false;

let wordText = document.getElementById("word");
let input = document.getElementById("letter");
let errorsText = document.getElementById("errors");
let message = document.getElementById("message");
let checkButton = document.getElementById("check");
let form = document.getElementById("form");
let newButton = document.getElementById("new");

let answerInput = document.getElementById("answer");
let answerButton = document.getElementById("answerButton");

let canvas = document.getElementById("picture");
let ctx = canvas.getContext("2d");

// Початок нової гри.
function startGame() {
    let number = Math.floor(Math.random() * words.length);
    word = words[number];

    letters = "";
    errors = 0;
    finished = false;

    wordText.textContent = "";

    for (let i = 0; i < word.length; i++) {
        wordText.textContent += "_ ";
    }

    errorsText.textContent = 0;
    message.textContent = "";

    input.value = "";
    input.disabled = false;
    checkButton.disabled = false;

    answerInput.value = "";
    answerInput.disabled = false;
    answerButton.disabled = false;

    draw();
}

// Перевірка однієї літери.
function checkLetter() {
    if (finished) {
        return;
    }

    let letter = input.value.toUpperCase();
    input.value = "";

    if (letter.length != 1 || alphabet.indexOf(letter) == -1) {
        return;
    }

    if (letters.indexOf(letter) != -1) {
        return;
    }

    letters += letter;
    message.textContent = "";

    if (word.indexOf(letter) == -1) {
        errors++;
    }

    errorsText.textContent = errors;

    let result = "";

    for (let i = 0; i < word.length; i++) {
        if (letters.indexOf(word[i]) != -1) {
            result += word[i] + " ";
        } else {
            result += "_ ";
        }
    }

    wordText.textContent = result;

    if (result.indexOf("_") == -1) {
        message.textContent = "Ви виграли!";
        finished = true;
    } else if (errors == 6) {
        wordText.textContent = word;
        message.textContent = "Ви програли. Слово: " + word;
        finished = true;
    }

    if (finished) {
        input.disabled = true;
        checkButton.disabled = true;
        answerInput.disabled = true;
        answerButton.disabled = true;
    }

    draw();
}

// Дострокова відповідь повним словом.
function checkWord() {
    if (finished) {
        return;
    }

    let answer = answerInput.value.trim().toUpperCase();

    if (answer == "") {
        return;
    }

    if (answer == word) {
        wordText.textContent = word;
        message.textContent = "Ви виграли!";
        finished = true;

        input.disabled = true;
        checkButton.disabled = true;
        answerInput.disabled = true;
        answerButton.disabled = true;
    } else {
        message.textContent = "Неправильне слово. Спробуйте ще.";
    }
}

// Малювання шибениці.
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 3;
    ctx.strokeStyle = "black";

    // Опора, стовп, перекладина та мотузка.
    ctx.beginPath();
    ctx.moveTo(20, 215);
    ctx.lineTo(160, 215);
    ctx.moveTo(50, 215);
    ctx.lineTo(50, 20);
    ctx.lineTo(140, 20);
    ctx.lineTo(140, 45);
    ctx.stroke();

    // Голова.
    if (errors >= 1) {
        ctx.beginPath();
        ctx.arc(140, 65, 20, 0, Math.PI * 2);
        ctx.stroke();
    }

    ctx.beginPath();

    // Тулуб.
    if (errors >= 2) {
        ctx.moveTo(140, 85);
        ctx.lineTo(140, 145);
    }

    // Перша рука.
    if (errors >= 3) {
        ctx.moveTo(140, 100);
        ctx.lineTo(110, 125);
    }

    // Друга рука.
    if (errors >= 4) {
        ctx.moveTo(140, 100);
        ctx.lineTo(170, 125);
    }

    // Перша нога.
    if (errors >= 5) {
        ctx.moveTo(140, 145);
        ctx.lineTo(115, 185);
    }

    // Друга нога.
    if (errors >= 6) {
        ctx.moveTo(140, 145);
        ctx.lineTo(165, 185);
    }

    ctx.stroke();
}

// Перевірка літери через форму.
form.onsubmit = function (event) {
    event.preventDefault();
    checkLetter();
};

// Перевірка повного слова кнопкою.
answerButton.onclick = checkWord;

// Нова гра.
newButton.onclick = startGame;

startGame();
