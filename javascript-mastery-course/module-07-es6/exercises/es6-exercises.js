// ============================================================
// Module 7: ES6+ Features - Exercises
// Roman Urdu Practice Problems
// ============================================================

console.log("=== Module 7 Exercises ===\n");

// -------------------------------------------------------------
// Exercise 1: let aur const ka use karke variable scope fix karo
// -------------------------------------------------------------
console.log("Exercise 1: Variable Scope");

function scopePractice() {
    // Yahan 'let' ya 'const' use karo taake error na aaye
    if (true) {
        let blockScoped = "Main sirf is block mein hoon";
        console.log("Block ke andar:", blockScoped);
    }
    // console.log(blockScoped); // Yeh line error degi agar uncomment karo
}
scopePractice();

// -------------------------------------------------------------
// Exercise 2: Template Literal se formatted string banao
// -------------------------------------------------------------
console.log("\nExercise 2: Template Literals");

const product = "Laptop";
const price = 75000;
const discount = 10;

// Template literal use karke yeh message banao:
// "Product: Laptop, Price: Rs. 75000, Discount: 10%"
const message = `Product: ${product}, Price: Rs. ${price}, Discount: ${discount}%`;
console.log(message);

// -------------------------------------------------------------
// Exercise 3: Arrow Functions mein convert karo
// -------------------------------------------------------------
console.log("\nExercise 3: Arrow Functions");

// Regular function ko arrow function mein convert karo
const multiply_old = function(a, b) {
    return a * b;
};

// Neeche arrow function likho
const multiply = (a, b) => a * b;
console.log("Multiply 6 x 7:", multiply(6, 7));

// -------------------------------------------------------------
// Exercise 4: Object Destructuring practice
// -------------------------------------------------------------
console.log("\nExercise 4: Object Destructuring");

const book = {
    title: "JavaScript Mastery",
    author: "Ali Khan",
    year: 2024,
    publisher: "Tech Books"
};

// Destructuring use karke title aur author extract karo
const { title, author } = book;
console.log(`Book: ${title} by ${author}`);

// -------------------------------------------------------------
// Exercise 5: Array Destructuring with rest operator
// -------------------------------------------------------------
console.log("\nExercise 5: Array Destructuring");

const numbers = [1, 2, 3, 4, 5, 6, 7];

// Pehle 2 numbers alag karo, baaki sab ko rest mein lo
const [first, second, ...remaining] = numbers;
console.log("First:", first, "Second:", second, "Remaining:", remaining);

// -------------------------------------------------------------
// Exercise 6: Spread Operator se array merge karo
// -------------------------------------------------------------
console.log("\nExercise 6: Spread Operator");

const fruits = ["Apple", "Banana"];
const vegetables = ["Carrot", "Broccoli"];

// Dono arrays ko spread operator se merge karo
const allFoods = [...fruits, ...vegetables];
console.log("All foods:", allFoods);

// -------------------------------------------------------------
// Exercise 7: Rest Parameters se sum function banao
// -------------------------------------------------------------
console.log("\nExercise 7: Rest Parameters");

// Aisa function banao jo kitne bhi arguments le aur unka sum return kare
function calculateSum(...values) {
    return values.reduce((sum, val) => sum + val, 0);
}
console.log("Sum of 10, 20, 30, 40:", calculateSum(10, 20, 30, 40));

// -------------------------------------------------------------
// Exercise 8: Default Parameters wali function banao
// -------------------------------------------------------------
console.log("\nExercise 8: Default Parameters");

// Greeting function jisme default parameters hon
function sayHello(name = "Guest", greeting = "Hello") {
    console.log(`${greeting}, ${name}!`);
}
sayHello(); // Default values use honi chahiye
sayHello("Sara", "Assalam-o-Alaikum");

// -------------------------------------------------------------
// Exercise 9: Class banao aur inheritance implement karo
// -------------------------------------------------------------
console.log("\nExercise 9: Classes");

// Vehicle class banao
class Vehicle {
    constructor(brand, model) {
        this.brand = brand;
        this.model = model;
    }
    
    start() {
        console.log(`${this.brand} ${this.model} started.`);
    }
}

// Car class jo Vehicle se inherit kare
class Car extends Vehicle {
    constructor(brand, model, doors) {
        super(brand, model);
        this.doors = doors;
    }
    
    honk() {
        console.log(`${this.brand} is honking!`);
    }
}

const myCar = new Car("Toyota", "Corolla", 4);
myCar.start();
myCar.honk();

// -------------------------------------------------------------
// Exercise 10: Promise aur Async/Await practice
// -------------------------------------------------------------
console.log("\nExercise 10: Promises aur Async/Await");

// Fake API call simulate karo
const fakeAPI = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({ userId: 1, username: "ali_khan", email: "ali@example.com" });
        }, 1000);
    });
};

// Async function likho jo data fetch kare
async function fetchUserData() {
    try {
        console.log("Fetching user data...");
        const userData = await fakeAPI();
        console.log("User data received:", userData);
        return userData;
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}
fetchUserData();

// -------------------------------------------------------------
// Exercise 11: Optional Chaining aur Nullish Coalescing
// -------------------------------------------------------------
console.log("\nExercise 11: Optional Chaining");

const company = {
    name: "Tech Corp",
    address: {
        city: "Karachi",
        street: "I.I. Chundrigar Road"
        // zipCode nahi hai
    }
};

// Optional chaining se safe access
const zipCode = company.address?.zipCode ?? "Zip code not available";
console.log("Zip Code:", zipCode);

const cityName = company.address?.city ?? "City unknown";
console.log("City:", cityName);

// -------------------------------------------------------------
// Exercise 12: Complete ES6 Refactoring Challenge
// -------------------------------------------------------------
console.log("\nExercise 12: Complete Refactoring");

// Purane JavaScript code ko ES6+ mein refactor karo

// OLD CODE:
// var items = [10, 20, 30, 40, 50];
// var doubled = [];
// for (var i = 0; i < items.length; i++) {
//     doubled.push(items[i] * 2);
// }
// console.log(doubled);

// NEW ES6 CODE:
const items = [10, 20, 30, 40, 50];
const doubled = items.map(item => item * 2);
console.log("Doubled items:", doubled);

// OLD CODE:
// function createPerson(name, age, city) {
//     return {
//         name: name,
//         age: age,
//         city: city
//     };
// }

// NEW ES6 CODE (Shorthand property names):
function createPerson(name, age, city) {
    return { name, age, city };
}
const person = createPerson("Ahmed", 28, "Lahore");
console.log("Person:", person);

console.log("\n=== All Exercises Complete ===");
