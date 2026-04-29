// Module 4: Arrays aur Array Methods
// Is module mein hum arrays ke basics aur unke methods seekhenge

// ==================== ARRAY KI BUNYAD ====================

// Array kya hai?
// Array ek special variable hai jo multiple values store kar sakta hai

// Array banane ke tareeqay
let fruits = ["Seb", "Kela", "Santra", "Angoor"];
let numbers = [1, 2, 3, 4, 5];
let mixed = ["Hello", 42, true, null];

console.log("Fruits:", fruits);
console.log("Numbers:", numbers);
console.log("Mixed:", mixed);

// Array ki length check karna
console.log("Fruits ki length:", fruits.length);

// Array se elements access karna (Indexing)
console.log("Pehla fruit:", fruits[0]); // Seb
console.log("Dusra fruit:", fruits[1]); // Kela
console.log("Aakhri fruit:", fruits[fruits.length - 1]); // Aangoor

// Array mein elements change karna
fruits[1] = "Aam"; // Kela ko Aam se badal diya
console.log("Updated fruits:", fruits);

// ==================== ARRAY METHODS ====================

// 1. push() - Array ke end mein element add karta hai
fruits.push("Tarbooz");
console.log("Push ke baad:", fruits);

// 2. pop() - Array ke end se element remove karta hai
let lastFruit = fruits.pop();
console.log("Pop ke baad:", fruits);
console.log("Removed fruit:", lastFruit);

// 3. unshift() - Array ke start mein element add karta hai
fruits.unshift("Anaar");
console.log("Unshift ke baad:", fruits);

// 4. shift() - Array ke start se element remove karta hai
let firstFruit = fruits.shift();
console.log("Shift ke baad:", fruits);
console.log("Removed first fruit:", firstFruit);

// 5. indexOf() - Element ka index dhundta hai
let index = fruits.indexOf("Santra");
console.log("Santra ka index:", index);

// 6. includes() - Check karta hai ke element array mein hai ya nahi
let hasOrange = fruits.includes("Santra");
console.log("Kya Santra hai?", hasOrange);

// 7. slice() - Array ka hissa copy karta hai (original array change nahi hota)
let someFruits = fruits.slice(1, 3);
console.log("Sliced fruits:", someFruits);
console.log("Original fruits:", fruits);

// 8. splice() - Array mein elements add/remove/change karta hai (original array change hota hai)
fruits.splice(1, 1, "Kiwi"); // Index 1 par 1 element hata kar Kiwi daal do
console.log("Splice ke baad:", fruits);

// 9. concat() - Do arrays ko join karta hai
let veggies = ["Gajar", "Mooli"];
let allItems = fruits.concat(veggies);
console.log("Concat ke baad:", allItems);

// 10. join() - Array ko string mein convert karta hai
let fruitString = fruits.join(", ");
console.log("Joined string:", fruitString);

// 11. reverse() - Array ko ulta kar deta hai
let reversed = [...fruits].reverse(); // Original ko bachane ke liye spread operator use kiya
console.log("Reversed:", reversed);

// 12. sort() - Array ko sort karta hai
let unsortedNumbers = [5, 2, 8, 1, 9];
unsortedNumbers.sort((a, b) => a - b); // Numbers ke liye compare function zaroori hai
console.log("Sorted numbers:", unsortedNumbers);

// ==================== ADVANCED ARRAY METHODS ====================

let prices = [100, 200, 300, 400, 500];

// 13. forEach() - Har element par function execute karta hai
console.log("Prices with forEach:");
prices.forEach(function(price, index) {
    console.log(`Item ${index + 1}: ${price} rupay`);
});

// 14. map() - Har element par function execute karke naya array banata hai
let doubledPrices = prices.map(function(price) {
    return price * 2;
});
console.log("Doubled prices:", doubledPrices);

// Arrow function ke saath
let tripledPrices = prices.map(price => price * 3);
console.log("Tripled prices:", tripledPrices);

// 15. filter() - Condition ke hisaab se elements filter karta hai
let expensiveItems = prices.filter(price => price > 250);
console.log("Expensive items (>250):", expensiveItems);

// 16. find() - Pehla matching element dhundta hai
let foundPrice = prices.find(price => price > 350);
console.log("First price > 350:", foundPrice);

// 17. findIndex() - Pehle matching element ka index dhundta hai
let foundIndex = prices.findIndex(price => price > 350);
console.log("Index of first price > 350:", foundIndex);

// 18. every() - Check karta hai ke sab elements condition pass karte hain
let allExpensive = prices.every(price => price > 50);
console.log("Kya sab prices > 50 hain?", allExpensive);

// 19. some() - Check karta hai ke koi bhi element condition pass karta hai
let anyVeryExpensive = prices.some(price => price > 450);
console.log("Kya koi price > 450 hai?", anyVeryExpensive);

// 20. reduce() - Array ko single value mein convert karta hai
let total = prices.reduce((sum, price) => sum + price, 0);
console.log("Total price:", total);

// 21. flat() - Nested arrays ko flatten karta hai
let nestedArray = [1, [2, 3], [4, [5, 6]]];
let flattened = nestedArray.flat();
console.log("Flattened:", flattened);

let deeplyNested = [1, [2, [3, [4]]]];
let fullyFlattened = deeplyNested.flat(Infinity);
console.log("Fully flattened:", fullyFlattened);

// 22. flatMap() - Map aur flat ka combination
let sentences = ["Hello World", "JavaScript is Fun"];
let words = sentences.flatMap(sentence => sentence.split(" "));
console.log("Words:", words);

console.log("\n=== Module 4 Complete ===");
console.log("Ab exercises folder mein jaakar practice karein!");
