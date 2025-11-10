// --- Chapter 26-30 ---

// Question 1
// Positive integer operations
var posNum = +prompt("Q1 (26-30): Enter a positive floating point number:", "3.45214");
document.write("<h2>Positive Number Math:</h2>");
if (posNum > 0) {
    document.write("number: " + posNum + "<br>");
    document.write("round off value: " + Math.round(posNum) + "<br>");
    document.write("floor value: " + Math.floor(posNum) + "<br>");
    document.write("ceil value: " + Math.ceil(posNum) + "<br>");
} else {
    document.write("You did not enter a positive number.<br>");
}
document.write("<hr>");

// Question 2
// Negative integer operations
var negNum = +prompt("Q2 (26-30): Enter a negative floating point number:", "-2.673");
document.write("<h2>Negative Number Math:</h2>");
if (negNum < 0) {
    document.write("number: " + negNum + "<br>");
    document.write("round off value: " + Math.round(negNum) + "<br>");
    document.write("floor value: " + Math.floor(negNum) + "<br>");
    document.write("ceil value: " + Math.ceil(negNum) + "<br>");
} else {
    document.write("You did not enter a negative number.<br>");
}
document.write("<hr>");

// Question 3
// Absolute value
var absNum = +prompt("Q3 (26-30): Enter a number to find its absolute value:", "-4");
document.write("<h2>Absolute Value:</h2>");
document.write("The absolute value of " + absNum + " is " + Math.abs(absNum) + "<br>");
document.write("<hr>");

// Question 4
// Simulate a dice
var diceValue = Math.floor(Math.random() * 6) + 1;
document.write("<h2>Random Dice:</h2>");
document.write("random dice value: " + diceValue + "<br>");
document.write("<hr>");

// Question 5
// Simulate a coin toss
var coinToss = Math.floor(Math.random() * 2) + 1; // 1 or 2
var coinValue = (coinToss === 1) ? "Tails" : "Heads";
document.write("<h2>Random Coin Toss:</h2>");
document.write(coinToss + "<br>"); // Displaying the number (1 or 2)
document.write("random coin value: " + coinValue + "<br>");
document.write("<hr>");

// Question 6
// Random number between 1 and 100
var random100 = Math.floor(Math.random() * 100) + 1;
document.write("<h2>Random Number (1-100):</h2>");
document.write("random number between 1 and 100: " + random100 + "<br>");
document.write("<hr>");

// Question 7
// Parse user weight
var weightInput = prompt("Q7 (26-30): Enter your weight in kilograms (e.g., 50, 50kgs, 50.2kilograms):");
var weight = parseFloat(weightInput);
document.write("<h2>Parse Weight:</h2>");
if (weight) {
    document.write("The weight of user is " + weight + " kilograms<br>");
} else {
    document.write("Could not parse weight from input: " + weightInput + "<br>");
}
document.write("<hr>");

// Question 8
// Secret number game
var secretNum = Math.floor(Math.random() * 10) + 1;
var userGuess = +prompt("Q8 (26-30): Enter a number between 1 and 10:");
document.write("<h2>Secret Number Game:</h2>");
if (userGuess === secretNum) {
    document.write("<b>Congratulations! You guessed the secret number " + secretNum + "!</b><br>");
} else {
    document.write("<b>Try again!</b> Your guess was " + userGuess + ", but the secret number was " + secretNum + ".<br>");
}
document.write("<hr>");