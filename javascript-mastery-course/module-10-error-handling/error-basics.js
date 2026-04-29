// ============================================================
// Module 10: Error Handling, Debugging & Testing
// JavaScript Mastery Course - Roman Urdu
// ============================================================

// -------------------------------------------------------------
// 1. Error Handling ki Zaroorat (Why Error Handling?)
// -------------------------------------------------------------
/*
JavaScript mein errors do tarah ke hote hain:
1. Syntax Errors: Code likhne ki ghalti (e.g., missing bracket)
2. Runtime Errors: Code chalte waqt hone wali ghalti (e.g., undefined variable)

Error handling se humara program crash nahi hota aur user ko acha message milta hai.
*/

// -------------------------------------------------------------
// 2. Try...Catch...Finally Block
// -------------------------------------------------------------

console.log("=== Try...Catch...Finally Example ===");

try {
    // Koshish karo is code ko chalane ki
    console.log("Try block shuru hua");
    
    // Jaan boojh kar error phenk rahe hain
    throw new Error("Yeh ek custom error hai!");
    
    console.log("Yeh line kabhi execute nahi hogi");
} 
catch (error) {
    // Agar error aaya toh yeh block chalega
    console.log("Catch block mein error pakda gaya:");
    console.log("Error Message:", error.message);
    console.log("Error Name:", error.name);
} 
finally {
    // Yeh block hamesha chalega, chahe error aaye ya na aaye
    console.log("Finally block hamesha execute hota hai");
    console.log("Yahan hum resources clean kar sakte hain");
}

console.log("Program ab bhi chal raha hai!\n");

// -------------------------------------------------------------
// 3. Built-in Error Types
// -------------------------------------------------------------

console.log("=== Built-in Error Types ===");

// 1. ReferenceError: Undefined variable use karna
try {
    console.log(unknownVariable);
} catch (e) {
    console.log("ReferenceError:", e.name, "-", e.message);
}

// 2. TypeError: Galat type par operation
try {
    let num = "hello";
    num.toFixed(); // String par number method call kiya
} catch (e) {
    console.log("TypeError:", e.name, "-", e.message);
}

// 3. RangeError: Invalid range (e.g., negative array length)
try {
    new Array(-5);
} catch (e) {
    console.log("RangeError:", e.name, "-", e.message);
}

// 4. SyntaxError: JSON parse error
try {
    JSON.parse("{invalid json}");
} catch (e) {
    console.log("SyntaxError:", e.name, "-", e.message);
}

console.log();

// -------------------------------------------------------------
// 4. Custom Errors Banana
// -------------------------------------------------------------

console.log("=== Custom Errors ===");

// Apna khud ka Error class banana
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
        this.timestamp = new Date();
    }
}

class AuthenticationError extends Error {
    constructor(message) {
        super(message);
        this.name = "AuthenticationError";
        this.code = 401;
    }
}

// Custom error ko throw karna
function validateUser(username, age) {
    if (!username || username.length < 3) {
        throw new ValidationError("Username kam se kam 3 characters ka hona chahiye!");
    }
    
    if (age < 0 || age > 150) {
        throw new ValidationError("Age 0 se 150 ke beech honi chahiye!");
    }
    
    return true;
}

try {
    validateUser("Al", 25); // Chota username
} catch (error) {
    if (error instanceof ValidationError) {
        console.log("Validation Failed:", error.message);
        console.log("Time:", error.timestamp);
    }
}

try {
    validateUser("Ali", -5); // Negative age
} catch (error) {
    console.log("Validation Failed:", error.message);
}

console.log();

// -------------------------------------------------------------
// 5. Throw Keyword ka Istemal
// -------------------------------------------------------------

console.log("=== Throw Keyword ===");

function divide(a, b) {
    if (b === 0) {
        throw new Error("Zero se divide nahi kar sakte!");
    }
    return a / b;
}

try {
    console.log("10 / 2 =", divide(10, 2));
    console.log("10 / 0 =", divide(10, 0)); // Error aayega
} catch (error) {
    console.log("Error:", error.message);
}

console.log();

// -------------------------------------------------------------
// 6. Async/Await mein Error Handling
// -------------------------------------------------------------

console.log("=== Async Error Handling ===");

async function fetchUserData(userId) {
    // Fake API call simulation
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (userId < 0) {
                reject(new Error("Invalid User ID!"));
            } else {
                resolve({ id: userId, name: "User " + userId });
            }
        }, 1000);
    });
}

// Try/Catch with Async/Await
async function getUserData() {
    try {
        console.log("Fetching user data...");
        const user = await fetchUserData(123);
        console.log("User found:", user);
        
        // Ab galat ID try karte hain
        const invalidUser = await fetchUserData(-1);
        console.log("Invalid user:", invalidUser);
    } catch (error) {
        console.log("Async Error caught:", error.message);
    } finally {
        console.log("Async operation complete\n");
    }
}

getUserData();

// -------------------------------------------------------------
// 7. Multiple Errors Handle Karna
// -------------------------------------------------------------

console.log("=== Multiple Error Handling ===");

function processOrder(order) {
    try {
        // Step 1: Validate order
        if (!order.items || order.items.length === 0) {
            throw new ValidationError("Order mein items nahi hain!");
        }
        
        // Step 2: Check stock
        if (order.total > 10000) {
            throw new Error("Stock kami hai!");
        }
        
        // Step 3: Process payment
        if (!order.paymentMethod) {
            throw new AuthenticationError("Payment method required!");
        }
        
        console.log("Order processed successfully!");
        
    } catch (error) {
        if (error instanceof ValidationError) {
            console.log("Validation Error:", error.message);
        } else if (error instanceof AuthenticationError) {
            console.log("Auth Error (Code " + error.code + "):", error.message);
        } else {
            console.log("General Error:", error.message);
        }
    }
}

processOrder({ items: [], total: 500 }); // Validation error
processOrder({ items: ["item1"], total: 15000 }); // Stock error
processOrder({ items: ["item1"], total: 500 }); // Auth error
processOrder({ items: ["item1"], total: 500, paymentMethod: "card" }); // Success

console.log();

// -------------------------------------------------------------
// 8. Debugging Techniques
// -------------------------------------------------------------

console.log("=== Debugging Techniques ===");

// 1. Console methods for debugging
const user = { name: "Ali", age: 25, city: "Karachi" };
console.log("Simple log:", user);
console.warn("Yeh ek warning hai");
console.error("Yeh ek error hai");

// Table format mein data dekhna
const users = [
    { name: "Ali", age: 25 },
    { name: "Sara", age: 30 },
    { name: "Ahmed", age: 28 }
];
console.table(users);

// 2. Debugger statement (Browser mein use hota hai)
// Jab yeh line aayegi, browser pause ho jayega
// debugger; 

// 3. Conditional debugging
function debugFactorial(n) {
    console.group("Factorial Calculation for", n);
    
    let result = 1;
    for (let i = 1; i <= n; i++) {
        console.log(`Step ${i}: ${result} * ${i} = ${result * i}`);
        result *= i;
    }
    
    console.groupEnd();
    return result;
}

debugFactorial(5);

console.log();

// -------------------------------------------------------------
// 9. Testing Basics - Simple Assertion Library
// -------------------------------------------------------------

console.log("=== Testing Basics ===");

// Simple assertion function banana
function assert(actual, expected, testName) {
    if (actual === expected) {
        console.log(`✅ PASS: ${testName}`);
        return true;
    } else {
        console.log(`❌ FAIL: ${testName}`);
        console.log(`   Expected: ${expected}, Got: ${actual}`);
        return false;
    }
}

// Test functions
function add(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}

// Tests run karna
console.log("Running Tests...");
assert(add(2, 3), 5, "Addition Test 1");
assert(add(-1, 1), 0, "Addition Test 2");
assert(multiply(3, 4), 12, "Multiplication Test");
assert(add(0, 0), 0, "Addition with Zero");

console.log();

// -------------------------------------------------------------
// 10. Real-World Example: User Registration System
// -------------------------------------------------------------

console.log("=== Real-World: User Registration ===");

class UserRegistrationSystem {
    constructor() {
        this.users = [];
    }
    
    register(userData) {
        try {
            // Validation 1: Email format
            if (!this.isValidEmail(userData.email)) {
                throw new ValidationError("Invalid email format!");
            }
            
            // Validation 2: Password strength
            if (!this.isStrongPassword(userData.password)) {
                throw new ValidationError("Password kam se kam 8 characters ka hona chahiye!");
            }
            
            // Validation 3: Duplicate user
            if (this.users.find(u => u.email === userData.email)) {
                throw new Error("User already exists!");
            }
            
            // Sab kuch theek hai, user add karo
            const newUser = {
                id: this.users.length + 1,
                ...userData,
                createdAt: new Date()
            };
            
            this.users.push(newUser);
            console.log("✅ User registered successfully:", newUser.email);
            return newUser;
            
        } catch (error) {
            console.log("❌ Registration failed:", error.message);
            return null;
        }
    }
    
    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
    
    isStrongPassword(password) {
        return password && password.length >= 8;
    }
}

// Testing registration system
const regSystem = new UserRegistrationSystem();

regSystem.register({ 
    name: "Ali", 
    email: "ali@example.com", 
    password: "strongpass123" 
}); // Success

regSystem.register({ 
    name: "Sara", 
    email: "invalid-email", 
    password: "pass123" 
}); // Invalid email

regSystem.register({ 
    name: "Ahmed", 
    email: "ahmed@example.com", 
    password: "weak" 
}); // Weak password

regSystem.register({ 
    name: "Duplicate", 
    email: "ali@example.com", 
    password: "anotherpass123" 
}); // Duplicate user

console.log("\n=== Module 10 Complete ===");
console.log("Ab aap error handling, debugging aur testing seekh gaye hain!");
