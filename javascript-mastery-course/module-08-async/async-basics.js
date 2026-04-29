// =====================================================
// MODULE 8: ASYNCHRONOUS JAVASCRIPT
// Complete Tutorial in Roman Urdu
// =====================================================

console.log("=== Module 8: Asynchronous JavaScript ===\n");

// ==========================================
// 1. ASYNCHRONOUS PROGRAMMING KYA HAI?
// ==========================================
/*
JavaScript single-threaded hai, matlab ek waqt mein ek hi kaam karta hai.
Lekin kuch kaam time lete hain (jaise API calls, file reading, timers).
Agar hum inka wait karte rahein toh pura app freeze ho jayega.

Isliye hum "Asynchronous" code likhte hain jo background mein chalta hai
aur jab kaam complete hota hai toh result return karta hai.
*/

// ==========================================
// 2. CALLBACK FUNCTIONS
// ==========================================
/*
Callback ek function hai jo kisi aur function ke andar pass kiya jata hai
aur baad mein execute hota hai jab kaam complete ho jaye.
*/

console.log("--- Callback Functions ---");

function doWork(message, callback) {
    console.log(`Shuru: ${message}`);
    // setTimeout simulate karta hai ki kaam mein time lag raha hai
    setTimeout(() => {
        console.log(`Complete: ${message}`);
        callback(); // Kaam complete hone ke baad callback call hota hai
    }, 1000);
}

doWork("Data load ho raha hai", () => {
    console.log("Ab next kaam shuru kar sakte hain!\n");
});

// PROBLEM: Callback Hell
/*
Jab hum multiple async operations ko chain karte hain,
toh code bahut zyada nested ho jata hai. Isey "Callback Hell" kehte hain.
*/

// ==========================================
// 3. PROMISES
// ==========================================
/*
Promise ek object hai jo future mein ya toh success (resolve) dega
ya failure (reject). Ye callback hell se bachne ka tareeka hai.

States of Promise:
1. Pending: Shuru mein hota hai
2. Fulfilled (Resolved): Kaam successfully complete
3. Rejected: Kaam fail ho gaya
*/

console.log("--- Promises ---");

// Ek simple promise banana
let dataFetchPromise = new Promise((resolve, reject) => {
    let success = true; // Change to false to test error
    
    setTimeout(() => {
        if (success) {
            resolve("Data successfully fetch ho gaya!");
        } else {
            reject("Error: Data fetch nahi ho paya.");
        }
    }, 1500);
});

// Promise ko use karna (.then aur .catch)
dataFetchPromise
    .then((result) => {
        console.log(result);
        console.log("Ab data process kar rahe hain...\n");
    })
    .catch((error) => {
        console.error(error);
    });

// Multiple Promises: Promise.all
/*
Promise.all tab use hota hai jab humein multiple promises ka wait karna ho
aur sab complete hone par result chahiye.
*/

let promise1 = new Promise(resolve => setTimeout(() => resolve("Result 1"), 1000));
let promise2 = new Promise(resolve => setTimeout(() => resolve("Result 2"), 1500));
let promise3 = new Promise(resolve => setTimeout(() => resolve("Result 3"), 2000));

Promise.all([promise1, promise2, promise3])
    .then((values) => {
        console.log("--- Promise.all Results ---");
        console.log(values); // ["Result 1", "Result 2", "Result 3"]
        console.log("Sabhi promises complete ho gaye!\n");
    });

// Promise.race
/*
Promise.race pehle complete hone wale promise ka result deta hai.
*/

Promise.race([promise1, promise2, promise3])
    .then((value) => {
        console.log("--- Promise.race Winner ---");
        console.log(`Pehla complete hua: ${value}\n`);
    });

// ==========================================
// 4. ASYNC / AWAIT
// ==========================================
/*
Async/Await modern syntax hai jo promises ko handle karne ka sabse aasaan tareeka hai.
Ye code ko synchronous jaisa dikhta hai lekin asynchronous chalta hai.

- 'async' keyword function ke saath lagta hai.
- 'await' keyword promise ke saath lagta hai jo result ka wait karta hai.
*/

console.log("--- Async/Await ---");

// Ek function jo promise return karta hai
function getData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Async/Await se data aa gaya!");
        }, 1000);
    });
}

// Async function banana
async function fetchData() {
    console.log("Data fetch shuru...");
    
    // Wait karo jab tak promise resolve na ho
    let result = await getData();
    
    console.log(result);
    console.log("Ab agla kaam kar sakte hain.\n");
}

fetchData();

// Error Handling with Async/Await (Try/Catch)
async function fetchDataWithErrorHandling() {
    try {
        console.log("Fetching data with error handling...");
        
        // Simulate error
        let shouldFail = false;
        if (shouldFail) {
            throw new Error("Koi problem aa gayi!");
        }
        
        let data = await getData();
        console.log(data);
    } catch (error) {
        console.error("Error pakda gaya:", error.message);
    } finally {
        console.log("Ye block hamesha chalega (cleanup ke liye).\n");
    }
}

fetchDataWithErrorHandling();

// ==========================================
// 5. EVENT LOOP
// ==========================================
/*
JavaScript Event Loop ye manage karta hai ki async operations kab execute honge.

Flow:
1. Call Stack: Code execute hota hai
2. Web APIs: Browser/Node.js async tasks handle karta hai (setTimeout, fetch)
3. Task Queue (Callback Queue): Completed tasks wait karte hain
4. Event Loop: Check karta hai agar Call Stack khali hai, toh Queue se task utha kar stack mein daalta hai
*/

console.log("--- Event Loop Demo ---");

console.log("1. Start");

setTimeout(() => {
    console.log("2. Timeout complete (Web API se aaya)");
}, 0);

Promise.resolve().then(() => {
    console.log("3. Promise resolve (Microtask queue se aaya)");
});

console.log("4. End");

/*
Output Order:
1. Start
2. End
3. Promise resolve (Microtasks priority paate hain)
4. Timeout complete (Macrotasks baad mein aate hain)
*/

// ==========================================
// 6. FETCH API (Browser mein)
// ==========================================
/*
Fetch API HTTP requests bhejne ke liye use hoti hai (APIs se data lane ke liye).
Ye promises return karti hai.
*/

// Example (Browser mein run karein):
/*
async function getUserData() {
    try {
        let response = await fetch('https://jsonplaceholder.typicode.com/users/1');
        let data = await response.json();
        console.log("User Data:", data);
    } catch (error) {
        console.error("Fetch error:", error);
    }
}
*/

// ==========================================
// 7. TIMING FUNCTIONS
// ==========================================

// setTimeout: Ek baar execute karo baad mein
let timerId = setTimeout(() => {
    console.log("Ye 3 seconds baad print hoga");
}, 3000);

// clearTimeout: Timer cancel karne ke liye
// clearTimeout(timerId);

// setInterval: Har interval par execute karo
let count = 0;
let intervalId = setInterval(() => {
    count++;
    console.log(`Interval count: ${count}`);
    if (count >= 3) {
        clearInterval(intervalId); // Stop after 3 times
        console.log("Interval stopped.\n");
    }
}, 1000);

console.log("\n=== Module 8 Complete ===");
console.log("Next: Exercises file check karein!");
