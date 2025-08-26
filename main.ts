game.splash("Enter the number")
let Number2 = game.askForNumber("")
if (Number2 > 0) {
    game.splash("Positive Number")
} else if (Number2 < 0) {
    game.splash("Negative Number")
} else {
    game.splash("It is Zero")
}
