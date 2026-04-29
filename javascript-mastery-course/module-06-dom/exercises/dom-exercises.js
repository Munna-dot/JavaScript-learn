// ============================================================
// MODULE 6: DOM MANIPULATION - EXERCISES
// Roman Urdu - JavaScript Mastery Course
// ============================================================

// NOTE: Yeh exercises browser mein HTML file ke sath chalengi.
// Har exercise ke liye neeche diye gaye instructions follow karein.

// ============================================================
// EXERCISE 1: Text Color Changer
// ============================================================
// Task: Ek button banayein jo click karne par heading ka rang change kare.
// HTML Structure:
// <h1 id="main-heading">Hello World</h1>
// <button id="color-btn">Change Color</button>

function exercise1() {
    // Solution likhein yahan:
    // 1. Button select karein
    // 2. Click event listener lagayein
    // 3. Heading ka color random ya fixed change karein
    
    // const btn = document.getElementById('color-btn');
    // const heading = document.getElementById('main-heading');
    // btn.addEventListener('click', () => {
    //     heading.style.color = 'red';
    // });
    
    console.log('Exercise 1: Text Color Changer - Complete your solution above');
}

// ============================================================
// EXERCISE 2: Counter App
// ============================================================
// Task: Increment, Decrement aur Reset buttons ke sath counter banayein.
// HTML Structure:
// <div id="counter-display">0</div>
// <button id="increment">+</button>
// <button id="decrement">-</button>
// <button id="reset">Reset</button>

function exercise2() {
    let count = 0;
    
    // Solution likhein yahan:
    // 1. Display aur buttons select karein
    // 2. Increment button: count++, display update
    // 3. Decrement button: count--, display update
    // 4. Reset button: count = 0, display update
    
    console.log('Exercise 2: Counter App - Complete your solution above');
}

// ============================================================
// EXERCISE 3: Form Validation
// ============================================================
// Task: Simple form validation implement karein.
// HTML Structure:
// <form id="login-form">
//     <input type="text" id="username" placeholder="Username">
//     <input type="password" id="password" placeholder="Password">
//     <button type="submit">Login</button>
// </form>
// <p id="error-msg"></p>

function exercise3() {
    // Solution likhein yahan:
    // 1. Form select karein
    // 2. Submit event listener lagayein (preventDefault use karein)
    // 3. Username empty check karein
    // 4. Password length check karein (kam se kam 6 characters)
    // 5. Error message display karein ya success alert dikhayein
    
    console.log('Exercise 3: Form Validation - Complete your solution above');
}

// ============================================================
// EXERCISE 4: Dynamic List Builder
// ============================================================
// Task: Input se items lekar dynamic list banayein.
// HTML Structure:
// <input type="text" id="item-input" placeholder="Add item">
// <button id="add-btn">Add</button>
// <ul id="item-list"></ul>

function exercise4() {
    // Solution likhein yahan:
    // 1. Input, button aur list select karein
    // 2. Add button click par:
    //    - Input value check karein (empty na ho)
    //    - Naya li element create karein
    //    - List mein append karein
    //    - Input clear karein
    
    console.log('Exercise 4: Dynamic List Builder - Complete your solution above');
}

// ============================================================
// EXERCISE 5: Image Gallery Toggle
// ============================================================
// Task: Thumbnail click karne par badi image change karein.
// HTML Structure:
// <img id="main-image" src="image1.jpg" alt="Main Image">
// <div class="thumbnails">
//     <img src="image1.jpg" class="thumb">
//     <img src="image2.jpg" class="thumb">
//     <img src="image3.jpg" class="thumb">
// </div>

function exercise5() {
    // Solution likhein yahan:
    // 1. Main image aur sab thumbnails select karein
    // 2. Har thumbnail par click listener lagayein
    // 3. Click par main image ka src change karein
    // 4. Active class toggle karein selected thumbnail par
    
    console.log('Exercise 5: Image Gallery Toggle - Complete your solution above');
}

// ============================================================
// EXERCISE 6: Modal Popup
// ============================================================
// Task: Button click par modal open/close karein.
// HTML Structure:
// <button id="open-modal">Open Modal</button>
// <div id="modal" class="modal">
//     <div class="modal-content">
//         <span class="close-btn">&times;</span>
//         <p>Modal Content Here</p>
//     </div>
// </div>

function exercise6() {
    // Solution likhein yahan:
    // 1. Open button, modal, close button select karein
    // 2. Open button click: modal ko show karein (class add)
    // 3. Close button click: modal ko hide karein (class remove)
    // 4. Modal ke bahar click karne par bhi close karein
    
    console.log('Exercise 6: Modal Popup - Complete your solution above');
}

// ============================================================
// EXERCISE 7: Tabbed Content
// ============================================================
// Task: Tabs ke zariye content switch karein.
// HTML Structure:
// <div class="tabs">
//     <button class="tab-btn active" data-tab="tab1">Tab 1</button>
//     <button class="tab-btn" data-tab="tab2">Tab 2</button>
//     <button class="tab-btn" data-tab="tab3">Tab 3</button>
// </div>
// <div id="tab1" class="tab-content active">Content 1</div>
// <div id="tab2" class="tab-content">Content 2</div>
// <div id="tab3" class="tab-content">Content 3</div>

function exercise7() {
    // Solution likhein yahan:
    // 1. Sab tab buttons aur contents select karein
    // 2. Har button par click listener lagayein
    // 3. Click par:
    //    - Sab buttons se active class remove karein
    //    - Clicked button ko active class dein
    //    - Sab contents hide karein
    //    - Corresponding content show karein
    
    console.log('Exercise 7: Tabbed Content - Complete your solution above');
}

// ============================================================
// EXERCISE 8: Live Search Filter
// ============================================================
// Task: Input type karne se list filter karein.
// HTML Structure:
// <input type="text" id="search-input" placeholder="Search...">
// <ul id="items-list">
//     <li>Apple</li>
//     <li>Banana</li>
//     <li>Orange</li>
//     <li>Mango</li>
//     <li>Grapes</li>
// </ul>

function exercise8() {
    // Solution likhein yahan:
    // 1. Input aur list items select karein
    // 2. Input par 'input' event listener lagayein
    // 3. Har keystroke par:
    //    - Search text lowercase karein
    //    - Har list item ko check karein
    //    - Agar match kare to show, warna hide (display: none)
    
    console.log('Exercise 8: Live Search Filter - Complete your solution above');
}

// ============================================================
// EXERCISE 9: Todo List (Add/Delete)
// ============================================================
// Task: Complete todo list with add and delete functionality.
// HTML Structure:
// <input type="text" id="todo-input" placeholder="Add todo">
// <button id="add-todo">Add</button>
// <ul id="todo-list"></ul>

function exercise9() {
    // Solution likhein yahan:
    // 1. Add button click par naya todo add karein
    // 2. Har todo item mein:
    //    - Text content
    //    - Delete button (×)
    // 3. Delete button click par item remove karein
    // 4. Empty input check karein
    
    console.log('Exercise 9: Todo List - Complete your solution above');
}

// ============================================================
// EXERCISE 10: Accordion Component
// ============================================================
// Task: Accordion banayein jisme ek section open hone par baaki close ho jayein.
// HTML Structure:
// <div class="accordion">
//     <div class="accordion-item">
//         <button class="accordion-header">Section 1</button>
//         <div class="accordion-content">Content 1</div>
//     </div>
//     <div class="accordion-item">
//         <button class="accordion-header">Section 2</button>
//         <div class="accordion-content">Content 2</div>
//     </div>
//     <div class="accordion-item">
//         <button class="accordion-header">Section 3</button>
//         <div class="accordion-content">Content 3</div>
//     </div>
// </div>

function exercise10() {
    // Solution likhein yahan:
    // 1. Sab accordion headers select karein
    // 2. Har header par click listener lagayein
    // 3. Click par:
    //    - Saare accordion contents close karein
    //    - Clicked header ka corresponding content toggle karein
    //    - Active class manage karein
    
    console.log('Exercise 10: Accordion Component - Complete your solution above');
}

// ============================================================
// BONUS CHALLENGE: Shopping Cart
// ============================================================
// Task: Products ko cart mein add/remove karein aur total calculate karein.
// Features:
// - Product list display
// - Add to cart button
// - Cart mein quantity adjust (+/-)
// - Remove from cart
// - Total price calculation

function bonusChallenge() {
    console.log('Bonus Challenge: Shopping Cart - Build it yourself!');
}

// ============================================================
// INSTRUCTIONS FOR RUNNING EXERCISES:
// ============================================================
// 1. HTML file banayein (index.html)
// 2. Required HTML structure add karein har exercise ke liye
// 3. Yeh JS file include karein: <script src="dom-exercises.js"></script>
// 4. Browser mein open karein
// 5. Console mein exercise function call karein ya directly code likhein

console.log('Module 6 Exercises loaded!');
console.log('Start solving exercises one by one.');
