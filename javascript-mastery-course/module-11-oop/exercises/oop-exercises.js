// ============================================
// Module 11: OOP Exercises
// Roman Urdu Practice Problems
// ============================================

console.log("=== Module 11: OOP Exercises ===\n");

// ============================================
// Exercise 1: Basic Person Class
// ============================================
console.log("Exercise 1: Basic Person Class");

class Person {
    constructor(name, age, city) {
        this.name = name;
        this.age = age;
        this.city = city;
    }

    introduce() {
        return `Hi, main ${this.name} hoon. Main ${this.age} saal ka hoon aur ${this.city} mein rehta hoon.`;
    }

    celebrateBirthday() {
        this.age++;
        return `🎉 ${this.name} ki birthday ho gayi! Ab woh ${this.age} saal ke hain.`;
    }
}

const person1 = new Person("Ahmed", 25, "Karachi");
console.log(person1.introduce());
console.log(person1.celebrateBirthday());
console.log("");

// ============================================
// Exercise 2: BankAccount with Encapsulation
// ============================================
console.log("Exercise 2: BankAccount with Encapsulation");

class BankAccount {
    #balance;
    #owner;

    constructor(owner, initialBalance = 0) {
        this.#owner = owner;
        this.#balance = initialBalance;
    }

    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
            return `✅ Deposit successful! Naya balance: ${this.#balance}`;
        }
        return "❌ Invalid amount!";
    }

    withdraw(amount) {
        if (amount > 0 && amount <= this.#balance) {
            this.#balance -= amount;
            return `✅ Withdrawal successful! Baqi balance: ${this.#balance}`;
        }
        return "❌ Insufficient funds!";
    }

    getBalance() {
        return `${this.#owner} ka current balance: ${this.#balance} rupay`;
    }

    transfer(targetAccount, amount) {
        if (amount > 0 && amount <= this.#balance) {
            this.#balance -= amount;
            targetAccount.#balance += amount;
            return `✅ ${amount} rupay transfer ho gaye!`;
        }
        return "❌ Transfer failed!";
    }
}

const account1 = new BankAccount("Ali", 5000);
const account2 = new BankAccount("Sara", 3000);

console.log(account1.getBalance());
console.log(account2.getBalance());
console.log(account1.transfer(account2, 1000));
console.log(account1.getBalance());
console.log(account2.getBalance());
console.log("");

// ============================================
// Exercise 3: Inheritance - Student Class
// ============================================
console.log("Exercise 3: Inheritance - Student Class");

class Student extends Person {
    constructor(name, age, city, studentId, grade) {
        super(name, age, city);
        this.studentId = studentId;
        this.grade = grade;
        this.courses = [];
    }

    enrollCourse(courseName) {
        this.courses.push(courseName);
        return `${this.name} ne "${courseName}" course join kar liya.`;
    }

    getGradeInfo() {
        return `${this.name} (${this.studentId}) - Grade: ${this.grade}`;
    }

    // Override parent method
    introduce() {
        return `${super.introduce()} Main ek student hoon aur mera ID ${this.studentId} hai.`;
    }
}

const student1 = new Student("Hassan", 20, "Lahore", "S123", "A");
console.log(student1.introduce());
console.log(student1.enrollCourse("JavaScript"));
console.log(student1.enrollCourse("React"));
console.log(student1.getGradeInfo());
console.log("");

// ============================================
// Exercise 4: Polymorphism - Animal Sounds
// ============================================
console.log("Exercise 4: Polymorphism - Animal Sounds");

class Animal {
    constructor(name) {
        this.name = name;
    }

    speak() {
        return `${this.name} awaaz kar raha hai.`;
    }
}

class Dog extends Animal {
    speak() {
        return `${this.name} bhonk raha hai: Bhow Bhow!`;
    }

    fetch() {
        return `${this.name} ball fetch kar raha hai.`;
    }
}

class Cat extends Animal {
    speak() {
        return `${this.name} meow kar raha hai: Meow Meow!`;
    }

    scratch() {
        return `${this.name} scratch kar raha hai.`;
    }
}

class Bird extends Animal {
    speak() {
        return `${this.name} gaana gaa raha hai: Chirp Chirp!`;
    }

    fly() {
        return `${this.name} udd raha hai.`;
    }
}

const animals = [
    new Dog("Tommy"),
    new Cat("Mini"),
    new Bird("Polly")
];

animals.forEach(animal => {
    console.log(animal.speak());
});
console.log("");

// ============================================
// Exercise 5: Static Methods - Calculator
// ============================================
console.log("Exercise 5: Static Methods - Calculator");

class Calculator {
    static add(a, b) {
        return a + b;
    }

    static subtract(a, b) {
        return a - b;
    }

    static multiply(a, b) {
        return a * b;
    }

    static divide(a, b) {
        if (b === 0) {
            return "❌ Zero se divide nahi kar sakte!";
        }
        return a / b;
    }

    static power(base, exponent) {
        return Math.pow(base, exponent);
    }

    static squareRoot(num) {
        if (num < 0) {
            return "❌ Negative number ka square root nahi hota!";
        }
        return Math.sqrt(num);
    }
}

console.log(`Addition: ${Calculator.add(10, 5)}`);
console.log(`Subtraction: ${Calculator.subtract(10, 5)}`);
console.log(`Multiplication: ${Calculator.multiply(10, 5)}`);
console.log(`Division: ${Calculator.divide(10, 5)}`);
console.log(`Power: ${Calculator.power(2, 3)}`);
console.log(`Square Root: ${Calculator.squareRoot(16)}`);
console.log("");

// ============================================
// Exercise 6: Getters/Setters - Product Class
// ============================================
console.log("Exercise 6: Getters/Setters - Product Class");

class Product {
    constructor(name, price, stock) {
        this.name = name;
        this._price = price;
        this._stock = stock;
    }

    get price() {
        return this._price;
    }

    set price(newPrice) {
        if (newPrice < 0) {
            console.log("❌ Price negative nahi ho sakta!");
            return;
        }
        this._price = newPrice;
        console.log(`✅ Price update ho gaya: ${newPrice}`);
    }

    get stock() {
        return this._stock;
    }

    set stock(newStock) {
        if (newStock < 0) {
            console.log("❌ Stock negative nahi ho sakta!");
            return;
        }
        this._stock = newStock;
        console.log(`✅ Stock update ho gaya: ${newStock}`);
    }

    get totalPrice() {
        return this._price * this._stock;
    }

    addStock(quantity) {
        if (quantity > 0) {
            this._stock += quantity;
            return `✅ ${quantity} items add ho gaye. Total stock: ${this._stock}`;
        }
        return "❌ Invalid quantity!";
    }

    removeStock(quantity) {
        if (quantity > 0 && quantity <= this._stock) {
            this._stock -= quantity;
            return `✅ ${quantity} items remove ho gaye. Baqi stock: ${this._stock}`;
        }
        return "❌ Stock kaafi nahi hai!";
    }
}

const product = new Product("Mobile Phone", 25000, 10);
console.log(`Product: ${product.name}`);
console.log(`Price: ${product.price}`);
console.log(`Stock: ${product.stock}`);
console.log(`Total Value: ${product.totalPrice}`);
console.log(product.addStock(5));
console.log(product.removeStock(3));
product.price = 23000;
console.log(`New Total Value: ${product.totalPrice}`);
console.log("");

// ============================================
// Exercise 7: Composition - Computer System
// ============================================
console.log("Exercise 7: Composition - Computer System");

class CPU {
    constructor(brand, speed) {
        this.brand = brand;
        this.speed = speed;
    }

    process() {
        return `${this.brand} CPU ${this.speed}GHz par process kar raha hai.`;
    }
}

class RAM {
    constructor(size, type) {
        this.size = size;
        this.type = type;
    }

    load() {
        return `${this.size}GB ${this.type} RAM load ho rahi hai.`;
    }
}

class Storage {
    constructor(type, capacity) {
        this.type = type;
        this.capacity = capacity;
    }

    read() {
        return `${this.capacity}GB ${this.type} se data parh rahe hain.`;
    }
}

class Computer {
    constructor(brand, cpuSpecs, ramSpecs, storageSpecs) {
        this.brand = brand;
        this.cpu = new CPU(cpuSpecs.brand, cpuSpecs.speed);
        this.ram = new RAM(ramSpecs.size, ramSpecs.type);
        this.storage = new Storage(storageSpecs.type, storageSpecs.capacity);
    }

    start() {
        return `${this.brand} computer start ho raha hai...\n` +
               `${this.cpu.process()}\n` +
               `${this.ram.load()}\n` +
               `${this.storage.read()}`;
    }
}

const myComputer = new Computer(
    "Dell",
    { brand: "Intel", speed: 3.5 },
    { size: 16, type: "DDR4" },
    { type: "SSD", capacity: 512 }
);

console.log(myComputer.start());
console.log("");

// ============================================
// Exercise 8: Prototype Chain Practice
// ============================================
console.log("Exercise 8: Prototype Chain Practice");

function Employee(name, salary) {
    this.name = name;
    this.salary = salary;
}

Employee.prototype.getSalary = function() {
    return `${this.name} ki salary: ${this.salary} rupay`;
};

Employee.prototype.giveRaise = function(percent) {
    const raise = this.salary * (percent / 100);
    this.salary += raise;
    return `${this.name} ko ${percent}% raise mila! Nayi salary: ${this.salary}`;
};

const emp1 = new Employee("Bilal", 50000);
console.log(emp1.getSalary());
console.log(emp1.giveRaise(10));
console.log(emp1.getSalary());
console.log("");

// ============================================
// Exercise 9: Abstract Shape System
// ============================================
console.log("Exercise 9: Abstract Shape System");

class ShapeAbstract {
    constructor(name) {
        if (this.constructor === ShapeAbstract) {
            throw new Error("Abstract class direct use nahi ho sakti!");
        }
        this.name = name;
    }

    area() {
        throw new Error("area() implement karo!");
    }

    display() {
        return `${this.name} - Area: ${this.area().toFixed(2)}`;
    }
}

class Triangle extends ShapeAbstract {
    constructor(base, height) {
        super("Triangle");
        this.base = base;
        this.height = height;
    }

    area() {
        return 0.5 * this.base * this.height;
    }
}

class Square extends ShapeAbstract {
    constructor(side) {
        super("Square");
        this.side = side;
    }

    area() {
        return this.side * this.side;
    }
}

const triangle = new Triangle(10, 5);
const square = new Square(6);

console.log(triangle.display());
console.log(square.display());
console.log("");

// ============================================
// Exercise 10: Library Management System
// ============================================
console.log("Exercise 10: Library Management System");

class BookItem {
    constructor(title, author, isbn) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.available = true;
    }

    borrow() {
        if (this.available) {
            this.available = false;
            return `✅ "${this.title}" issue ho gaya.`;
        }
        return `❌ "${this.title}" pehle se issue hai.`;
    }

    returnBook() {
        this.available = true;
        return `✅ "${this.title}" wapas aa gaya.`;
    }
}

class LibraryMember {
    constructor(name, memberId) {
        this.name = name;
        this.memberId = memberId;
        this.borrowedBooks = [];
    }

    borrowBook(book) {
        if (this.borrowedBooks.length >= 5) {
            return `❌ ${this.name} sirf 5 books le sakta hai.`;
        }
        
        const result = book.borrow();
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

    showBorrowedBooks() {
        if (this.borrowedBooks.length === 0) {
            return `${this.name} ke paas koi book nahi hai.`;
        }
        return `${this.name} ki borrowed books:\n` + 
               this.borrowedBooks.map(b => `  - ${b.title} by ${b.author}`).join("\n");
    }
}

// Demo
const library = {
    books: [],
    members: []
};

const book1 = new BookItem("JS Mastery", "John", "ISBN001");
const book2 = new BookItem("Python Guide", "Jane", "ISBN002");
const member1 = new LibraryMember("Ali", "M001");

library.books.push(book1, book2);
library.members.push(member1);

console.log(member1.borrowBook(book1));
console.log(member1.borrowBook(book2));
console.log(member1.showBorrowedBooks());
console.log(member1.returnBook(book1));
console.log(member1.showBorrowedBooks());
console.log("");

console.log("=== Module 11 Exercises Complete ===");
