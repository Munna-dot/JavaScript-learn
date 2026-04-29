// ============================================
// MODULE 1: JAVASCRIPT FUNDAMENTALS
// Lesson 5: Exercises (Mashq)
// Roman Urdu Instructions
// ============================================

/*
EXERCISES - MODULE 1
Ab aapki baari hai! Neeche diye gaye exercises ko solve karein.
Har exercise ke neeche apna code likhein aur node se run karein.

Command: node 05-exercises.js
*/

console.log("=== MODULE 1 EXERCISES ===\n");

// ============================================
// EXERCISE 1: Variables Declaration
// ============================================
/*
TASK: 
1. Ek variable 'studentName' declare karein jo aapka naam store kare (const use karein)
2. Ek variable 'age' declare karein jo aapki umar store kare (let use karein)
3. Ek variable 'city' declare karein jo aapka shehar store kare (let use karein)
4. Teeno variables ko console mein print karein ek jumlay ki shakal mein
*/

console.log("--- Exercise 1: Variables ---");

// APNA CODE YAHAN LIKHEIN:
// const studentName = "Your Name";
// let age = 25;
// let city = "Karachi";
// console.log(`Mera naam ${studentName} hai, main ${age} saal ka hoon aur ${city} se hoon.`);

// Test karne ke liye neeche diya code uncomment karein:
const studentName = "Ahmed";
let age = 22;
let city = "Karachi";
console.log(`Mera naam ${studentName} hai, main ${age} saal ka hoon aur ${city} se hoon.`);


// ============================================
// EXERCISE 2: Data Types Practice
// ============================================
/*
TASK:
1. Ek string variable banayein jismein aapka favorite food ho
2. Ek number variable banayein jismein aapki favorite number ho
3. Ek boolean variable banayein jo check kare ke kya aap student hain (true/false)
4. Har variable ka type typeof operator se check karke print karein
*/

console.log("\n--- Exercise 2: Data Types ---");

// APNA CODE YAHAN LIKHEIN:
// let favoriteFood = "Biryani";
// let favoriteNumber = 7;
// let isStudent = true;
// console.log("Food Type:", typeof favoriteFood);
// console.log("Number Type:", typeof favoriteNumber);
// console.log("Student Type:", typeof isStudent);

// Test code:
let favoriteFood = "Biryani";
let favoriteNumber = 7;
let isStudent = true;
console.log("Favorite Food:", favoriteFood, "- Type:", typeof favoriteFood);
console.log("Favorite Number:", favoriteNumber, "- Type:", typeof favoriteNumber);
console.log("Is Student:", isStudent, "- Type:", typeof isStudent);


// ============================================
// EXERCISE 3: Arithmetic Operations
// ============================================
/*
TASK:
1. Do numbers lein: 25 aur 7
2. Unka addition, subtraction, multiplication, division aur modulus calculate karein
3. Har result ko ache format mein print karein
4. Exponentiation operator use karke 5^3 calculate karein
*/

console.log("\n--- Exercise 3: Arithmetic Operations ---");

// APNA CODE YAHAN LIKHEIN:
// let num1 = 25;
// let num2 = 7;
// console.log("Addition:", num1 + num2);
// ... baaki operations

// Test code:
let num1 = 25;
let num2 = 7;
console.log(`${num1} + ${num2} = ${num1 + num2}`);
console.log(`${num1} - ${num2} = ${num1 - num2}`);
console.log(`${num1} * ${num2} = ${num1 * num2}`);
console.log(`${num1} / ${num2} = ${(num1 / num2).toFixed(2)}`);
console.log(`${num1} % ${num2} = ${num1 % num2}`);
console.log(`5^3 = ${5 ** 3}`);


// ============================================
// EXERCISE 4: Comparison & Logical Operators
// ============================================
/*
TASK:
1. Teen variables banayein: marks1 = 85, marks2 = 90, passingMarks = 40
2. Check karein ke kya marks1 passing marks se zyada hain?
3. Check karein ke kya DONO marks passing hain? (&& operator)
4. Check karein ke kya marks1 ya marks2 mein se koi bhi 88 se barabar hai? (|| operator)
5. Ternary operator use karke grade assign karein:
   - Agar marks >= 90 to "A"
   - Agar marks >= 80 to "B"  
   - Warna "C"
*/

console.log("\n--- Exercise 4: Comparison & Logical Operators ---");

// APNA CODE YAHAN LIKHEIN:
// let marks1 = 85;
// let marks2 = 90;
// let passingMarks = 40;
// ... apna code

// Test code:
let marks1 = 85;
let marks2 = 90;
let passingMarks = 40;

console.log("Kya marks1 pass hain?", marks1 > passingMarks);
console.log("Kya DONO pass hain?", marks1 > passingMarks && marks2 > passingMarks);
console.log("Kya koi 88 hai?", marks1 === 88 || marks2 === 88);

let grade = marks1 >= 90 ? "A" : marks1 >= 80 ? "B" : "C";
console.log("Marks1 Grade:", grade);

grade = marks2 >= 90 ? "A" : marks2 >= 80 ? "B" : "C";
console.log("Marks2 Grade:", grade);


// ============================================
// EXERCISE 5: Type Conversion Challenge
// ============================================
/*
TASK:
1. Ek string "123" ko number mein convert karein
2. Ek number 456 ko string mein convert karein
3. String "0" ko boolean mein convert karein aur result dekhein
4. Empty string "" ko boolean mein convert karein
5. Implicit coercion demonstrate karein: "10" + 5 aur "10" - 5 ka farq samjhein
*/

console.log("\n--- Exercise 5: Type Conversion ---");

// APNA CODE YAHAN LIKHEIN:
// let strNum = "123";
// let converted = Number(strNum);
// ... baaki conversions

// Test code:
let strNum = "123";
let convertedToNum = Number(strNum);
console.log(`String "${strNum}" to Number:`, convertedToNum, "- Type:", typeof convertedToNum);

let numVal = 456;
let convertedToStr = String(numVal);
console.log(`Number ${numVal} to String:`, convertedToStr, "- Type:", typeof convertedToStr);

console.log('Boolean("0"):', Boolean("0")); // true (non-empty string)
console.log('Boolean(""):', Boolean(""));   // false (empty string)

console.log('\nImplicit Coercion:');
console.log('"10" + 5 =', "10" + 5); // "105" (string concatenation)
console.log('"10" - 5 =', "10" - 5); // 5 (numeric subtraction)


// ============================================
// EXERCISE 6: Real World Scenario (Bonus)
// ============================================
/*
TASK: Online Shopping Cart Calculator
1. Product price: 1500 (number)
2. Quantity: 3 (number)
3. Discount percentage: 10 (number)
4. Calculate total price before discount
5. Calculate discount amount
6. Calculate final price after discount
7. Check kya final price 4000 se zyada hai? (Free shipping eligibility)
8. Sab results ko ache format mein print karein
*/

console.log("\n--- Exercise 6: Shopping Cart Calculator (Bonus) ---");

// APNA CODE YAHAN LIKHEIN:
// let price = 1500;
// let quantity = 3;
// ... calculations

// Test code:
let price = 1500;
let quantity = 3;
let discountPercent = 10;

let totalPrice = price * quantity;
let discountAmount = (totalPrice * discountPercent) / 100;
let finalPrice = totalPrice - discountAmount;
let isFreeShipping = finalPrice > 4000;

console.log("=== Shopping Cart ===");
console.log(`Product Price: Rs. ${price}`);
console.log(`Quantity: ${quantity}`);
console.log(`Total Before Discount: Rs. ${totalPrice}`);
console.log(`Discount (${discountPercent}%): Rs. ${discountAmount}`);
console.log(`Final Price: Rs. ${finalPrice}`);
console.log(`Free Shipping Eligible: ${isFreeShipping ? "Yes" : "No"}`);


// ============================================
// EXERCISE COMPLETED!
// ============================================
console.log("\n=== Mubarak ho! Aapne Module 1 ke exercises complete kar liye! ===");
console.log("Agla step: Module 2 (Control Flow - If/Else, Switch, Loops)");
