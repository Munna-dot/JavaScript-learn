// ============================================
// MODULE 1: JAVASCRIPT FUNDAMENTALS
// Lesson 3: Operators
// Roman Urdu Explanation
// ============================================

/*
OPERATORS KYA HAIN?
Operators wo symbols hain jo values par operations perform karte hain.

TYPES OF OPERATORS:
1. Arithmetic Operators: Hisaab kitab ke liye (+, -, *, /, etc.)
2. Assignment Operators: Values assign karne ke liye (=, +=, -=, etc.)
3. Comparison Operators: Tulna karne ke liye (==, ===, >, <, etc.)
4. Logical Operators: Conditions check karne ke liye (&&, ||, !)
5. Unary Operators: Single value par kaam karne wale (++，--, typeof, etc.)
6. Ternary Operator: Short if-else ke liye (? :)
*/

// --- EXAMPLES ---

console.log("=== 1. ARITHMETIC OPERATORS ===");

let a = 10;
let b = 3;

console.log("a =", a, ", b =", b);
console.log("Addition (+):", a + b);      // 13
console.log("Subtraction (-):", a - b);   // 7
console.log("Multiplication (*):", a * b); // 30
console.log("Division (/):", a / b);      // 3.333...
console.log("Modulus/Remainder (%):", a % b); // 1 (10 divide by 3 = 3 remainder 1)
console.log("Exponentiation (**):", a ** b); // 1000 (10^3)

// Increment aur Decrement
let count = 5;
count++; // count = count + 1 (Post-increment)
console.log("Post-increment (count++):", count); // 6

count--; // count = count - 1 (Post-decrement)
console.log("Post-decrement (count--):", count); // 5

console.log("\n=== 2. ASSIGNMENT OPERATORS ===");

let x = 10;
console.log("Initial x:", x);

x += 5; // x = x + 5
console.log("x += 5:", x); // 15

x -= 3; // x = x - 3
console.log("x -= 3:", x); // 12

x *= 2; // x = x * 2
console.log("x *= 2:", x); // 24

x /= 4; // x = x / 4
console.log("x /= 4:", x); // 6

x %= 4; // x = x % 4
console.log("x %= 4:", x); // 2

console.log("\n=== 3. COMPARISON OPERATORS ===");

let num1 = 5;
let num2 = "5";
let num3 = 10;

console.log("num1 =", num1, ", num2 =", num2, ", num3 =", num3);

// Equal to (value check, type ignore)
console.log("num1 == num2:", num1 == num2); // true (5 == "5" after type conversion)

// Strict Equal (value AND type check) - RECOMMENDED
console.log("num1 === num2:", num1 === num2); // false (number !== string)

// Not Equal
console.log("num1 != num2:", num1 != num2); // false

// Strict Not Equal
console.log("num1 !== num2:", num1 !== num2); // true

// Greater than / Less than
console.log("num1 > num3:", num1 > num3); // false
console.log("num1 < num3:", num1 < num3); // true
console.log("num1 >= 5:", num1 >= 5); // true
console.log("num1 <= 4:", num1 <= 4); // false

console.log("\n=== 4. LOGICAL OPERATORS ===");

let isAdult = true;
let hasLicense = false;
let hasTicket = true;

// AND (&&) - Dono true hona chahiye
console.log("AND Operator (&&):");
console.log("isAdult && hasLicense:", isAdult && hasLicense); // false
console.log("isAdult && hasTicket:", isAdult && hasTicket); // true

// OR (||) - Koi ek true ho
console.log("\nOR Operator (||):");
console.log("hasLicense || hasTicket:", hasLicense || hasTicket); // true
console.log("hasLicense || !isAdult:", hasLicense || !isAdult); // false

// NOT (!) - Ulta kar deta hai
console.log("\nNOT Operator (!):");
console.log("!isAdult:", !isAdult); // false
console.log("!hasLicense:", !hasLicense); // true

// Practical example
let canDrive = isAdult && hasLicense;
console.log("\nCan drive?", canDrive);

let canEnter = hasTicket || isAdult;
console.log("Can enter?", canEnter);

console.log("\n=== 5. UNARY OPERATORS ===");

let y = 42;

// typeof - Type batata hai
console.log("typeof y:", typeof y);

// Negation
console.log("-y:", -y);

// Boolean conversion
console.log("Boolean(''):", Boolean("")); // false (empty string)
console.log("Boolean('Hello'):", Boolean("Hello")); // true

console.log("\n=== 6. TERNARY OPERATOR (? :) ===");

// Syntax: condition ? true_value : false_value

let age = 18;
let status = age >= 18 ? "Adult" : "Minor";
console.log("Age:", age, "- Status:", status);

age = 15;
status = age >= 18 ? "Adult" : "Minor";
console.log("Age:", age, "- Status:", status);

// Nested ternary (avoid if possible, hard to read)
let score = 85;
let grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : "F";
console.log("Score:", score, "- Grade:", grade);

// OPERATOR PRECEDENCE (Kaunsa pehle execute hoga?)
// 1. () Parentheses
// 2. ** Exponentiation
// 3. *, /, % Multiplication, Division, Modulus
// 4. +, - Addition, Subtraction
// 5. ==, ===, !=, !==, >, < Comparison
// 6. !, &&, || Logical

let result = 2 + 3 * 4; // 14 (pehle multiplication)
console.log("\n2 + 3 * 4 =", result);

let resultWithParentheses = (2 + 3) * 4; // 20 (pehle addition)
console.log("(2 + 3) * 4 =", resultWithParentheses);
