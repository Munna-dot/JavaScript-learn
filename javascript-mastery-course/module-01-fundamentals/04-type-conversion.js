// ============================================
// MODULE 1: JAVASCRIPT FUNDAMENTALS
// Lesson 4: Type Conversion & Coercion
// Roman Urdu Explanation
// ============================================

/*
TYPE CONVERSION & COERCION KYA HAI?

TYPE CONVERSION (Explicit):
Jab hum jaan bojh kar ek type se doosre type mein convert karte hain.

TYPE COERCION (Implicit):
Jab JavaScript automatically type convert kar deta hai operations ke dauran.

COMMON CONVERSIONS:
1. String to Number
2. Number to String
3. Any type to Boolean
4. Number to BigInt, etc.
*/

// --- EXAMPLES ---

console.log("=== 1. STRING TO NUMBER ===");

let stringNum = "42";
let convertedNum = Number(stringNum);

console.log("Original:", stringNum, "- Type:", typeof stringNum);
console.log("Converted:", convertedNum, "- Type:", typeof convertedNum);

// parseFloat aur parseInt
let decimalString = "3.14159";
let floatNum = parseFloat(decimalString);
console.log("parseFloat('3.14159'):", floatNum);

let intString = "42 years";
let parsedInt = parseInt(intString); // Sirf number part lega
console.log("parseInt('42 years'):", parsedInt);

// Invalid conversion
let invalidString = "Hello";
let invalidNum = Number(invalidString);
console.log("Number('Hello'):", invalidNum); // NaN (Not a Number)

// Unary + operator (short tareeqa)
let str = "100";
let num = +str;
console.log("+'100':", num);

console.log("\n=== 2. NUMBER TO STRING ===");

let numberValue = 42;
let stringValue = String(numberValue);

console.log("Original:", numberValue, "- Type:", typeof numberValue);
console.log("Converted:", stringValue, "- Type:", typeof stringValue);

// toString() method
let anotherNum = 123;
let strFromNum = anotherNum.toString();
console.log("123.toString():", strFromNum);

// Template literals (automatic conversion)
let temp = `Number is: ${numberValue}`;
console.log("Template literal:", temp);

console.log("\n=== 3. ANY TYPE TO BOOLEAN ===");

// Truthy values (jo true ban jate hain)
console.log("Boolean(1):", Boolean(1)); // true
console.log("Boolean('Hello'):", Boolean("Hello")); // true
console.log("Boolean({}):", Boolean({})); // true (empty object)
console.log("Boolean([]):", Boolean([])); // true (empty array)

// Falsy values (jo false ban jate hain)
// Sirf 6 falsy values hain:
console.log("\nFalsy Values:");
console.log("Boolean(0):", Boolean(0)); // false
console.log("Boolean(''):", Boolean("")); // false (empty string)
console.log("Boolean(null):", Boolean(null)); // false
console.log("Boolean(undefined):", Boolean(undefined)); // false
console.log("Boolean(NaN):", Boolean(NaN)); // false
console.log("Boolean(false):", Boolean(false)); // false

console.log("\n=== 4. IMPLICIT COERCION (Automatic) ===");

// JavaScript khud ba khud type convert kar deta hai

// String + Number = String
console.log("'5' + 3 =", "5" + 3); // "53" (concatenation)
console.log("3 + '5' =", 3 + "5"); // "35"

// String - Number = Number
console.log("'10' - 5 =", "10" - 5); // 5 (subtraction forces number)
console.log("'20' * 2 =", "20" * 2); // 40 (multiplication forces number)
console.log("'100' / 4 =", "100" / 4); // 25 (division forces number)

// Comparison mein coercion
console.log("\nComparison with coercion:");
console.log("5 == '5':", 5 == "5"); // true (loose equality, converts types)
console.log("5 === '5':", 5 === "5"); // false (strict equality, no conversion)

// Boolean coercion in conditions
console.log("\nBoolean coercion in conditions:");
if ("Hello") {
    console.log("'Hello' is truthy");
}

if (0) {
    console.log("Yeh print nahi hoga");
} else {
    console.log("0 is falsy");
}

console.log("\n=== 5. SPECIAL CASES ===");

// null aur undefined
console.log("null == undefined:", null == undefined); // true (special case)
console.log("null === undefined:", null === undefined); // false (different types)

// Object to primitive conversion
let obj = { value: 42 };
console.log("Object + Number:", obj + 10); // "[object Object]10" (string concatenation)

// Array special behavior
let arr = [1, 2, 3];
console.log("Array + Number:", arr + 10); // "1,2,310" (array becomes string)

let singleArr = [5];
console.log("Single element array + Number:", singleArr + 10); // "510"

// Best Practices:
// 1. Hamesha === aur !== use karein (strict equality)
// 2. Explicit conversion prefer karein (Number(), String())
// 3. Implicit coercion se bachein (confusing ho sakta hai)
