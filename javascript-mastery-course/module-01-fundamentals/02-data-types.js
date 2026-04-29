// ============================================
// MODULE 1: JAVASCRIPT FUNDAMENTALS
// Lesson 2: Data Types
// Roman Urdu Explanation
// ============================================

/*
DATA TYPES KYA HAIN?
JavaScript mein mukhtalif qisam ke data ko store karne ke liye different types hote hain.

PRIMITIVE DATA TYPES (7 types):
1. String: Text ke liye ("Hello", 'World')
2. Number: Numbers ke liye (10, 3.14, -5)
3. Boolean: True/False values
4. Undefined: Variable declare hai par value nahi di gayi
5. Null: Jaan bojh kar khali value dena
6. Symbol: Unique identifier (advanced)
7. BigInt: Bahot bade numbers ke liye

REFERENCE DATA TYPES:
- Object: Complex data structures
- Array: List of items
- Function: Reusable code blocks
*/

// --- EXAMPLES ---

// 1. STRING (Text)
let naam = "Ali";
let shehar = 'Lahore';
let jumla = `Mera naam ${naam} hai aur main ${shehar} se hoon`; // Template Literal

console.log("=== STRING ===");
console.log("Naam:", naam);
console.log("Shehar:", shehar);
console.log("Jumla:", jumla);

// 2. NUMBER (Numbers)
let umar = 25;
let price = 99.99;
let negative = -10;
let infinityValue = Infinity;
let notANumber = NaN; // Not a Number (error result)

console.log("\n=== NUMBER ===");
console.log("Umar:", umar, "- Type:", typeof umar);
console.log("Price:", price);
console.log("Negative:", negative);
console.log("Infinity:", infinityValue);
console.log("NaN:", notANumber);

// 3. BOOLEAN (True/False)
let isActive = true;
let isLoggedOut = false;

console.log("\n=== BOOLEAN ===");
console.log("Active hai?", isActive);
console.log("Logged out hai?", isLoggedOut);

// Comparison se boolean banta hai
console.log("Kya 10 > 5?", 10 > 5); // true
console.log("Kya 5 == 10?", 5 == 10); // false

// 4. UNDEFINED (Value assign nahi ki gayi)
let kuchNahi;
console.log("\n=== UNDEFINED ===");
console.log("Value:", kuchNahi); // undefined

// 5. NULL (Jaane bojh kar khali)
let jaanBojhKarKhali = null;
console.log("\n=== NULL ===");
console.log("Null value:", jaanBojhKarKhali);

// 6. SYMBOL (Unique values)
let uniqueId = Symbol("id1");
let uniqueId2 = Symbol("id1");
console.log("\n=== SYMBOL ===");
console.log("Kya dono equal hain?", uniqueId === uniqueId2); // false (hamesha unique)

// 7. BIGINT (Bahot bade numbers)
let badaNumber = 9007199254740991n;
console.log("\n=== BIGINT ===");
console.log("Bada number:", badaNumber);

// TYPE CHECKING (typeof operator)
console.log("\n=== TYPE CHECKING ===");
console.log("typeof 'Hello':", typeof "Hello");
console.log("typeof 42:", typeof 42);
console.log("typeof true:", typeof true);
console.log("typeof undefined:", typeof undefined);
console.log("typeof null:", typeof null); // Special case: object (historical bug)
console.log("typeof Symbol():", typeof Symbol());
console.log("typeof 123n:", typeof 123n);

// REFERENCE TYPES (Baad mein tafseel se padhenge)
let person = { naam: "Sara", umar: 30 }; // Object
let numbers = [1, 2, 3, 4, 5]; // Array
let greet = function() { return "Hello"; }; // Function

console.log("\n=== REFERENCE TYPES ===");
console.log("Object:", person);
console.log("Array:", numbers);
console.log("Function:", greet);
