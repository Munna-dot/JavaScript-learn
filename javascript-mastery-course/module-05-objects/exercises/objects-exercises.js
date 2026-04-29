// =====================================================
// MODULE 5: OBJECTS - EXERCISES
// JavaScript Mastery Course - Roman Urdu
// =====================================================

console.log("=== MODULE 5: OBJECTS EXERCISES ===\n");

// =====================================================
// EXERCISE 1: Basic Object Creation
// =====================================================
console.log("--- EXERCISE 1: Basic Object Creation ---");

// TODO: Ek "book" naam ka object banao jismein ye properties hon:
// - title (string)
// - author (string)  
// - year (number)
// - isAvailable (boolean)
// Aur console mein print karo

let book = {
    // Apna code yahan likho
    
};

console.log("Book:", book);


// =====================================================
// EXERCISE 2: Object Methods
// =====================================================
console.log("\n--- EXERCISE 2: Object Methods ---");

// TODO: Ek "calculator" object banao jismein ye methods hon:
// - add(a, b) - do numbers ka sum return kare
// - subtract(a, b) - do numbers ka difference return kare
// - multiply(a, b) - do numbers ka product return kare
// - divide(a, b) - do numbers ka quotient return kare

let calculator = {
    // Apna code yahan likho
    
};

console.log("Addition:", calculator.add(5, 3)); // Expected: 8
console.log("Subtraction:", calculator.subtract(10, 4)); // Expected: 6
console.log("Multiplication:", calculator.multiply(3, 7)); // Expected: 21
console.log("Division:", calculator.divide(20, 4)); // Expected: 5


// =====================================================
// EXERCISE 3: Property Manipulation
// =====================================================
console.log("\n--- EXERCISE 3: Property Manipulation ---");

// TODO: Ek "user" object banao aur ye operations perform karo:
// 1. name, email, age properties add karo
// 2. age ko 5 saal increase karo
// 3. ek nayi property "country" add karo
// 4. email property delete karo

let user = {
    // Apna code yahan likho
    
};

console.log("Updated User:", user);


// =====================================================
// EXERCISE 4: Object Iteration
// =====================================================
console.log("\n--- EXERCISE 4: Object Iteration ---");

// TODO: Ek "product" object banao jismein kam az kam 5 properties hon
// for...in loop use karke saari properties aur unki values print karo

let product = {
    // Apna code yahan likho
    
};

// Yahan loop likho


// =====================================================
// EXERCISE 5: Object Destructuring
// =====================================================
console.log("\n--- EXERCISE 5: Object Destructuring ---");

// TODO: Neeche diye gaye "student" object se destructuring use karke
// name, course aur city variables mein values extract karo
// Default value use karo grade ke liye agar exist na kare (default: 'A')

let student = {
    name: "Fatima",
    course: "Web Development",
    city: "Lahore",
    age: 22,
    marks: 85
};

// Apna destructuring code yahan likho

console.log("Name:", name);
console.log("Course:", course);
console.log("City:", city);
console.log("Grade:", grade); // Expected: 'A' (default)


// =====================================================
// EXERCISE 6: Nested Objects
// =====================================================
console.log("\n--- EXERCISE 6: Nested Objects ---");

// TODO: Ek "company" object banao jismein nested structure ho:
// - company name
// - established year
// - departments (nested object):
//   - IT department (head, employees count, projects array)
//   - HR department (head, employees count, projects array)
// - CEO (nested object with name and experience)

// Phir neeche diye gaye questions ke answers nikalo:
// 1. IT department head ka naam
// 2. HR ke projects kitne hain
// 3. CEO ka experience

let company = {
    // Apna code yahan likho
    
};

// Answers nikalne ka code yahan likho


// =====================================================
// EXERCISE 7: Constructor Function
// =====================================================
console.log("\n--- EXERCISE 7: Constructor Function ---");

// TODO: Ek "Car" constructor function banao jo ye properties le:
// - brand
// - model
// - year
// - color
// Aur ek method "getInfo()" jo car ki complete information return kare

// Phir 3 alag alag cars create karo

function Car(brand, model, year, color) {
    // Apna code yahan likho
    
}

// 3 cars create karo aur unki info print karo


// =====================================================
// EXERCISE 8: ES6 Class
// =====================================================
console.log("\n--- EXERCISE 8: ES6 Class ---");

// TODO: Ek "Rectangle" class banao jo:
// - constructor mein length aur width le
// - area() method ho jo area return kare
// - perimeter() method ho jo perimeter return kare
// - isSquare() method ho jo check kare ke square hai ya nahi

// Phir 2 rectangles create karo aur test karo

class Rectangle {
    // Apna code yahan likho
    
}

// Test karo


// =====================================================
// EXERCISE 9: Object Copying (Spread vs Assign)
// =====================================================
console.log("\n--- EXERCISE 9: Object Copying ---");

// TODO: Ek originalObject banao aur usse 3 alag tareeqon se copy karo:
// 1. Spread operator (...) use karke
// 2. Object.assign() use karke
// 3. JSON.parse(JSON.stringify()) use karke

// Har copy mein kuch change karo aur dekho original par asar hota hai ya nahi

let originalObject = {
    name: "Original",
    value: 100,
    nested: {
        data: "test"
    }
};

// Apna copying code yahan likho


// =====================================================
// EXERCISE 10: Real-World E-commerce Scenario
// =====================================================
console.log("\n--- EXERCISE 10: E-commerce Scenario ---");

// TODO: Ek complete e-commerce system banao:

// 1. Product objects banao (kam az kam 3 products)
//    har product mein: id, name, price, category, stock, rating

// 2. ShoppingCart object banao jismein:
//    - items array (products store honge)
//    - addItem(product, quantity) method
//    - removeItem(productId) method
//    - calculateTotal() method
//    - checkout() method

// 3. Test karo:
//    - Products add karo cart mein
//    - Total calculate karo
//    - Koi item remove karo
//    - Checkout karo

// Apna complete code yahan likho


console.log("\n=== EXERCISES COMPLETE ===");
console.log("Apne solutions verify karne ke liye upar diye gaye expected outputs check karein!");
