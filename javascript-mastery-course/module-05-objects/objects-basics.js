// =====================================================
// MODULE 5: OBJECTS AUR OBJECT METHODS
// JavaScript Mastery Course - Roman Urdu
// =====================================================

console.log("=== MODULE 5: OBJECTS AUR OBJECT METHODS ===\n");

// =====================================================
// TOPIC 1: OBJECT KYA HAI?
// =====================================================
console.log("--- TOPIC 1: OBJECT KYA HAI? ---");

// Object ek data structure hai jo key-value pairs store karta hai
// Real life example: Ek student ka record

let student = {
    name: "Ali",
    age: 20,
    course: "JavaScript",
    isActive: true,
    marks: [85, 90, 78],
    address: {
        city: "Karachi",
        country: "Pakistan"
    }
};

console.log("Student Object:", student);
console.log("Student ka naam:", student.name);
console.log("Student ki age:", student["age"]); // Bracket notation bhi use kar sakte hain

// =====================================================
// TOPIC 2: PROPERTIES ACCESS AUR MODIFY KARNA
// =====================================================
console.log("\n--- TOPIC 2: PROPERTIES ACCESS AUR MODIFY KARNA ---");

// Property add karna
student.email = "ali@example.com";
console.log("Email add karne ke baad:", student);

// Property modify karna
student.age = 21;
console.log("Age update karne ke baad:", student.age);

// Property delete karna
delete student.isActive;
console.log("isActive delete karne ke baad:", student);

// =====================================================
// TOPIC 3: OBJECT METHODS (FUNCTIONS INSIDE OBJECT)
// =====================================================
console.log("\n--- TOPIC 3: OBJECT METHODS ---");

let person = {
    firstName: "Ahmed",
    lastName: "Khan",
    
    // Method: Object ke andar function
    getFullName: function() {
        return this.firstName + " " + this.lastName;
    },
    
    greet: function() {
        return "Hello, main " + this.getFullName() + " hoon!";
    }
};

console.log("Full Name:", person.getFullName());
console.log("Greeting:", person.greet());

// =====================================================
// TOPIC 4: 'THIS' KEYWORD
// =====================================================
console.log("\n--- TOPIC 4: 'THIS' KEYWORD ---");

// 'this' current object ko refer karta hai
let car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2020,
    
    getDetails: function() {
        return this.brand + " " + this.model + " (" + this.year + ")";
    },
    
    updateYear: function(newYear) {
        this.year = newYear;
        return "Year updated to: " + this.year;
    }
};

console.log("Car Details:", car.getDetails());
console.log(car.updateYear(2021));

// =====================================================
// TOPIC 5: OBJECT ITERATION (LOOPING)
// =====================================================
console.log("\n--- TOPIC 5: OBJECT ITERATION ---");

let product = {
    id: 1,
    name: "Laptop",
    price: 50000,
    category: "Electronics",
    inStock: true
};

// Object.keys() - Saare keys nikalna
console.log("Keys:", Object.keys(product));

// Object.values() - Saare values nikalna
console.log("Values:", Object.values(product));

// Object.entries() - Key-value pairs nikalna
console.log("Entries:", Object.entries(product));

// for...in loop se iterate karna
console.log("\nProduct Details:");
for (let key in product) {
    console.log(key + ": " + product[key]);
}

// =====================================================
// TOPIC 6: SPREAD OPERATOR AUR OBJECT COPYING
// =====================================================
console.log("\n--- TOPIC 6: SPREAD OPERATOR AUR OBJECT COPYING ---");

let originalObj = {
    name: "Original",
    value: 100
};

// Spread operator se copy karna (Shallow Copy)
let copiedObj = { ...originalObj };
copiedObj.name = "Modified";

console.log("Original:", originalObj.name);
console.log("Copied:", copiedObj.name);

// Object.assign() se copy karna
let assignedObj = Object.assign({}, originalObj, { value: 200 });
console.log("Assigned:", assignedObj);

// =====================================================
// TOPIC 7: OBJECT DESTRUCTURING
// =====================================================
console.log("\n--- TOPIC 7: OBJECT DESTRUCTURING ---");

let book = {
    title: "JavaScript Mastery",
    author: "John Doe",
    year: 2024,
    publisher: "Tech Books"
};

// Destructuring se values extract karna
let { title, author, year } = book;
console.log("Title:", title);
console.log("Author:", author);
console.log("Year:", year);

// Alias ke saath destructuring
let { title: bookTitle, author: bookAuthor } = book;
console.log("Book Title:", bookTitle);

// Default values ke saath
let { rating = 5 } = book; // rating exist nahi karta, default 5 use hoga
console.log("Rating:", rating);

// =====================================================
// TOPIC 8: CONSTRUCTOR FUNCTIONS
// =====================================================
console.log("\n--- TOPIC 8: CONSTRUCTOR FUNCTIONS ---");

// Constructor function se multiple objects banana
function Person(name, age, city) {
    this.name = name;
    this.age = age;
    this.city = city;
    
    this.introduce = function() {
        return "Hi, main " + this.name + " hoon, " + this.age + " saal ka, " + this.city + " se.";
    };
}

let person1 = new Person("Sara", 25, "Lahore");
let person2 = new Person("Hassan", 30, "Islamabad");

console.log(person1.introduce());
console.log(person2.introduce());

// =====================================================
// TOPIC 9: ES6 CLASSES
// =====================================================
console.log("\n--- TOPIC 9: ES6 CLASSES ---");

class Animal {
    constructor(name, type) {
        this.name = name;
        this.type = type;
    }
    
    speak() {
        return this.name + " awaaz nikalta hai.";
    }
    
    // Static method (instance ke bina call hota hai)
    static info() {
        return "Yeh Animal class hai.";
    }
}

class Dog extends Animal {
    constructor(name, breed) {
        super(name, "Dog"); // Parent class constructor call
        this.breed = breed;
    }
    
    // Method override
    speak() {
        return this.name + " bhonkta hai: Woof Woof!";
    }
    
    fetch() {
        return this.name + " ball fetch kar raha hai.";
    }
}

let myDog = new Dog("Buddy", "Golden Retriever");
console.log(myDog.speak());
console.log(myDog.fetch());
console.log(Animal.info());

// =====================================================
// TOPIC 10: NESTED OBJECTS
// =====================================================
console.log("\n--- TOPIC 10: NESTED OBJECTS ---");

let company = {
    name: "TechCorp",
    founded: 2010,
    departments: {
        IT: {
            head: "Ali",
            employees: 50,
            projects: ["Web Dev", "Mobile App", "AI"]
        },
        HR: {
            head: "Sara",
            employees: 10,
            projects: ["Recruitment", "Training"]
        }
    },
    ceo: {
        name: "Mr. Khan",
        experience: 20
    }
};

console.log("IT Department Head:", company.departments.IT.head);
console.log("IT Projects:", company.departments.IT.projects);
console.log("CEO Name:", company.ceo.name);

// Nested object modify karna
company.departments.IT.employees = 60;
console.log("Updated IT Employees:", company.departments.IT.employees);

// =====================================================
// TOPIC 11: OPTIONAL CHAINING (?.)
// =====================================================
console.log("\n--- TOPIC 11: OPTIONAL CHAINING ---");

// Optional chaining se undefined errors se bachav
let user = {
    profile: {
        name: "Ahmed",
        contact: {
            email: "ahmed@example.com"
        }
    }
};

// Safe access with optional chaining
console.log("Email:", user.profile?.contact?.email);
console.log("Phone:", user.profile?.contact?.phone); // undefined hoga, error nahi aayega
console.log("Address:", user.address?.city); // undefined hoga

// =====================================================
// TOPIC 12: OBJECT FREEZE AUR SEAL
// =====================================================
console.log("\n--- TOPIC 12: OBJECT FREEZE AUR SEAL ---");

let frozenObj = {
    name: "Fixed",
    value: 100
};

Object.freeze(frozenObj); // Poori tarah immutable
frozenObj.name = "Changed"; // Yeh change nahi hoga
frozenObj.newProp = "test"; // Yeh add nahi hoga

console.log("Frozen Object:", frozenObj);

let sealedObj = {
    name: "Sealed",
    value: 200
};

Object.seal(sealedObj); // Sirf existing properties modify kar sakte hain
sealedObj.name = "Modified"; // Yeh change hoga
sealedObj.newProp = "test"; // Yeh add nahi hoga

console.log("Sealed Object:", sealedObj);

console.log("\n=== MODULE 5 COMPLETE ===");
console.log("Ab exercises/objects-exercises.js file mein exercises solve karein!");
