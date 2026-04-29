// Module 2: Control Flow (If/Else, Switch, Loops)
// Is module mein hum seekhenge ke code ko kaise control karna hai conditions aur loops ke zariye.

// ==========================================
// 1. If/Else Statements (Shartiya Bayanat)
// ==========================================

// Example: Age check karna
let age = 18;

if (age >= 18) {
    console.log("Aap vote de sakte hain!");
} else {
    console.log("Aap abhi chote hain.");
}

// Example: Grade system
let score = 85;

if (score >= 90) {
    console.log("Grade: A+");
} else if (score >= 80) {
    console.log("Grade: A");
} else if (score >= 70) {
    console.log("Grade: B");
} else if (score >= 60) {
    console.log("Grade: C");
} else {
    console.log("Grade: F");
}

// ==========================================
// 2. Switch Statement
// ==========================================

// Example: Din ka naam print karna
let day = 3;
let dayName;

switch (day) {
    case 1:
        dayName = "Somwar (Monday)";
        break;
    case 2:
        dayName = "Mangalwar (Tuesday)";
        break;
    case 3:
        dayName = "Budhwar (Wednesday)";
        break;
    case 4:
        dayName = "Guruwar (Thursday)";
        break;
    case 5:
        dayName = "Jumma (Friday)";
        break;
    case 6:
        dayName = "Hafta (Saturday)";
        break;
    case 7:
        dayName = "Itwaar (Sunday)";
        break;
    default:
        dayName = "Galat din number!";
}

console.log(`Aaj ${dayName} hai.`);

// ==========================================
// 3. For Loop
// ==========================================

// Example: 1 se 5 tak ginti
console.log("For Loop Example:");
for (let i = 1; i <= 5; i++) {
    console.log(`Number: ${i}`);
}

// Example: Array ke elements print karna
let fruits = ["Seb", "Kela", "Santra", "Angoor"];
console.log("\nFruits List:");
for (let i = 0; i < fruits.length; i++) {
    console.log(`${i + 1}. ${fruits[i]}`);
}

// ==========================================
// 4. While Loop
// ==========================================

// Example: While loop se ginti
console.log("\nWhile Loop Example:");
let count = 1;
while (count <= 5) {
    console.log(`Count: ${count}`);
    count++;
}

// ==========================================
// 5. Do...While Loop
// ==========================================

// Example: Do...While loop (kam se kam ek baar chalega)
console.log("\nDo...While Loop Example:");
let num = 1;
do {
    console.log(`Number: ${num}`);
    num++;
} while (num <= 5);

// ==========================================
// 6. Break aur Continue
// ==========================================

// Example: Break use karna (loop ko beech mein rokna)
console.log("\nBreak Example:");
for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        console.log("Loop break ho gaya jab i = 5 tha.");
        break;
    }
    console.log(i);
}

// Example: Continue use karna (iteration skip karna)
console.log("\nContinue Example:");
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        console.log("3 ko skip kiya gaya.");
        continue;
    }
    console.log(i);
}

// ==========================================
// 7. Nested Loops (Andaruni Loops)
// ==========================================

// Example: Multiplication table (1 se 3 tak)
console.log("\nNested Loop - Multiplication Table:");
for (let i = 1; i <= 3; i++) {
    let row = "";
    for (let j = 1; j <= 5; j++) {
        row += `${i * j} `;
    }
    console.log(row.trim());
}

console.log("\n--- Module 2 Complete ---");
