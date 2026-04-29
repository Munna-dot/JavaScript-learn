// ============================================
// MODULE 1: JAVASCRIPT FUNDAMENTALS
// Lesson 1: Variables (var, let, const)
// Roman Urdu Explanation
// ============================================

/*
VARIABLES KYA HAIN?
Variables wo containers hain jahan hum data store karte hain.
JavaScript mein variables declare karne ke 3 tareeqay hain:

1. var: Purana tareeqa hai (ab kam use hota hai)
   - Function scope hota hai
   - Re-declare kiya ja sakta hai
   
2. let: Naya aur behtar tareeqa
   - Block scope hota hai { }
   - Re-declare nahi kiya ja sakta
   - Value change ki ja sakti hai
   
3. const: Constant values ke liye
   - Block scope hota hai
   - Re-declare nahi kiya ja sakta
   - Value change nahi ki ja sakti (immutable)
*/

// --- EXAMPLES ---

// var ka use (purana tareeqa)
var puranaVariable = "Main var se bana hoon";
console.log("var example:", puranaVariable);

// let ka use (recommended for changing values)
let badalneWalaVariable = "Shuru mein yeh tha";
console.log("let shuru:", badalneWalaVariable);

badalneWalaVariable = "Ab yeh badal gaya";
console.log("let baad mein:", badalneWalaVariable);

// const ka use (fixed values ke liye)
const fixedValue = "Yeh kabhi nahi badlega";
console.log("const value:", fixedValue);

// ERROR EXAMPLE (Uncomment to see error):
// fixedValue = "Nayi value"; // TypeError: Assignment to constant variable.

// Scope ka farq samajhne ke liye
if (true) {
    var varScope = "Main bahar bhi milunga";
    let letScope = "Main sirf andar hoon";
    const constScope = "Main bhi sirf andar hoon";
    
    console.log("Andar (if block):", varScope, letScope, constScope);
}

console.log("Bahar (if block ke baad):", varScope);
// console.log(letScope); // Error: letScope is not defined
// console.log(constScope); // Error: constScope is not defined

// BEST PRACTICE:
// Hamesha 'let' aur 'const' use karein, 'var' avoid karein!
