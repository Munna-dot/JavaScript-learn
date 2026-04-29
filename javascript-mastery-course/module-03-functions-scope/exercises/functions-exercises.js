// Module 3: Functions aur Scope - Exercises
// Apni practice ke liye neeche diye gaye exercises complete karein

// ==========================================
// Exercise 1: Basic Function Creation
// ==========================================
// Ek function banayein jo do numbers ka average calculate kare
function calculateAverage(num1, num2) {
    // Apna code yahan likhein
    return 0; // Placeholder - change this
}

// Test your function
console.log("Exercise 1 - Average of 10 and 20:", calculateAverage(10, 20)); // Expected: 15

// ==========================================
// Exercise 2: Arrow Function Practice
// ==========================================
// Ek arrow function banayein jo check kare ke number even hai ya odd
const checkEvenOdd = (num) => {
    // Apna code yahan likhein
    return ""; // Placeholder - change this
};

// Test your function
console.log("Exercise 2 - Is 7 even or odd?", checkEvenOdd(7)); // Expected: "odd"
console.log("Exercise 2 - Is 10 even or odd?", checkEvenOdd(10)); // Expected: "even"

// ==========================================
// Exercise 3: Default Parameters
// ==========================================
// Ek function banayein jo user ka naam aur age le, agar age na di jaye to default 18 ho
function createUserProfile(name, age) {
    // Apna code yahan likhein
    return ""; // Placeholder - change this
}

// Test your function
console.log("Exercise 3:", createUserProfile("Ahmed", 25)); // Expected: "Name: Ahmed, Age: 25"
console.log("Exercise 3:", createUserProfile("Fatima")); // Expected: "Name: Fatima, Age: 18"

// ==========================================
// Exercise 4: Scope Understanding
// ==========================================
// Neeche diye gaye code mein scope ki samajh check karein
let outerVar = "I am outside";

function scopeTest() {
    let innerVar = "I am inside function";
    
    if (true) {
        let blockVar = "I am inside block";
        // Yahan console.log karein teeno variables ka
        console.log("Inside block - outerVar:", outerVar);
        console.log("Inside block - innerVar:", innerVar);
        console.log("Inside block - blockVar:", blockVar);
    }
    
    // console.log(blockVar); // Yeh line uncomment karne se kya hoga? Comment mein likhein
    return innerVar;
}

console.log("Exercise 4 - Scope Test:");
scopeTest();
console.log("Outside function - outerVar:", outerVar);
// console.log("Outside function - innerVar:", innerVar); // Yeh line uncomment karne se kya hoga?

// ==========================================
// Exercise 5: Closure Practice
// ==========================================
// Ek function banayein jo counter create kare jo sirf increment ho sake
function createIncrementOnlyCounter() {
    let count = 0;
    
    // Return an object with only increment method
    return {
        increment: function() {
            // Apna code yahan likhein
            return 0; // Placeholder
        },
        getCount: function() {
            // Apna code yahan likhein
            return 0; // Placeholder
        }
    };
}

// Test your function
const myCounter = createIncrementOnlyCounter();
console.log("Exercise 5 - Initial count:", myCounter.getCount()); // Expected: 0
console.log("Exercise 5 - After increment:", myCounter.increment()); // Expected: 1
console.log("Exercise 5 - After increment again:", myCounter.increment()); // Expected: 2

// ==========================================
// Exercise 6: Higher-Order Function
// ==========================================
// Ek function banayein jo array aur ek operation function le, aur array ke har element par operation apply kare
function applyOperation(array, operation) {
    // Apna code yahan likhein
    return []; // Placeholder
}

// Test your function
const numbers = [1, 2, 3, 4, 5];
const doubled = applyOperation(numbers, (num) => num * 2);
console.log("Exercise 6 - Doubled numbers:", doubled); // Expected: [2, 4, 6, 8, 10]

const squared = applyOperation(numbers, (num) => num * num);
console.log("Exercise 6 - Squared numbers:", squared); // Expected: [1, 4, 9, 16, 25]

// ==========================================
// Exercise 7: Rest Parameters Challenge
// ==========================================
// Ek function banayein jo kitne bhi numbers le aur unka maximum value return kare
function findMaximum(...numbers) {
    // Apna code yahan likhein
    return 0; // Placeholder
}

// Test your function
console.log("Exercise 7 - Maximum of 5, 10, 3, 25, 7:", findMaximum(5, 10, 3, 25, 7)); // Expected: 25
console.log("Exercise 7 - Maximum of 100, 50, 75:", findMaximum(100, 50, 75)); // Expected: 100

// ==========================================
// Exercise 8: Function Composition
// ==========================================
// Do functions banayein: ek string ko uppercase kare, dusra string ko reverse kare
// Phir ek third function banayein jo dono operations combine kare

function toUpperCase(str) {
    // Apna code yahan likhein
    return str; // Placeholder
}

function reverseString(str) {
    // Apna code yahan likhein
    return str; // Placeholder
}

function transformString(str) {
    // Pehle uppercase karein, phir reverse karein
    // Apna code yahan likhein
    return str; // Placeholder
}

// Test your function
console.log("Exercise 8 - Transform 'hello':", transformString("hello")); // Expected: "OLLEH"
console.log("Exercise 8 - Transform 'javascript':", transformString("javascript")); // Expected: "TPIRC SAVAJ"

// ==========================================
// Exercise 9: Recursive Function
// ==========================================
// Ek recursive function banayein jo factorial calculate kare
// factorial(5) = 5 * 4 * 3 * 2 * 1 = 120

function factorial(n) {
    // Base case aur recursive case likhein
    // Apna code yahan likhein
    return 1; // Placeholder
}

// Test your function
console.log("Exercise 9 - Factorial of 5:", factorial(5)); // Expected: 120
console.log("Exercise 9 - Factorial of 3:", factorial(3)); // Expected: 6

// ==========================================
// Exercise 10: Real World Scenario
// ==========================================
// Ek shopping cart system banayein functions ke sath

function createCart() {
    let items = [];
    
    return {
        addItem: function(name, price, quantity) {
            // Apna code yahan likhein
        },
        removeItem: function(itemName) {
            // Apna code yahan likhein
        },
        getTotal: function() {
            // Apna code yahan likhein
            return 0; // Placeholder
        },
        getItemCount: function() {
            // Apna code yahan likhein
            return 0; // Placeholder
        }
    };
}

// Test your function
const myCart = createCart();
myCart.addItem("Laptop", 50000, 1);
myCart.addItem("Mouse", 500, 2);
myCart.addItem("Keyboard", 1500, 1);

console.log("Exercise 10 - Total items:", myCart.getItemCount()); // Expected: 3
console.log("Exercise 10 - Total price:", myCart.getTotal()); // Expected: 52500

myCart.removeItem("Mouse");
console.log("Exercise 10 - After removing Mouse - Total price:", myCart.getTotal()); // Expected: 51500

console.log("\n=== Module 3 Exercises Complete ===");
console.log("Agar saare tests pass ho gaye hain to aap agle module par ja sakte hain!");
