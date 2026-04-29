/**
 * MODULE 14: ADVANCED CONCEPTS - EXERCISES
 * 
 * Yeh exercises aapko Closures, Event Loop, Design Patterns aur Generators
 * mein mahir banayengi. Har exercise ko Roman Urdu comments ke sath solve karein.
 */

// ============================================================
// EXERCISE 1: PRIVATE COUNTER WITH CLOSURE
// ============================================================
// Task: Ek function likhein jo ek private counter banaye.
// Usmein increment(), decrement(), aur getCount() methods hon.
// Bahar se direct count variable access na ho sake.

function createPrivateCounter(initialValue = 0) {
    // Apna code yahan likhein
    let count = initialValue;
    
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

// Test
const myCounter = createPrivateCounter(10);
console.log("Exercise 1:", myCounter.increment()); // 11
console.log("Exercise 1:", myCounter.decrement()); // 10
// console.log(myCounter.count); // undefined (private hai)


// ============================================================
// EXERCISE 2: DATA HIDING WITH CLOSURE
// ============================================================
// Task: Ek "User" factory function banayein jo naam aur password le.
// Password private hona chahiye. Sirf checkPassword() method se verify ho sake.

function createUser(name, password) {
    // Apna code yahan likhein
    let privatePassword = password;
    
    return {
        name: name,
        checkPassword: function(inputPass) {
            return inputPass === privatePassword;
        },
        changePassword: function(newPass) {
            privatePassword = newPass;
            return "Password changed successfully";
        }
    };
}

// Test
const user = createUser("Ali", "secret123");
console.log("Exercise 2:", user.checkPassword("secret123")); // true
console.log("Exercise 2:", user.checkPassword("wrong"));     // false


// ============================================================
// EXERCISE 3: EVENT LOOP PREDICTION
// ============================================================
// Task: Neeche diye gaye code ka output predict karein, phir run karke check karein.

console.log("\n--- Exercise 3: Event Loop Prediction ---");

function eventLoopTest() {
    console.log("A. Start");
    
    setTimeout(() => {
        console.log("B. setTimeout");
    }, 0);
    
    Promise.resolve().then(() => {
        console.log("C. Promise 1");
    });
    
    Promise.resolve().then(() => {
        console.log("D. Promise 2");
    });
    
    console.log("E. End");
}

// Pehle predict karein, phir uncomment karke run karein:
eventLoopTest();


// ============================================================
// EXERCISE 4: CURRIED MULTIPLIER
// ============================================================
// Task: Ek curried function likhein jo 3 numbers ko multiply kare.
// Example: multiply(2)(3)(4) should return 24

function curriedMultiply(a) {
    // Apna code yahan likhein
    return function(b) {
        return function(c) {
            return a * b * c;
        };
    };
}

// Test
console.log("Exercise 4:", curriedMultiply(2)(3)(4)); // 24
console.log("Exercise 4:", curriedMultiply(5)(10)(2)); // 100


// ============================================================
// EXERCISE 5: MEMOIZE FUNCTION
// ============================================================
// Task: Ek memoize function likhein jo square calculation ko cache kare.

function memoizeSquare(fn) {
    const cache = {};
    
    return function(num) {
        // Apna code yahan likhein
        if (cache[num]) {
            console.log("Fetching from cache...");
            return cache[num];
        }
        
        console.log("Calculating...");
        const result = fn(num);
        cache[num] = result;
        return result;
    };
}

function square(n) {
    return n * n;
}

const memoizedSquare = memoizeSquare(square);

// Test
console.log("Exercise 5:", memoizedSquare(5)); // Calculating... 25
console.log("Exercise 5:", memoizedSquare(5)); // Fetching from cache... 25
console.log("Exercise 5:", memoizedSquare(6)); // Calculating... 36


// ============================================================
// EXERCISE 6: SINGLETON LOGGER
// ============================================================
// Task: Ek Logger class banayein jo Singleton pattern follow kare.
// Sirf ek hi logger instance hona chahiye pura application mein.

class Logger {
    constructor() {
        // Apna code yahan likhein
        if (Logger.instance) {
            return Logger.instance;
        }
        this.logs = [];
        Logger.instance = this;
    }
    
    log(message) {
        const timestamp = new Date().toISOString();
        const logEntry = `[${timestamp}] ${message}`;
        this.logs.push(logEntry);
        console.log(logEntry);
    }
    
    getLogs() {
        return this.logs;
    }
}

// Test
const logger1 = new Logger();
const logger2 = new Logger();

console.log("Exercise 6:", logger1 === logger2); // true (same instance)
logger1.log("First message");
logger2.log("Second message");


// ============================================================
// EXERCISE 7: MODULE PATTERN - SHOPPING CART
// ============================================================
// Task: ShoppingCart module banayein IIFE use karke.
// Private: items array
// Public: addItem(item), removeItem(itemName), getTotal(), clearCart()

const ShoppingCart = (function() {
    // Apna code yahan likhein
    let items = [];
    
    return {
        addItem: function(item) {
            items.push(item);
        },
        removeItem: function(itemName) {
            items = items.filter(item => item.name !== itemName);
        },
        getTotal: function() {
            return items.reduce((sum, item) => sum + item.price, 0);
        },
        clearCart: function() {
            items = [];
        },
        getItems: function() {
            return [...items]; // Copy return karein
        }
    };
})();

// Test
ShoppingCart.addItem({ name: "Laptop", price: 1000 });
ShoppingCart.addItem({ name: "Mouse", price: 20 });
console.log("Exercise 7 Total:", ShoppingCart.getTotal()); // 1020
ShoppingCart.removeItem("Mouse");
console.log("Exercise 7 Total after remove:", ShoppingCart.getTotal()); // 1000


// ============================================================
// EXERCISE 8: PUB-SUB NOTIFICATION SYSTEM
// ============================================================
// Task: Ek simple Pub-Sub system banayein jisse users subscribe aur unsubscribe kar sakein.

class SimplePubSub {
    constructor() {
        this.subscribers = {};
    }
    
    subscribe(event, callback) {
        // Apna code yahan likhein
        if (!this.subscribers[event]) {
            this.subscribers[event] = [];
        }
        this.subscribers[event].push(callback);
    }
    
    unsubscribe(event, callback) {
        if (this.subscribers[event]) {
            this.subscribers[event] = this.subscribers[event].filter(cb => cb !== callback);
        }
    }
    
    publish(event, data) {
        if (this.subscribers[event]) {
            this.subscribers[event].forEach(callback => callback(data));
        }
    }
}

// Test
const pubsub = new SimplePubSub();

const callback1 = (data) => console.log("Subscriber 1 received:", data);
const callback2 = (data) => console.log("Subscriber 2 received:", data);

pubsub.subscribe('news', callback1);
pubsub.subscribe('news', callback2);

console.log("Exercise 8:");
pubsub.publish('news', "Breaking News!"); // Dono subscribers ko message jayega

pubsub.unsubscribe('news', callback1);
pubsub.publish('news', "More News!"); // Sirf subscriber 2 ko jayega


// ============================================================
// EXERCISE 9: GENERATOR - ID CREATOR
// ============================================================
// Task: Ek generator function banayein jo unique IDs generate kare.
// Format: "ID-1", "ID-2", "ID-3"...

function* idGenerator(prefix = "ID") {
    // Apna code yahan likhein
    let id = 1;
    while(true) {
        yield `${prefix}-${id}`;
        id++;
    }
}

// Test
const genIds = idGenerator();
console.log("Exercise 9:", genIds.next().value); // ID-1
console.log("Exercise 9:", genIds.next().value); // ID-2
console.log("Exercise 9:", genIds.next().value); // ID-3

const customGen = idGenerator("USER");
console.log("Exercise 9:", customGen.next().value); // USER-1


// ============================================================
// EXERCISE 10: FACTORY PATTERN - VEHICLE FACTORY
// ============================================================
// Task: Ek vehicle factory banayein jo different types ki vehicles banaye.
// Types: 'car', 'bike', 'truck'
// Har vehicle ke paas drive() method ho jo appropriate message return kare.

function createVehicle(type, brand, model) {
    // Apna code yahan likhein
    if (type === 'car') {
        return {
            type: 'Car',
            brand: brand,
            model: model,
            drive: function() {
                return `Driving ${brand} ${model} on the road!`;
            }
        };
    } else if (type === 'bike') {
        return {
            type: 'Bike',
            brand: brand,
            model: model,
            drive: function() {
                return `Riding ${brand} ${model} on the street!`;
            }
        };
    } else if (type === 'truck') {
        return {
            type: 'Truck',
            brand: brand,
            model: model,
            drive: function() {
                return `Hauling with ${brand} ${model}!`;
            }
        };
    }
    
    throw new Error("Invalid vehicle type");
}

// Test
const car = createVehicle('car', 'Toyota', 'Corolla');
const bike = createVehicle('bike', 'Honda', 'CD70');
const truck = createVehicle('truck', 'Ford', 'F-150');

console.log("Exercise 10:", car.drive());
console.log("Exercise 10:", bike.drive());
console.log("Exercise 10:", truck.drive());


// ============================================================
// BONUS EXERCISE: ASYNC GENERATOR FOR API CALLS
// ============================================================
// Task: Ek async generator banayein jo fake API calls simulate kare.

async function* fetchUserData(userIds) {
    for (let id of userIds) {
        // Fake API delay
        await new Promise(resolve => setTimeout(resolve, 100));
        
        yield {
            id: id,
            name: `User ${id}`,
            email: `user${id}@example.com`
        };
    }
}

// Test (Uncomment to run)
async function testAsyncGenerator() {
    const ids = [1, 2, 3, 4, 5];
    const userGen = fetchUserData(ids);
    
    console.log("\n--- Bonus: Async Generator ---");
    for await (let user of userGen) {
        console.log("Fetched:", user);
    }
}

// testAsyncGenerator();

console.log("\n=== Module 14 Exercises Complete! ===");
console.log("Aap ne Advanced JavaScript Concepts seekh liye hain!");
console.log("Ab aap Senior Developer level ke concepts samajhte hain.");
