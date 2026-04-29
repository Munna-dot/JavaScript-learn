// ============================================================
// Module 7: ES6+ Features (Modern JavaScript)
// Roman Urdu Tutorial
// ============================================================

console.log("=== Module 7: ES6+ Features ===\n");

// -------------------------------------------------------------
// 1. let aur const (Block Scope Variables)
// -------------------------------------------------------------
console.log("1. let aur const:");

// var purana tareeqa hai, function scope hota hai
// let aur const block scope hote hain {}

let naam = "Ali";
naam = "Ahmed"; // let se reassign kar sakte hain
console.log("let naam:", naam);

const shehar = "Karachi";
// shehar = "Lahore"; // Error! const ko reassign nahi kar sakte
console.log("const shehar:", shehar);

// Block scope example
if (true) {
    let blockVar = "Sirf is block mein visible hai";
    console.log("Block ke andar:", blockVar);
}
// console.log(blockVar); // Error! Bahar accessible nahi hai

console.log("");

// -------------------------------------------------------------
// 2. Template Literals (String Interpolation)
// -------------------------------------------------------------
console.log("2. Template Literals:");

const firstName = "Hasan";
const age = 25;

// Purana tareeqa
const oldWay = "Mera naam " + firstName + " hai aur main " + age + " saal ka hoon.";
console.log("Old way:", oldWay);

// Naya tareeqa (Template Literal)
const newWay = `Mera naam ${firstName} hai aur main ${age} saal ka hoon.`;
console.log("New way:", newWay);

// Multi-line strings
const multiLine = `Yeh pehli line hai
Yeh doosri line hai
Aur yeh teesri line hai`;
console.log(multiLine);

console.log("");

// -------------------------------------------------------------
// 3. Arrow Functions
// -------------------------------------------------------------
console.log("3. Arrow Functions:");

// Regular function
function add(a, b) {
    return a + b;
}
console.log("Regular:", add(5, 3));

// Arrow function
const subtract = (a, b) => a - b;
console.log("Arrow:", subtract(10, 4));

// Single parameter mein () optional hai
const square = x => x * x;
console.log("Square of 6:", square(6));

// Multiple lines ke liye {} aur return zaroori hai
const multiply = (a, b) => {
    const result = a * b;
    return result;
};
console.log("Multiply:", multiply(4, 5));

// this keyword ka farq
const person = {
    name: "Sara",
    regularFunc: function() {
        console.log("Regular:", this.name);
    },
    arrowFunc: () => {
        console.log("Arrow:", this.name); // this window/global ko point karega
    }
};
person.regularFunc(); // "Sara"
person.arrowFunc(); // undefined

console.log("");

// -------------------------------------------------------------
// 4. Destructuring (Objects aur Arrays)
// -------------------------------------------------------------
console.log("4. Destructuring:");

// Object destructuring
const student = {
    id: 101,
    fullName: "Zain Khan",
    grade: "A",
    city: "Lahore"
};

// Purana tareeqa
const id = student.id;
const fullName = student.fullName;
console.log("Old:", id, fullName);

// Naya tareeqa (Destructuring)
const { id: studentId, fullName: name, grade } = student;
console.log("Destructured:", studentId, name, grade);

// Array destructuring
const colors = ["Red", "Green", "Blue"];
const [first, second] = colors;
console.log("Array destructured:", first, second);

// Rest in destructuring
const [primary, ...rest] = colors;
console.log("Primary:", primary, "Rest:", rest);

console.log("");

// -------------------------------------------------------------
// 5. Spread Operator (...) 
// -------------------------------------------------------------
console.log("5. Spread Operator:");

// Array copy/merge
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5, 6];
console.log("Merged array:", arr2);

// Object copy/merge
const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3, d: 4 };
console.log("Merged object:", obj2);

// Function arguments
const numbers = [10, 20, 30, 40];
console.log("Max:", Math.max(...numbers));

console.log("");

// -------------------------------------------------------------
// 6. Rest Parameters
// -------------------------------------------------------------
console.log("6. Rest Parameters:");

function sum(...nums) {
    return nums.reduce((total, num) => total + num, 0);
}
console.log("Sum of 1,2,3,4,5:", sum(1, 2, 3, 4, 5));

function greet(greeting, ...names) {
    names.forEach(name => {
        console.log(`${greeting}, ${name}!`);
    });
}
greet("Hello", "Ali", "Sara", "Ahmed");

console.log("");

// -------------------------------------------------------------
// 7. Default Parameters
// -------------------------------------------------------------
console.log("7. Default Parameters:");

function welcome(user = "Guest", message = "Welcome!") {
    console.log(`${message}, ${user}`);
}
welcome(); // Default values use hongi
welcome("Bilal", "Khush Amdeed");

console.log("");

// -------------------------------------------------------------
// 8. Modules (Import/Export)
// -------------------------------------------------------------
console.log("8. Modules (Concept):");
console.log("Note: Modules run karne ke liye type='module' chahiye HTML mein ya .mjs extension");
console.log("export const myVar = 'value';");
console.log("import { myVar } from './file.js';");

console.log("");

// -------------------------------------------------------------
// 9. Classes (ES6 Classes)
// -------------------------------------------------------------
console.log("9. Classes:");

class Animal {
    constructor(name) {
        this.name = name;
    }
    
    speak() {
        console.log(`${this.name} makes a sound.`);
    }
}

class Dog extends Animal {
    constructor(name, breed) {
        super(name); // Parent constructor call
        this.breed = breed;
    }
    
    speak() {
        console.log(`${this.name} the ${this.breed} barks.`);
    }
}

const myDog = new Dog("Tommy", "German Shepherd");
myDog.speak();

console.log("");

// -------------------------------------------------------------
// 10. Promises aur Async/Await
// -------------------------------------------------------------
console.log("10. Promises aur Async/Await:");

// Promise example
const fetchData = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Data successfully loaded!");
        // reject("Error loading data");
    }, 1000);
});

fetchData
    .then(data => console.log("Promise resolved:", data))
    .catch(error => console.error("Promise rejected:", error));

// Async/Await example
async function getData() {
    try {
        console.log("Fetching data...");
        const result = await fetchData;
        console.log("Async/Await result:", result);
    } catch (error) {
        console.error("Error:", error);
    }
}
getData();

console.log("");

// -------------------------------------------------------------
// 11. Optional Chaining (?.) aur Nullish Coalescing (??)
// -------------------------------------------------------------
console.log("11. Optional Chaining aur Nullish Coalescing:");

const user = {
    profile: {
        name: "Kamran",
        address: {
            city: "Islamabad"
        }
    }
};

// Optional chaining - safe access
const city = user.profile?.address?.city;
console.log("City:", city);

const zip = user.profile?.address?.zipCode ?? "No zip code";
console.log("Zip:", zip);

// Nullish coalescing - default value agar null/undefined ho
const userName = user.profile?.nickname ?? user.profile?.name ?? "Unknown";
console.log("User Name:", userName);

console.log("\n=== Module 7 Complete ===");
