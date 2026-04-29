// ============================================================
// Module 10: Error Handling, Debugging & Testing - Exercises
// JavaScript Mastery Course - Roman Urdu
// ============================================================

/*
INSTRUCTIONS:
Har exercise ko complete karein. Comments mein di gayi instructions follow karein.
Jawab neeche diye gaye "YOUR CODE HERE" section mein likhein.
*/

// -------------------------------------------------------------
// Exercise 1: Safe Division Function
// -------------------------------------------------------------
/*
Ek function banayein jo do numbers ko divide kare.
Agar second number 0 ho, toh custom error phenkein.
Agar inputs number nahi hain, toh TypeError phenkein.
*/

function safeDivide(a, b) {
    // YOUR CODE HERE
    // Step 1: Check if both inputs are numbers
    // Step 2: Check if b is zero
    // Step 3: Return division result
    
    return null; // Placeholder, hata dein jab code likhein
}

// Test cases (unchanged rakhein)
try {
    console.log("Exercise 1 Test 1:", safeDivide(10, 2)); // Expected: 5
} catch (e) {
    console.log("Exercise 1 Test 1 Failed:", e.message);
}

try {
    safeDivide(10, 0);
    console.log("Exercise 1 Test 2 Failed: No error thrown");
} catch (e) {
    console.log("Exercise 1 Test 2 Passed:", e.message);
}

try {
    safeDivide("10", 2);
    console.log("Exercise 1 Test 3 Failed: No error thrown");
} catch (e) {
    console.log("Exercise 1 Test 3 Passed:", e.message);
}

console.log();

// -------------------------------------------------------------
// Exercise 2: JSON Parser with Error Handling
// -------------------------------------------------------------
/*
Ek function banayein jo JSON string ko parse kare.
Agar JSON invalid ho, toh meaningful error return kare.
Valid JSON ke liye parsed object return kare.
*/

function safeJSONParse(jsonString) {
    // YOUR CODE HERE
    // Step 1: Try to parse the JSON
    // Step 2: If error occurs, throw custom error with message
    // Step 3: Return parsed object
    
    return null; // Placeholder
}

// Test cases
console.log("Exercise 2 Tests:");
console.log(safeJSONParse('{"name": "Ali"}')); // Expected: {name: "Ali"}

try {
    safeJSONParse('{invalid json}');
    console.log("Exercise 2 Test 2 Failed: No error thrown");
} catch (e) {
    console.log("Exercise 2 Test 2 Passed:", e.message);
}

console.log();

// -------------------------------------------------------------
// Exercise 3: Age Validator with Custom Error
// -------------------------------------------------------------
/*
Custom error class banayein "AgeValidationError"
Function banayein jo age validate kare:
- Age number honi chahiye
- Age 0 se 150 ke beech honi chahiye
- Agar invalid ho, toh AgeValidationError phenkein
*/

// YOUR CODE HERE: Custom error class banayein


function validateAge(age) {
    // YOUR CODE HERE: Validation logic likhein
    
    return true; // Placeholder
}

// Test cases
console.log("Exercise 3 Tests:");
try {
    console.log("Test 1:", validateAge(25)); // Expected: true
} catch (e) {
    console.log("Test 1 Failed:", e.message);
}

try {
    validateAge(-5);
    console.log("Test 2 Failed: No error thrown");
} catch (e) {
    console.log("Test 2 Passed:", e.name, "-", e.message);
}

try {
    validateAge(200);
    console.log("Test 3 Failed: No error thrown");
} catch (e) {
    console.log("Test 3 Passed:", e.name, "-", e.message);
}

console.log();

// -------------------------------------------------------------
// Exercise 4: Async Error Handling
// -------------------------------------------------------------
/*
Async function banayein jo fake API call simulate kare.
2 seconds baad resolve ho agar ID positive hai.
Reject ho agar ID negative hai.
Try/catch use karke error handle karein.
*/

async function fetchProduct(productId) {
    // YOUR CODE HERE
    // Promise return karein jo:
    // - Positive ID par resolve ho with product object
    // - Negative ID par reject ho with error
    
    return null; // Placeholder
}

async function getProductDetails(id) {
    try {
        // YOUR CODE HERE: fetchProduct ko call karein aur result print karein
        console.log("Fetching product...");
        
    } catch (error) {
        // YOUR CODE HERE: Error handle karein
        console.log("Error occurred");
    }
}

// Test (uncomment to test)
// getProductDetails(123);
// getProductDetails(-1);

console.log("Exercise 4: Async function ready for testing\n");

// -------------------------------------------------------------
// Exercise 5: Retry Logic for Failed Operations
// -------------------------------------------------------------
/*
Function banayein jo failed operation ko 3 baar retry kare.
Agar sab attempts fail hon, toh final error phenkein.
*/

async function retryOperation(operation, maxRetries = 3) {
    // YOUR CODE HERE
    // Loop chalayein maxRetries tak
    // Try karein operation ko
    // Success par return karein
    // Failure par retry karein
    // Sab fail hone par error phenkein
    
    throw new Error("Retry logic not implemented");
}

// Fake failing function (50% chance of failure)
function flakyAPI() {
    return new Promise((resolve, reject) => {
        if (Math.random() > 0.5) {
            resolve("Success!");
        } else {
            reject(new Error("Random failure"));
        }
    });
}

// Test (uncomment to test)
// retryOperation(flakyAPI).then(console.log).catch(console.error);

console.log("Exercise 5: Retry logic ready for testing\n");

// -------------------------------------------------------------
// Exercise 6: Input Validation Function
// -------------------------------------------------------------
/*
Form validation function banayein jo user input check kare:
- Name: 3-50 characters, sirf letters aur spaces
- Email: Valid email format
- Password: Min 8 chars, at least one number
- Age: 18-100 ke beech

Validation errors array return karein (empty agar sab valid)
*/

function validateForm(formData) {
    const errors = [];
    
    // YOUR CODE HERE: Har field ko validate karein
    // Invalid fields ke liye errors array mein message add karein
    
    return errors;
}

// Test cases
console.log("Exercise 6 Tests:");
const validData = {
    name: "Ali Khan",
    email: "ali@example.com",
    password: "password123",
    age: 25
};

const invalidData = {
    name: "Al",
    email: "invalid-email",
    password: "weak",
    age: 15
};

console.log("Valid data errors:", validateForm(validData)); // Expected: []
console.log("Invalid data errors:", validateForm(invalidData)); // Expected: errors array

console.log();

// -------------------------------------------------------------
// Exercise 7: Debugging Challenge
// -------------------------------------------------------------
/*
Neeche diye gaye code mein 3 bugs hain.
Unhein dhund kar fix karein.
*/

function calculateDiscount(price, discountPercent) {
    // Bug 1: Variable declaration missing
    discountedPrice = price - (price * discountPercent / 100);
    
    // Bug 2: Wrong comparison operator
    if (discountedPrice = 0) {
        throw new Error("Invalid discount");
    }
    
    // Bug 3: Wrong return type
    return discountedPrice.toString();
}

// Fix the bugs above and test
try {
    console.log("Exercise 7 Test:", calculateDiscount(100, 20)); // Expected: 80
} catch (e) {
    console.log("Exercise 7 Failed:", e.message);
}

console.log();

// -------------------------------------------------------------
// Exercise 8: Simple Assertion Library
// -------------------------------------------------------------
/*
Apni assertion library banayein with following methods:
- assertEquals(actual, expected, message)
- assertTrue(value, message)
- assertFalse(value, message)
- assertThrows(fn, errorType, message)

Har assertion pass/fail console mein print kare.
*/

const myAssert = {
    assertEquals: function(actual, expected, message) {
        // YOUR CODE HERE
    },
    
    assertTrue: function(value, message) {
        // YOUR CODE HERE
    },
    
    assertFalse: function(value, message) {
        // YOUR CODE HERE
    },
    
    assertThrows: function(fn, errorType, message) {
        // YOUR CODE HERE
    }
};

// Test your assertion library
console.log("Exercise 8: Testing custom assertions");
myAssert.assertEquals(2 + 2, 4, "Addition works");
myAssert.assertTrue(true, "True is true");
myAssert.assertFalse(false, "False is false");

console.log();

// -------------------------------------------------------------
// Exercise 9: Test Runner Implementation
// -------------------------------------------------------------
/*
Simple test runner banayein jo multiple tests run kare.
Features:
- Tests register karne ka method
- Sab tests run karne ka method
- Pass/Fail count display karna
*/

class SimpleTestRunner {
    constructor() {
        this.tests = [];
        this.passed = 0;
        this.failed = 0;
    }
    
    register(name, testFn) {
        // YOUR CODE HERE: Test register karein
    }
    
    run() {
        // YOUR CODE HERE: Sab tests run karein
        // Pass/fail count update karein
        // Final report print karein
    }
}

// Example usage
const runner = new SimpleTestRunner();

runner.register("Addition Test", () => {
    if (2 + 2 !== 4) throw new Error("Addition failed");
});

runner.register("String Test", () => {
    if ("hello".length !== 5) throw new Error("String length failed");
});

// Uncomment to test
// runner.run();

console.log("Exercise 9: Test runner ready\n");

// -------------------------------------------------------------
// Exercise 10: Real-World User Registration Flow
// -------------------------------------------------------------
/*
Complete user registration system banayein with:
1. Input validation (email, password, age)
2. Duplicate user check
3. Password hashing simulation
4. Success/Error handling
5. Confirmation email simulation (async)

Custom errors use karein har scenario ke liye.
*/

class RegistrationSystem {
    constructor() {
        this.users = [];
    }
    
    async register(userData) {
        // YOUR CODE HERE: Complete flow implement karein
        
        return { success: false, message: "Not implemented" };
    }
    
    _validateEmail(email) {
        // YOUR CODE HERE
        return true; // Placeholder
    }
    
    _validatePassword(password) {
        // YOUR CODE HERE
        return true; // Placeholder
    }
    
    _hashPassword(password) {
        // Simple hash simulation
        return "hashed_" + password;
    }
}

// Test
const regSystem = new RegistrationSystem();
regSystem.register({
    email: "test@example.com",
    password: "securepass123",
    age: 25,
    name: "Test User"
}).then(result => {
    console.log("Exercise 10 Result:", result);
});

console.log("Exercise 10: Registration system ready\n");

// ============================================================
// BONUS EXERCISES
// ============================================================

// Bonus 1: Create error logging service that saves errors to localStorage
// Bonus 2: Implement circuit breaker pattern for API calls
// Bonus 3: Create a promise-based retry utility with exponential backoff

console.log("=== Module 10 Exercises Complete ===");
console.log("Ab aapne error handling, debugging aur testing practice kar li hai!");
