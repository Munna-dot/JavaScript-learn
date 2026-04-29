// ============================================
// Module 11: Object-Oriented Programming (OOP) in Depth
// Roman Urdu Tutorial
// ============================================

console.log("=== Module 11: OOP in Depth ===\n");

// ============================================
// 1. Classes aur Objects
// ============================================
console.log("1. Classes aur Objects");

// Class definition (Blue-print)
class Person {
    // Constructor - jab bhi naya object banega yeh call hoga
    constructor(name, age) {
        this.name = name;   // Public property
        this.age = age;     // Public property
    }

    // Method - class ka function
    greet() {
        return `Hello, mera naam ${this.name} hai aur main ${this.age} saal ka hoon.`;
    }
}

// Object creation (Instance)
const person1 = new Person("Ali", 25);
const person2 = new Person("Sara", 30);

console.log(person1.greet());
console.log(person2.greet());
console.log("");

// ============================================
// 2. Encapsulation (Data Chupana)
// ============================================
console.log("2. Encapsulation - Private Fields");

class BankAccount {
    #balance;  // Private field (# se private banta hai)
    #owner;    // Private field

    constructor(owner, initialBalance = 0) {
        this.#owner = owner;
        this.#balance = initialBalance;
    }

    // Public method to deposit
    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
            return `✅ ${amount} rupay deposit ho gaye. Naya balance: ${this.#balance}`;
        }
        return "❌ Galat amount!";
    }

    // Public method to withdraw
    withdraw(amount) {
        if (amount > 0 && amount <= this.#balance) {
            this.#balance -= amount;
            return `✅ ${amount} rupay nikal liye gaye. Baqi balance: ${this.#balance}`;
        }
        return "❌ Paise kaafi nahi hain ya galat amount!";
    }

    // Getter - balance dekhne ke liye
    getBalance() {
        return `${this.#owner} ka balance: ${this.#balance} rupay`;
    }

    // Private method
    #calculateInterest() {
        return this.#balance * 0.05; // 5% interest
    }

    getInterest() {
        const interest = this.#calculateInterest();
        return `Aapka interest: ${interest.toFixed(2)} rupay`;
    }
}

const account = new BankAccount("Ahmed", 1000);
console.log(account.deposit(500));
console.log(account.withdraw(200));
console.log(account.getBalance());
console.log(account.getInterest());
// console.log(account.#balance); // ❌ Error: Private field
console.log("");

// ============================================
// 3. Inheritance (Virasat)
// ============================================
console.log("3. Inheritance - Parent se Child");

// Parent Class
class Animal {
    constructor(name) {
        this.name = name;
    }

    speak() {
        return `${this.name} awaaz kar raha hai.`;
    }

    eat() {
        return `${this.name} kha raha hai.`;
    }
}

// Child Class - Animal se inherit kar raha hai
class Dog extends Animal {
    constructor(name, breed) {
        super(name);  // Parent ka constructor call karna zaroori hai
        this.breed = breed;
    }

    // Parent method ko override karna (Polymorphism)
    speak() {
        return `${this.name} (${this.breed}) bhonk raha hai: Bhow Bhow!`;
    }

    // Naya method
    fetch() {
        return `${this.name} ball le ja raha hai.`;
    }
}

// Another Child Class
class Cat extends Animal {
    speak() {
        return `${this.name} meow kar raha hai: Meow Meow!`;
    }

    climb() {
        return `${this.name} ped par charh gaya.`;
    }
}

const dog = new Dog("Tommy", "German Shepherd");
const cat = new Cat("Mini");

console.log(dog.speak());
console.log(dog.fetch());
console.log(dog.eat());  // Parent method
console.log(cat.speak());
console.log(cat.climb());
console.log(cat.eat());  // Parent method
console.log("");

// ============================================
// 4. Static Methods aur Properties
// ============================================
console.log("4. Static Methods aur Properties");

class MathUtils {
    static PI = 3.14159;  // Static property

    static add(a, b) {
        return a + b;
    }

    static multiply(a, b) {
        return a * b;
    }

    static circleArea(radius) {
        return this.PI * radius * radius;
    }

    // Instance method (static nahi hai)
    getInstanceInfo() {
        return "Yeh instance method hai.";
    }
}

console.log(`PI Value: ${MathUtils.PI}`);
console.log(`Addition: ${MathUtils.add(5, 3)}`);
console.log(`Multiplication: ${MathUtils.multiply(4, 6)}`);
console.log(`Circle Area: ${MathUtils.circleArea(5).toFixed(2)}`);

// const math = new MathUtils();
// console.log(math.getInstanceInfo());
// console.log(MathUtils.add(2, 3)); // ✅ Static method directly class se call
console.log("");

// ============================================
// 5. Getters aur Setters
// ============================================
console.log("5. Getters aur Setters");

class Product {
    constructor(name, price) {
        this.name = name;
        this._price = price;  // Protected (convention)
    }

    // Getter - price access karne ke liye
    get price() {
        return this._price;
    }

    // Setter - price set karne ke liye validation ke sath
    set price(newPrice) {
        if (newPrice < 0) {
            console.log("❌ Price negative nahi ho sakta!");
            return;
        }
        this._price = newPrice;
        console.log(`✅ Price update ho gaya: ${newPrice}`);
    }

    get discountedPrice() {
        return this._price * 0.9; // 10% discount
    }
}

const product = new Product("Laptop", 50000);
console.log(`Original Price: ${product.price}`);
product.price = 45000;  // Setter call hoga
console.log(`New Price: ${product.price}`);
product.price = -1000;  // Invalid
console.log(`Discounted Price: ${product.discountedPrice.toFixed(2)}`);
console.log("");

// ============================================
// 6. Composition (Inheritance ka alternative)
// ============================================
console.log("6. Composition - Objects ko combine karna");

class Engine {
    constructor(horsepower) {
        this.horsepower = horsepower;
    }

    start() {
        return `Engine start ho gaya with ${this.horsepower} HP!`;
    }
}

class Wheel {
    constructor(size) {
        this.size = size;
    }

    rotate() {
        return `${this.size} inch wheel ghoom raha hai.`;
    }
}

class Car {
    constructor(brand, engineHP, wheelSize) {
        this.brand = brand;
        this.engine = new Engine(engineHP);  // Composition
        this.wheels = [
            new Wheel(wheelSize),
            new Wheel(wheelSize),
            new Wheel(wheelSize),
            new Wheel(wheelSize)
        ];
    }

    drive() {
        return `${this.brand} car chal rahi hai. ${this.engine.start()}`;
    }

    rotateWheels() {
        return this.wheels.map(wheel => wheel.rotate()).join(" ");
    }
}

const myCar = new Car("Toyota", 150, 17);
console.log(myCar.drive());
console.log(myCar.rotateWheels());
console.log("");

// ============================================
// 7. Prototype Chain (Advanced)
// ============================================
console.log("7. Prototype Chain");

function PersonOld(name, age) {
    this.name = name;
    this.age = age;
}

// Prototype mein method add karna
PersonOld.prototype.greet = function() {
    return `Hello from ${this.name}`;
};

PersonOld.prototype.walk = function() {
    return `${this.name} chal raha hai.`;
};

const oldPerson = new PersonOld("Bilal", 40);
console.log(oldPerson.greet());
console.log(oldPerson.walk());
console.log("");

// ============================================
// 8. Abstract Class Pattern
// ============================================
console.log("8. Abstract Class Pattern");

class Shape {
    constructor(name) {
        if (this.constructor === Shape) {
            throw new Error("Abstract class direct instantiate nahi ho sakti!");
        }
        this.name = name;
    }

    area() {
        throw new Error("area() method implement karna zaroori hai.");
    }

    perimeter() {
        throw new Error("perimeter() method implement karna zaroori hai.");
    }
}

class Circle extends Shape {
    constructor(radius) {
        super("Circle");
        this.radius = radius;
    }

    area() {
        return Math.PI * this.radius * this.radius;
    }

    perimeter() {
        return 2 * Math.PI * this.radius;
    }
}

class Rectangle extends Shape {
    constructor(width, height) {
        super("Rectangle");
        this.width = width;
        this.height = height;
    }

    area() {
        return this.width * this.height;
    }

    perimeter() {
        return 2 * (this.width + this.height);
    }
}

// const shape = new Shape(); // ❌ Error
const circle = new Circle(5);
const rectangle = new Rectangle(4, 6);

console.log(`${circle.name} Area: ${circle.area().toFixed(2)}`);
console.log(`${circle.name} Perimeter: ${circle.perimeter().toFixed(2)}`);
console.log(`${rectangle.name} Area: ${rectangle.area()}`);
console.log(`${rectangle.name} Perimeter: ${rectangle.perimeter()}`);
console.log("");

// ============================================
// 9. Real-World Example: Library System
// ============================================
console.log("9. Real-World: Library Management System");

class Book {
    constructor(title, author, isbn) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.isCheckedOut = false;
    }

    checkOut() {
        if (this.isCheckedOut) {
            return `❌ "${this.title}" pehle se issue hai.`;
        }
        this.isCheckedOut = true;
        return `✅ "${this.title}" issue ho gaya.`;
    }

    returnBook() {
        this.isCheckedOut = false;
        return `✅ "${this.title}" wapas aa gaya.`;
    }
}

class Member {
    constructor(name, memberId) {
        this.name = name;
        this.memberId = memberId;
        this.borrowedBooks = [];
    }

    borrowBook(book) {
        if (this.borrowedBooks.length >= 3) {
            return `❌ ${this.name} sirf 3 books hi le sakta hai.`;
        }
        const result = book.checkOut();
        if (result.startsWith("✅")) {
            this.borrowedBooks.push(book);
            return `✅ ${this.name} ne "${book.title}" issue karwai.`;
        }
        return result;
    }

    returnBook(book) {
        const index = this.borrowedBooks.findIndex(b => b.isbn === book.isbn);
        if (index !== -1) {
            this.borrowedBooks.splice(index, 1);
            return book.returnBook();
        }
        return `❌ Yeh book ${this.name} ke paas nahi hai.`;
    }

    getBorrowedBooks() {
        if (this.borrowedBooks.length === 0) {
            return `${this.name} ke paas koi book nahi hai.`;
        }
        return `${this.name} ki books: ${this.borrowedBooks.map(b => b.title).join(", ")}`;
    }
}

class Library {
    constructor(name) {
        this.name = name;
        this.books = [];
        this.members = [];
    }

    addBook(book) {
        this.books.push(book);
        return `"${book.title}" library mein add ho gaya.`;
    }

    registerMember(member) {
        this.members.push(member);
        return `${member.name} member ban gaya.`;
    }

    searchBook(title) {
        const found = this.books.filter(book => 
            book.title.toLowerCase().includes(title.toLowerCase())
        );
        
        if (found.length === 0) {
            return "Koi book nahi mili.";
        }
        
        return found.map(book => 
            `"${book.title}" by ${book.author} - ${book.isCheckedOut ? 'Issue' : 'Available'}`
        ).join("\n");
    }
}

// Library System Demo
const cityLibrary = new Library("City Public Library");

const book1 = new Book("JavaScript Mastery", "John Doe", "ISBN001");
const book2 = new Book("Python Basics", "Jane Smith", "ISBN002");
const book3 = new Book("Data Structures", "Mike Johnson", "ISBN003");

const member1 = new Member("Ali", "M001");
const member2 = new Member("Sara", "M002");

console.log(cityLibrary.addBook(book1));
console.log(cityLibrary.addBook(book2));
console.log(cityLibrary.addBook(book3));
console.log(cityLibrary.registerMember(member1));
console.log(cityLibrary.registerMember(member2));

console.log("\n" + member1.borrowBook(book1));
console.log(member1.borrowBook(book2));
console.log(member1.getBorrowedBooks());

console.log("\n" + member1.returnBook(book1));
console.log(member1.getBorrowedBooks());

console.log("\nSearch Result:");
console.log(cityLibrary.searchBook("JavaScript"));

console.log("\n=== Module 11 Complete ===");
