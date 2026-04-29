// Module 2: Control Flow - Exercises (Mashq)
// Apne dimaagh ka istemal karein aur neeche diye gaye exercises ko complete karein.

// ==========================================
// Exercise 1: Even ya Odd?
// ==========================================
// Ek variable 'number' banayein aur check karein ke woh even (jora) hai ya odd (tak).
// Agar even hai to print karein "Even", agar odd hai to "Odd" print karein.

let number = 7; // Is value ko change kar ke test karein

// Apna code yahan likhein:
if (number % 2 === 0) {
    console.log(`${number} is Even (Jora)`);
} else {
    console.log(`${number} is Odd (Tak)`);
}


// ==========================================
// Exercise 2: Positive, Negative ya Zero?
// ==========================================
// Ek variable 'num' lein aur check karein ke woh positive, negative ya zero hai.

let num = -5; // Is value ko change kar ke test karein

// Apna code yahan likhein:
if (num > 0) {
    console.log(`${num} is Positive`);
} else if (num < 0) {
    console.log(`${num} is Negative`);
} else {
    console.log("Number is Zero");
}


// ==========================================
// Exercise 3: Calculator with Switch
// ==========================================
// Do numbers aur ek operator (+, -, *, /) lein.
// Switch statement use kar ke sahi operation perform karein.

let a = 10;
let b = 5;
let operator = "+"; // +, -, *, / mein se koi bhi try karein

// Apna code yahan likhein:
let result;
switch (operator) {
    case "+":
        result = a + b;
        console.log(`${a} + ${b} = ${result}`);
        break;
    case "-":
        result = a - b;
        console.log(`${a} - ${b} = ${result}`);
        break;
    case "*":
        result = a * b;
        console.log(`${a} * ${b} = ${result}`);
        break;
    case "/":
        if (b !== 0) {
            result = a / b;
            console.log(`${a} / ${b} = ${result}`);
        } else {
            console.log("Error: Zero se divide nahi ho sakta!");
        }
        break;
    default:
        console.log("Galat operator!");
}


// ==========================================
// Exercise 4: Factorial Nikalna (For Loop)
// ==========================================
// Kisi bhi number ka factorial nikalne ke liye for loop use karein.
// Example: 5! = 5 * 4 * 3 * 2 * 1 = 120

let factNum = 5;
let factorial = 1;

// Apna code yahan likhein:
for (let i = 1; i <= factNum; i++) {
    factorial *= i;
}
console.log(`${factNum}! = ${factorial}`);


// ==========================================
// Exercise 5: Table Print Karna (Nested Loop)
// ==========================================
// 1 se 5 tak ki multiplication table print karein using nested loops.
// Output aisa hona chahiye:
// 1 x 1 = 1 ... 1 x 5 = 5
// 2 x 1 = 2 ... 2 x 5 = 10
// ...

console.log("\nMultiplication Table (1-5):");
// Apna code yahan likhein:
for (let i = 1; i <= 5; i++) {
    let rowOutput = "";
    for (let j = 1; j <= 5; j++) {
        rowOutput += `${i}x${j}=${i*j}  `;
    }
    console.log(rowOutput);
}


// ==========================================
// Exercise 6: Prime Number Check
// ==========================================
// Check karein ke diya gaya number prime hai ya nahi.
// Prime number woh hota hai jo sirf 1 aur khud se divide hota hai.

let checkNum = 17; // Try different numbers like 2, 3, 4, 17, 20
let isPrime = true;

// Apna code yahan likhein:
if (checkNum <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i <= Math.sqrt(checkNum); i++) {
        if (checkNum % i === 0) {
            isPrime = false;
            break;
        }
    }
}

if (isPrime) {
    console.log(`${checkNum} is a Prime Number`);
} else {
    console.log(`${checkNum} is NOT a Prime Number`);
}


// ==========================================
// Exercise 7: Pattern Printing (Star Pattern)
// ==========================================
// Star (*) ka pattern print karein:
// *
// **
// ***
// ****
// *****

console.log("\nStar Pattern:");
// Apna code yahan likhein:
for (let i = 1; i <= 5; i++) {
    let stars = "";
    for (let j = 1; j <= i; j++) {
        stars += "*";
    }
    console.log(stars);
}


// ==========================================
// Exercise 8: FizzBuzz Challenge
// ==========================================
// 1 se 20 tak numbers print karein, lekin:
// - Agar number 3 se divisible hai to "Fizz" print karein
// - Agar number 5 se divisible hai to "Buzz" print karein
// - Agar dono se divisible hai to "FizzBuzz" print karein
// - Warna number print karein

console.log("\nFizzBuzz Challenge:");
// Apna code yahan likhein:
for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}

console.log("\n--- Module 2 Exercises Complete ---");
