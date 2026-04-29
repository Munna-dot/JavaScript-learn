// ============================================================
// Module 9: Advanced Array Methods & Functional Programming
// JavaScript Mastery Course - Roman Urdu
// ============================================================

console.log("=== Module 9: Advanced Array Methods & Functional Programming ===\n");

// ============================================================
// 1. Pure Functions (Saaf Sutahre Functions)
// ============================================================
// Pure function woh hai jo:
// 1. Same input pe hamesha same output de
// 2. Koi side effect na ho (bahar ki values change na kare)

console.log("1. Pure Functions:");

// Non-pure function (Galat tarika)
let counter = 0;
function nonPureIncrement() {
    counter++; // Side effect: bahar ki variable change ho rahi hai
    return counter;
}

// Pure function (Sahi tarika)
function pureIncrement(num) {
    return num + 1; // Sirf input pe depend, koi side effect nahi
}

console.log("Non-pure:", nonPureIncrement(), nonPureIncrement()); // 1, 2 (alag alag output)
console.log("Pure:", pureIncrement(5), pureIncrement(5)); // 6, 6 (same output)

// ============================================================
// 2. Immutability (Data ko Change Na Karna)
// ============================================================
// Original data ko change karne ke bajaye naya copy banana

console.log("\n2. Immutability:");

const originalArray = [1, 2, 3];

// Mutable (Galat - original change ho gaya)
const mutableAdd = function(arr) {
    arr.push(4);
    return arr;
};

// Immutable (Sahi - naya array bana)
const immutableAdd = function(arr) {
    return [...arr, 4]; // Spread operator se naya copy
};

console.log("Original:", originalArray);
mutableAdd([...originalArray]); // Copy bheja taake original safe rahe
console.log("After mutable approach:", originalArray); // Abhi bhi [1, 2, 3]

const newArray = immutableAdd(originalArray);
console.log("New array (immutable):", newArray); // [1, 2, 3, 4]
console.log("Original abhi bhi:", originalArray); // [1, 2, 3]

// ============================================================
// 3. Higher-Order Functions (Aise functions jo functions lein ya return karein)
// ============================================================

console.log("\n3. Higher-Order Functions:");

// Function jo function as argument le
function operateOnArray(arr, operation) {
    return arr.map(operation);
}

const double = x => x * 2;
const square = x => x * x;

console.log("Double:", operateOnArray([1, 2, 3], double)); // [2, 4, 6]
console.log("Square:", operateOnArray([1, 2, 3], square)); // [1, 4, 9]

// Function jo function return kare
function multiplier(factor) {
    return function(number) {
        return number * factor;
    };
}

const doubleIt = multiplier(2);
const tripleIt = multiplier(3);

console.log("Double 5:", doubleIt(5)); // 10
console.log("Triple 5:", tripleIt(5)); // 15

// ============================================================
// 4. Advanced Array Methods
// ============================================================

console.log("\n4. Advanced Array Methods:");

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const users = [
    { id: 1, name: "Ali", age: 25, active: true },
    { id: 2, name: "Sara", age: 30, active: false },
    { id: 3, name: "Ahmed", age: 22, active: true },
    { id: 4, name: "Fatima", age: 28, active: true }
];

// map - har element pe operation
console.log("Map (double):", numbers.map(n => n * 2));

// filter - condition ke hisaab se filter
console.log("Filter (even):", numbers.filter(n => n % 2 === 0));

// reduce - array ko single value mein convert
const sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log("Reduce (sum):", sum);

// find - pehla matching element
const foundUser = users.find(user => user.age > 25);
console.log("Find (age > 25):", foundUser?.name);

// findIndex - pehle matching element ka index
const.findIndex = users.findIndex(user => !user.active);
console.log("FindIndex (inactive):", findIndex);

// some - kya koi bhi element condition match karta hai?
const hasActive = users.some(user => user.active);
console.log("Some (has active users?):", hasActive);

// every - kya sab elements condition match karte hain?
const allActive = users.every(user => user.active);
console.log("Every (all active?):", allActive);

// flat - nested arrays ko flatten karna
const nested = [1, [2, 3], [4, [5, 6]]];
console.log("Flat (level 1):", nested.flat());
console.log("Flat (deep):", nested.flat(2));

// flatMap - map aur flat ka combination
const sentences = ["Hello World", "JavaScript is Fun"];
console.log("FlatMap:", sentences.flatMap(s => s.split(" ")));

// sort - array ko sort karna
console.log("Sort (numbers):", [...numbers].sort((a, b) => a - b));
console.log("Sort (names):", users.map(u => u.name).sort());

// ============================================================
// 5. Method Chaining (Multiple methods ko chain karna)
// ============================================================

console.log("\n5. Method Chaining:");

const result = users
    .filter(user => user.active)           // Sirf active users
    .map(user => ({                        // Name aur age nikalo
        name: user.name.toUpperCase(),
        age: user.age
    }))
    .sort((a, b) => a.age - b.age)        // Age ke hisaab se sort
    .slice(0, 2);                         // Pehle 2 results

console.log("Chained Result:", result);

// ============================================================
// 6. Currying (Functions ko stages mein break karna)
// ============================================================

console.log("\n6. Currying:");

// Normal function
function add(a, b, c) {
    return a + b + c;
}

// Curried version
function curriedAdd(a) {
    return function(b) {
        return function(c) {
            return a + b + c;
        };
    };
}

console.log("Normal Add:", add(1, 2, 3)); // 6
console.log("Curried Add:", curriedAdd(1)(2)(3)); // 6

// Reusable partial functions
const addFive = curriedAdd(5);
const addFiveAndTen = addFive(10);
console.log("Add 5 + 10 + 3:", addFiveAndTen(3)); // 18

// Modern arrow syntax for currying
const modernCurry = a => b => c => a + b + c;
console.log("Modern Curry:", modernCurry(1)(2)(3)); // 6

// ============================================================
// 7. Function Composition (Functions ko combine karna)
// ============================================================

console.log("\n7. Function Composition:");

const greet = name => `Hello ${name}`;
const shout = str => str.toUpperCase();
const exclaim = str => str + "!";

// Manual composition
const loudGreeting = exclaim(shout(greet("Ali")));
console.log("Manual Composition:", loudGreeting);

// Compose helper function
function compose(...functions) {
    return function(initialValue) {
        return functions.reduceRight((acc, fn) => fn(acc), initialValue);
    };
}

const composedGreeting = compose(exclaim, shout, greet);
console.log("Composed Greeting:", composedGreeting("Sara"));

// Pipe helper function (left to right)
function pipe(...functions) {
    return function(initialValue) {
        return functions.reduce((acc, fn) => fn(acc), initialValue);
    };
}

const pipedGreeting = pipe(greet, shout, exclaim);
console.log("Piped Greeting:", pipedGreeting("Ahmed"));

// ============================================================
// 8. Recursion (Function ka khud ko call karna)
// ============================================================

console.log("\n8. Recursion:");

// Factorial using recursion
function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

console.log("Factorial 5:", factorial(5)); // 120

// Fibonacci series
function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log("Fibonacci 10:", fibonacci(10)); // 55

// Recursive array sum
function recursiveSum(arr) {
    if (arr.length === 0) return 0;
    return arr[0] + recursiveSum(arr.slice(1));
}

console.log("Recursive Sum:", recursiveSum([1, 2, 3, 4, 5])); // 15

// ============================================================
// 9. Real-World Example: E-commerce Data Analysis
// ============================================================

console.log("\n9. Real-World Example:");

const orders = [
    { id: 1, customer: "Ali", items: [{ product: "Laptop", price: 50000, qty: 1 }], status: "completed" },
    { id: 2, customer: "Sara", items: [{ product: "Phone", price: 30000, qty: 2 }, { product: "Case", price: 500, qty: 1 }], status: "pending" },
    { id: 3, customer: "Ahmed", items: [{ product: "Tablet", price: 25000, qty: 1 }], status: "completed" },
    { id: 4, customer: "Fatima", items: [{ product: "Headphones", price: 5000, qty: 3 }], status: "completed" }
];

// Calculate total revenue from completed orders
const totalRevenue = orders
    .filter(order => order.status === "completed")
    .flatMap(order => order.items)
    .reduce((total, item) => total + (item.price * item.qty), 0);

console.log("Total Revenue (Completed):", totalRevenue);

// Find customers who spent more than 30000
const bigSpenders = orders
    .filter(order => order.status === "completed")
    .map(order => ({
        customer: order.customer,
        total: order.items.reduce((sum, item) => sum + (item.price * item.qty), 0)
    }))
    .filter(customer => customer.total > 30000)
    .map(c => c.customer);

console.log("Big Spenders:", bigSpenders);

// ============================================================
// 10. Performance Tips
// ============================================================

console.log("\n10. Performance Tips:");

// Avoid unnecessary chaining
const inefficient = numbers
    .map(n => n * 2)
    .filter(n => n > 10)
    .map(n => n + 1)
    .filter(n => n < 20);

// Better: Combine operations where possible
const efficient = numbers
    .map(n => n * 2)
    .filter(n => n > 10 && n + 1 < 20)
    .map(n => n + 1);

console.log("Efficient approach reduces iterations!");

console.log("\n=== Module 9 Complete! ===");
