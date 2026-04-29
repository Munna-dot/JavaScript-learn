/**
 * MODULE 14: ADVANCED JAVASCRIPT CONCEPTS
 * (Closures, Event Loop, Design Patterns, Generators)
 * 
 * Yeh JavaScript ka sab se advanced module hai. Ismein hum wo concepts seekhenge
 * jo ek Junior Developer ko Senior Developer se alag banate hain.
 */

// ============================================================
// 1. CLOSURES (Band Darwaze)
// ============================================================
// Closure tab banta hai jab ek function apne parent function ke variables
// ko yaad rakhta hai, bhale hi parent function execute ho chuka ho.

console.log("--- 1. CLOSURES ---");

function createCounter() {
    let count = 0; // Yeh variable 'private' hai
    
    return function() {
        count++;
        return count;
    };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
// Bahar se 'count' variable access nahi kiya ja sakta. Data Privacy!

// Real World Example: Function Factory
function createGreeting(greetingType) {
    return function(name) {
        return `${greetingType}, ${name}!`;
    };
}

const sayHello = createGreeting("Hello");
const saySalam = createGreeting("Assalam-o-Alaikum");

console.log(sayHello("Ali"));   // Hello, Ali!
console.log(saySalam("Ahmed")); // Assalam-o-Alaikum, Ahmed!


// ============================================================
// 2. EVENT LOOP DEEP DIVE
// ============================================================
// JavaScript single-threaded hai, lekin wo asynchronous tasks kaise handle karta hai?
// Components:
// 1. Call Stack: Jo code abhi chal raha hai.
// 2. Web APIs: Browser jo timers, DOM events, fetch handle karta hai.
// 3. Callback Queue (Macrotasks): setTimeout, setInterval, UI events.
// 4. Microtask Queue: Promises (.then), MutationObserver. (High Priority)

console.log("\n--- 2. EVENT LOOP ---");

console.log("1. Start (Sync)");

setTimeout(() => {
    console.log("2. setTimeout (Macrotask - Queue)");
}, 0);

Promise.resolve().then(() => {
    console.log("3. Promise (Microtask - High Priority)");
});

console.log("4. End (Sync)");

// Output Order samjhein:
// 1. Start (Sync)
// 4. End (Sync)
// 3. Promise (Microtask queue empty hoti hai pehle)
// 2. setTimeout (Phir Callback queue)


// ============================================================
// 3. HOISTING & TEMPORAL DEAD ZONE (TDZ)
// ============================================================
// Variables declare karne se pehle use karne ki behavior.

console.log("\n--- 3. HOISTING ---");

// Function Hoisting: Pura function upar uth jata hai.
sayHi(); // Kaam karega
function sayHi() {
    console.log("Hi there!");
}

// Variable Hoisting (var): Sirf declaration upar jati hai, value undefined hoti hai.
console.log(myVar); // undefined
var myVar = 10;

// Let/Const Hoisting: TDZ mein hotay hain. Error ayega.
// console.log(myLet); // ReferenceError: Cannot access 'myLet' before initialization
let myLet = 20;


// ============================================================
// 4. CURRYING & PARTIAL APPLICATION
// ============================================================
// Currying: Ek function jo multiple arguments leta hai, usko chain of functions mein badal dena.

console.log("\n--- 4. CURRYING ---");

// Normal Function
function add(a, b, c) {
    return a + b + c;
}

// Curried Function
function curriedAdd(a) {
    return function(b) {
        return function(c) {
            return a + b + c;
        };
    };
}

console.log(curriedAdd(2)(3)(4)); // 9

// Partial Application: Kuch arguments fix kar dena.
const addTwo = curriedAdd(2);
const addTwoAndThree = addTwo(3);
console.log(addTwoAndThree(5)); // 10 (2+3+5)


// ============================================================
// 5. MEMOIZATION (Yaadasht Badhana)
// ============================================================
// Heavy calculations ke results ko cache kar lena taake dobara calculate na karna pare.

console.log("\n--- 5. MEMOIZATION ---");

function memoize(fn) {
    const cache = {};
    
    return function(...args) {
        const key = JSON.stringify(args);
        
        if (cache[key]) {
            console.log("Fetching from cache...");
            return cache[key];
        }
        
        console.log("Calculating...");
        const result = fn(...args);
        cache[key] = result;
        return result;
    };
}

// Heavy function example
function heavyCalculation(num) {
    let result = 0;
    for (let i = 0; i < 1000000000; i++) { // Fake heavy load
        result += i;
    }
    return result + num;
}

const memoizedCalc = memoize(heavyCalculation);

// Pehli baar calculate hoga
// console.log(memoizedCalc(5)); 

// Doosri baar cache se ayega (turant)
// console.log(memoizedCalc(5)); 


// ============================================================
// 6. DESIGN PATTERNS (Tareeqa-e-Kaar)
// ============================================================

// A. SINGLETON PATTERN
// Ensure karta hai ke class ka sirf EK hi instance bane.
console.log("\n--- 6A. SINGLETON PATTERN ---");

class DatabaseConnection {
    constructor() {
        if (DatabaseConnection.instance) {
            return DatabaseConnection.instance;
        }
        this.connection = "Connected to DB";
        DatabaseConnection.instance = this;
    }
    
    query(sql) {
        return `Executing: ${sql}`;
    }
}

const db1 = new DatabaseConnection();
const db2 = new DatabaseConnection();

console.log(db1 === db2); // true (Dono same instance hain)
console.log(db1.query("SELECT * FROM users"));


// B. MODULE PATTERN
// Code ko organize karna aur private/public parts banana (IIFE ke sath).
console.log("\n--- 6B. MODULE PATTERN ---");

const CounterModule = (function() {
    let count = 0; // Private
    
    return {
        increment: function() {
            count++;
            console.log(`Count: ${count}`);
        },
        reset: function() {
            count = 0;
            console.log("Count reset");
        }
    };
})();

CounterModule.increment(); // Count: 1
CounterModule.increment(); // Count: 2
// CounterModule.count = 100; // Nahi kar sakte, private hai!


// C. OBSERVER / PUB-SUB PATTERN
// Ek system jahan objects events subscribe aur publish karte hain.
console.log("\n--- 6C. OBSERVER PATTERN ---");

class EventEmitter {
    constructor() {
        this.events = {};
    }
    
    on(event, listener) {
        if (!this.events[event]) {
            this.events[event] = [];
        }
        this.events[event].push(listener);
    }
    
    emit(event, data) {
        if (this.events[event]) {
            this.events[event].forEach(listener => listener(data));
        }
    }
}

const emitter = new EventEmitter();

// User 1 subscribe kar raha hai
emitter.on('orderPlaced', (data) => {
    console.log(`Email bheja gaya: Order ${data.id} placed!`);
});

// User 2 subscribe kar raha hai
emitter.on('orderPlaced', (data) => {
    console.log(`SMS bheja gaya: Order ${data.id} confirmed!`);
});

// Event trigger karna
emitter.emit('orderPlaced', { id: 123 });


// D. FACTORY PATTERN
// Objects banane ka flexible tareeqa bina 'new' keyword ke.
console.log("\n--- 6D. FACTORY PATTERN ---");

function createEmployee(type, name) {
    if (type === 'developer') {
        return {
            name: name,
            role: 'Developer',
            code: function() { return `${name} is coding`; }
        };
    } else if (type === 'designer') {
        return {
            name: name,
            role: 'Designer',
            design: function() { return `${name} is designing`; }
        };
    }
}

const dev = createEmployee('developer', 'Sara');
const des = createEmployee('designer', 'Hassan');

console.log(dev.code());
console.log(des.design());


// ============================================================
// 7. GENERATORS & ITERATORS
// ============================================================
// Functions jo pause aur resume ho sakte hain (`yield` keyword).

console.log("\n--- 7. GENERATORS ---");

function* numberGenerator() {
    yield 1;
    yield 2;
    yield 3;
    yield 4;
}

const gen = numberGenerator();
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2
console.log(gen.next().value); // 3

// Infinite Sequence Example
function* fibonacci() {
    let [a, b] = [0, 1];
    while(true) {
        yield a;
        [a, b] = [b, a + b];
    }
}

const fibGen = fibonacci();
console.log("Fibonacci Sequence:");
for(let i = 0; i < 5; i++) {
    console.log(fibGen.next().value); // 0, 1, 1, 2, 3
}

// Async Generators (Advanced)
async function* asyncDataFetcher() {
    yield await fetch('https://api.example.com/data1');
    yield await fetch('https://api.example.com/data2');
}

console.log("\nModule 14 Complete! Ab exercises folder check karein.");
