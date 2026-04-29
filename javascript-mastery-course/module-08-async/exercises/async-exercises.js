// =====================================================
// MODULE 8: ASYNCHRONOUS JAVASCRIPT - EXERCISES
// 10 Practical Exercises in Roman Urdu
// =====================================================

console.log("=== Module 8 Exercises ===\n");

// ==========================================
// EXERCISE 1: Simple Callback
// ==========================================
/*
TASK: Ek function banao jo naam aur callback le.
2 seconds baad callback call kare with message "Hello [name]!".
*/

function greetWithDelay(name, callback) {
    // Apna code yahan likhein
    setTimeout(() => {
        callback(`Hello ${name}!`);
    }, 2000);
}

// Test (Uncomment to run):
// greetWithDelay("Ali", (message) => {
//     console.log("Exercise 1:", message);
// });


// ==========================================
// EXERCISE 2: Promise Creation
// ==========================================
/*
TASK: Ek promise banao jo 1 second baad resolve ho with value "Task Complete".
Agar error ho toh reject kare with "Task Failed".
*/

function createTaskPromise(shouldSucceed) {
    // Apna code yahan likhein
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldSucceed) {
                resolve("Task Complete");
            } else {
                reject("Task Failed");
            }
        }, 1000);
    });
}

// Test (Uncomment to run):
// createTaskPromise(true)
//     .then(result => console.log("Exercise 2:", result))
//     .catch(error => console.error("Exercise 2:", error));


// ==========================================
// EXERCISE 3: Multiple Promises with Promise.all
// ==========================================
/*
TASK: Teen promises banao jo different times mein resolve hon.
Promise.all use karke sabka result ek saath print karo.
*/

let task1 = new Promise(resolve => setTimeout(() => resolve("Task 1 Done"), 500));
let task2 = new Promise(resolve => setTimeout(() => resolve("Task 2 Done"), 1000));
let task3 = new Promise(resolve => setTimeout(() => resolve("Task 3 Done"), 1500));

// Apna code yahan likhein
// Promise.all ka use karein


// ==========================================
// EXERCISE 4: Convert Callback to Promise
// ==========================================
/*
TASK: Neeche diye gaye callback-based function ko Promise mein convert karo.
*/

// Callback version
function loadDataCallback(callback) {
    setTimeout(() => {
        callback("Data loaded successfully");
    }, 1000);
}

// Promise version banao
function loadDataPromise() {
    // Apna code yahan likhein
}

// Test (Uncomment to run):
// loadDataPromise().then(result => console.log("Exercise 4:", result));


// ==========================================
// EXERCISE 5: Async/Await Function
// ==========================================
/*
TASK: Ek async function banao jo loadDataPromise() ko await kare
aur result ko print kare with message "Received: [result]".
*/

// Apna code yahan likhein
async function displayData() {
    // Yahan code likhein
}

// Test (Uncomment to run):
// displayData();


// ==========================================
// EXERCISE 6: Error Handling with Try/Catch
// ==========================================
/*
TASK: Ek async function banao jo error handle kare.
Agar promise reject ho toh catch block mein error message print ho.
*/

function mayFailPromise(shouldFail) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) {
                reject("Koi galti ho gayi!");
            } else {
                resolve("Sab theek hai!");
            }
        }, 1000);
    });
}

async function handleError() {
    // Apna code yahan likhein (try/catch use karein)
}

// Test (Uncomment to run):
// handleError(true);


// ==========================================
// EXERCISE 7: Sequential API Calls
// ==========================================
/*
TASK: Teen functions banao jo sequentially execute hon using async/await.
Har function 1 second wait kare aur apna number return kare.
Expected output: "Step 1", "Step 2", "Step 3"
*/

function step1() {
    return new Promise(resolve => setTimeout(() => resolve("Step 1"), 1000));
}

function step2() {
    return new Promise(resolve => setTimeout(() => resolve("Step 2"), 1000));
}

function step3() {
    return new Promise(resolve => setTimeout(() => resolve("Step 3"), 1000));
}

async function runSteps() {
    // Apna code yahan likhein (teeno ko sequentially call karein)
}

// Test (Uncomment to run):
// runSteps();


// ==========================================
// EXERCISE 8: Race Condition
// ==========================================
/*
TASK: Promise.race use karke dekho kaunsa promise pehle complete hota hai.
Do promises banao: ek 500ms mein, dusra 2000ms mein.
*/

let fastPromise = new Promise(resolve => setTimeout(() => resolve("Fast!"), 500));
let slowPromise = new Promise(resolve => setTimeout(() => resolve("Slow!"), 2000));

// Apna code yahan likhein (Promise.race use karein)


// ==========================================
// EXERCISE 9: Retry Logic
// ==========================================
/*
TASK: Ek function banao jo failed promise ko 3 baar retry kare.
Agar teesri baar bhi fail ho toh final error return kare.
*/

async function retryOperation(operation, maxRetries) {
    // Apna code yahan likhein
    // Loop chalao maxRetries tak
    // Try/catch use karo
    // Agar success toh return, warna retry
}

// Test ke liye ek failing function
let attemptCount = 0;
function flakyOperation() {
    return new Promise((resolve, reject) => {
        attemptCount++;
        if (attemptCount >= 3) {
            resolve("Finally succeeded!");
        } else {
            reject(`Attempt ${attemptCount} failed`);
        }
    });
}

// Test (Uncomment to run):
// retryOperation(flakyOperation, 3).then(result => console.log("Exercise 9:", result));


// ==========================================
// EXERCISE 10: Real-World Scenario - User Data Fetch
// ==========================================
/*
TASK: Ek complete flow banao:
1. User ID fetch karo (simulate with 1s delay)
2. Us user ka data fetch karo (simulate with 1s delay)
3. User ke posts fetch karo (simulate with 1s delay)
4. Sab data ek object mein return karo

Async/await aur try/catch ka use karein.
*/

function fetchUserId() {
    return new Promise(resolve => setTimeout(() => resolve(123), 1000));
}

function fetchUserData(userId) {
    return new Promise(resolve => 
        setTimeout(() => resolve({ id: userId, name: "Ahmed", email: "ahmed@example.com" }), 1000)
    );
}

function fetchUserPosts(userId) {
    return new Promise(resolve => 
        setTimeout(() => resolve(["Post 1", "Post 2", "Post 3"]), 1000)
    );
}

async function completeUserProfile() {
    // Apna code yahan likhein
    // 1. User ID fetch
    // 2. User Data fetch
    // 3. Posts fetch
    // 4. Sab kuch ek object mein return
}

// Test (Uncomment to run):
// completeUserProfile().then(profile => console.log("Exercise 10:", profile));


console.log("\n=== All Exercises Defined ===");
console.log("Uncomment test cases to run each exercise!");
