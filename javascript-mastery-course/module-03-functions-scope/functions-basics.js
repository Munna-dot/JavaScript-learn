// Module 3: Functions aur Scope
// Is module mein hum seekhenge functions kaise banate hain, unhe call karte hain, aur scope kaise kaam karta hai.

// ==========================================
// 1. Function Declaration (Traditional Functions)
// ==========================================

// Simple function jo greeting return karta hai
function sayHello() {
    console.log("Hello! Welcome to JavaScript Functions");
}

// Function jo parameters leta hai
function greetUser(name) {
    console.log("Assalam-o-Alaikum, " + name + "!");
}

// Function jo value return karta hai
function addNumbers(a, b) {
    return a + b;
}

// Default parameters ke sath function
function introduce(name = "Guest", city = "Unknown") {
    console.log("Mera naam " + name + " hai aur main " + city + " se hoon.");
}

// ==========================================
// 2. Function Expressions
// ==========================================

// Function ko variable mein assign karna
const multiply = function(x, y) {
    return x * y;
};

// Anonymous function jo turant call ho
(function() {
    console.log("Yeh ek Immediately Invoked Function Expression (IIFE) hai");
})();

// ==========================================
// 3. Arrow Functions (ES6+)
// ==========================================

// Simple arrow function
const subtract = (a, b) => {
    return a - b;
};

// Single line arrow function (implicit return)
const divide = (a, b) => a / b;

// Single parameter ke sath arrow function
const square = num => num * num;

// Multiple statements ke sath arrow function
const calculateArea = (width, height) => {
    const area = width * height;
    return area;
};

// ==========================================
// 4. Scope Concepts
// ==========================================

// Global Scope
let globalVar = "Main global scope mein hoon";

function demonstrateScope() {
    // Function Scope
    let functionVar = "Main function scope mein hoon";
    
    if (true) {
        // Block Scope (let/const)
        let blockVar = "Main block scope mein hoon";
        const blockConst = "Main bhi block scope mein hoon (const)";
        console.log("Block ke andar:", blockVar);
    }
    
    // console.log(blockVar); // Yeh error dega kyunki blockVar sirf block ke andar accessible hai
    console.log("Function ke andar:", functionVar);
    console.log("Global variable access:", globalVar);
}

// Closure Example
function createCounter() {
    let count = 0; // Private variable
    
    return {
        increment: function() {
            count++;
            return count;
        },
        decrement: function() {
            count--;
            return count;
        },
        getCount: function() {
            return count;
        }
    };
}

// ==========================================
// 5. Higher-Order Functions
// ==========================================

// Function jo function ko parameter ke tor par leta hai
function operateOnNumbers(a, b, operation) {
    return operation(a, b);
}

// Function jo function return karta hai
function createMultiplier(factor) {
    return function(number) {
        return number * factor;
    };
}

// ==========================================
// 6. Rest Parameters aur Spread Operator
// ==========================================

// Rest parameters
function sumAll(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

// Spread operator ke sath function call
const nums = [1, 2, 3, 4, 5];
console.log("Sum with spread:", sumAll(...nums));

// ==========================================
// Examples Execution
// ==========================================

console.log("\n=== Function Examples ===");
sayHello();
greetUser("Ali");
console.log("Addition:", addNumbers(10, 5));
introduce("Sara", "Karachi");
introduce(); // Default values use hongi

console.log("\n=== Function Expression ===");
console.log("Multiplication:", multiply(4, 3));

console.log("\n=== Arrow Functions ===");
console.log("Subtraction:", subtract(10, 4));
console.log("Division:", divide(20, 5));
console.log("Square of 5:", square(5));
console.log("Area:", calculateArea(10, 5));

console.log("\n=== Scope Demonstration ===");
demonstrateScope();
console.log("Global variable outside function:", globalVar);

console.log("\n=== Closure Example ===");
const counter = createCounter();
console.log("Initial count:", counter.getCount());
console.log("After increment:", counter.increment());
console.log("After increment again:", counter.increment());
console.log("After decrement:", counter.decrement());

console.log("\n=== Higher-Order Functions ===");
const result = operateOnNumbers(10, 5, (a, b) => a + b);
console.log("Operation result:", result);

const double = createMultiplier(2);
const triple = createMultiplier(3);
console.log("Double of 10:", double(10));
console.log("Triple of 10:", triple(10));

console.log("\n=== Rest Parameters ===");
console.log("Sum of 1,2,3,4,5:", sumAll(1, 2, 3, 4, 5));
