// ============================================================
// Module 9: Advanced Array Methods & Functional Programming
// Exercises - JavaScript Mastery Course
// Roman Urdu
// ============================================================

console.log("=== Module 9 Exercises ===\n");

// ============================================================
// Exercise 1: Pure Function Banana
// Task: Ek pure function likho jo temperature ko Celsius se Fahrenheit mein convert kare
// Formula: (C * 9/5) + 32
// ============================================================

function celsiusToFahrenheit(celsius) {
    // Apna code yahan likho
    return null; // Return value change karo
}

// Test
console.log("Exercise 1:", celsiusToFahrenheit(0)); // Expected: 32
console.log("Exercise 1:", celsiusToFahrenheit(100)); // Expected: 212

// ============================================================
// Exercise 2: Immutability Practice
// Task: Ek function likho jo array ke last element ko remove kare bina original array ko change kiye
// ============================================================

function removeLastImmutable(arr) {
    // Apna code yahan likho
    return null;
}

// Test
const original = [1, 2, 3, 4, 5];
const result = removeLastImmutable(original);
console.log("Exercise 2 - Original:", original); // Expected: [1, 2, 3, 4, 5]
console.log("Exercise 2 - Result:", result); // Expected: [1, 2, 3, 4]

// ============================================================
// Exercise 3: Higher-Order Function
// Task: Ek function likho jo doosre function ko argument le aur usse array ke har element pe apply kare
// ============================================================

function applyToAll(arr, fn) {
    // Apna code yahan likho
    return null;
}

// Test
const square = x => x * x;
console.log("Exercise 3:", applyToAll([1, 2, 3, 4], square)); // Expected: [1, 4, 9, 16]

// ============================================================
// Exercise 4: Map - Object Properties Extract Karna
// Task: Users array se sirf names nikalo using map
// ============================================================

const users = [
    { id: 1, name: "Ali", age: 25 },
    { id: 2, name: "Sara", age: 30 },
    { id: 3, name: "Ahmed", age: 22 }
];

function extractNames(usersArray) {
    // Apna code yahan likho
    return null;
}

console.log("Exercise 4:", extractNames(users)); // Expected: ["Ali", "Sara", "Ahmed"]

// ============================================================
// Exercise 5: Filter - Active Users Dhundna
// Task: Sirf active users ko filter karo
// ============================================================

const allUsers = [
    { id: 1, name: "Ali", active: true },
    { id: 2, name: "Sara", active: false },
    { id: 3, name: "Ahmed", active: true },
    { id: 4, name: "Fatima", active: false }
];

function getActiveUsers(usersArray) {
    // Apna code yahan likho
    return null;
}

console.log("Exercise 5:", getActiveUsers(allUsers)); 
// Expected: [{ id: 1, name: "Ali", active: true }, { id: 3, name: "Ahmed", active: true }]

// ============================================================
// Exercise 6: Reduce - Total Price Calculate Karna
// Task: Cart items ka total price calculate karo using reduce
// ============================================================

const cart = [
    { product: "Laptop", price: 50000, qty: 1 },
    { product: "Mouse", price: 500, qty: 2 },
    { product: "Keyboard", price: 2000, qty: 1 }
];

function calculateTotal(cartItems) {
    // Apna code yahan likho
    return null;
}

console.log("Exercise 6:", calculateTotal(cart)); // Expected: 53000

// ============================================================
// Exercise 7: Find - Specific User Dhundna
// Task: ID ke basis par user dhundo
// ============================================================

function findUserById(usersArray, id) {
    // Apna code yahan likho
    return null;
}

console.log("Exercise 7:", findUserById(allUsers, 2)); 
// Expected: { id: 2, name: "Sara", active: false }

// ============================================================
// Exercise 8: Method Chaining - Complex Operation
// Task: 
// 1. Active users ko filter karo
// 2. Unke names uppercase mein convert karo
// 3. Alphabetical order mein sort karo
// ============================================================

function processActiveUsers(usersArray) {
    // Apna code yahan likho (chain multiple methods)
    return null;
}

console.log("Exercise 8:", processActiveUsers(allUsers)); 
// Expected: ["AHMED", "ALI"]

// ============================================================
// Exercise 9: Currying - Discount Calculator
// Task: Ek curried function likho jo discount percentage le, phir price le, aur final price return kare
// ============================================================

function calculateDiscount(discountPercent) {
    // Apna code yahan likho (currying use karo)
    return function(price) {
        return null;
    };
}

// Test
const tenPercentOff = calculateDiscount(10);
console.log("Exercise 9:", tenPercentOff(1000)); // Expected: 900
console.log("Exercise 9:", calculateDiscount(20)(500)); // Expected: 400

// ============================================================
// Exercise 10: Function Composition - Greeting Transformer
// Task: Teen functions banao aur unhe compose karo:
// 1. greet: "Hello {name}" return kare
// 2. addEmojis: String ke end mein " 👋" add kare
// 3. makeExciting: String ko uppercase kare aur end mein "!!!" add kare
// Compose these functions to create a final greeting transformer
// ============================================================

function greet(name) {
    // Apna code yahan likho
    return null;
}

function addEmojis(str) {
    // Apna code yahan likho
    return null;
}

function makeExciting(str) {
    // Apna code yahan likho
    return null;
}

// Compose helper function (already provided)
function compose(...functions) {
    return function(initialValue) {
        return functions.reduceRight((acc, fn) => fn(acc), initialValue);
    };
}

const transformGreeting = compose(makeExciting, addEmojis, greet);
console.log("Exercise 10:", transformGreeting("Ali")); 
// Expected: "HELLO ALI 👋!!!"

// ============================================================
// BONUS Exercise 11: Real-World E-commerce Analysis
// Task: Orders array se ye sab calculate karo:
// 1. Total revenue from completed orders
// 2. Most expensive product sold
// 3. Average order value for completed orders
// ============================================================

const orders = [
    { 
        id: 1, 
        customer: "Ali", 
        items: [
            { product: "Laptop", price: 50000, qty: 1 },
            { product: "Mouse", price: 500, qty: 2 }
        ], 
        status: "completed" 
    },
    { 
        id: 2, 
        customer: "Sara", 
        items: [
            { product: "Phone", price: 30000, qty: 1 }
        ], 
        status: "pending" 
    },
    { 
        id: 3, 
        customer: "Ahmed", 
        items: [
            { product: "Tablet", price: 25000, qty: 1 },
            { product: "Case", price: 1000, qty: 2 }
        ], 
        status: "completed" 
    }
];

function analyzeOrders(ordersArray) {
    // Apna code yahan likho
    return {
        totalRevenue: null,
        mostExpensiveProduct: null,
        averageOrderValue: null
    };
}

const analysis = analyzeOrders(orders);
console.log("Bonus Exercise 11:");
console.log("- Total Revenue:", analysis.totalRevenue); // Expected: 78000
console.log("- Most Expensive Product:", analysis.mostExpensiveProduct); // Expected: "Laptop"
console.log("- Average Order Value:", analysis.averageOrderValue); // Expected: 39000

// ============================================================
// BONUS Exercise 12: Recursive Array Flatten
// Task: Ek recursive function likho jo nested array ko completely flatten kare
// ============================================================

function flattenArray(arr) {
    // Apna code yahan likho (recursion use karo)
    return null;
}

const nested = [1, [2, 3], [4, [5, [6, 7]]]];
console.log("Bonus Exercise 12:", flattenArray(nested)); 
// Expected: [1, 2, 3, 4, 5, 6, 7]

console.log("\n=== All Exercises Complete! ===");
