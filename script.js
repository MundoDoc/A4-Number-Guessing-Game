function startGame() {
    let rand = Math.floor(Math.random() * 10) + 1;
    let maxAttempts = 3;


    for (let index = 0; index < maxAttempts; index++ ) {
        let userInput = Number(prompt("Guess a number between 1 and 10"));
        if (userInput === rand) {
            alert("Correct guess!");
            return;
        }
        else if (userInput > rand) {
            alert("your guess is too high");
        }
        else {
            alert("your guess is too low");
        }
    }
    alert("Game Over! The number was: " + rand);
}