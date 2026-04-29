// ============================================================
// MODULE 6: DOM MANIPULATION (Document Object Model)
// Roman Urdu Tutorial - JavaScript Mastery Course
// ============================================================

// NOTE: Yeh code browser console mein ya HTML file ke sath chalta hai.
// Node.js mein direct nahi chalega kyunki browser ka DOM require karta hai.

// ============================================================
// 1. DOM KYA HAI?
// ============================================================
// DOM (Document Object Model) HTML document ka tree structure hai.
// JavaScript se hum isay manipulate kar sakte hain - elements ko 
// select karna, unka content change karna, styles modify karna,
// aur events handle karna.

// ============================================================
// 2. ELEMENTS SELECT KARNA (Selectors)
// ============================================================

// getElementById - ID se element select karein
// const heading = document.getElementById('main-heading');
// console.log(heading);

// querySelector - CSS selector se pehla element select karein
// const firstButton = document.querySelector('.btn');
// console.log(firstButton);

// querySelectorAll - Sab elements select karein (NodeList return karta hai)
// const allButtons = document.querySelectorAll('.btn');
// console.log(allButtons);

// getElementsByClassName - Class se elements select karein (HTMLCollection)
// const items = document.getElementsByClassName('list-item');
// console.log(items);

// getElementsByTagName - Tag name se elements select karein
// const paragraphs = document.getElementsByTagName('p');
// console.log(paragraphs);

// ============================================================
// 3. ELEMENT CONTENT MANIPULATE KARNA
// ============================================================

const demoElement = {
    // innerHTML - HTML content set/get karein (tags render hote hain)
    setInnerHTML: function(element, html) {
        // element.innerHTML = '<strong>Bold Text</strong>';
        console.log('innerHTML use karne se HTML tags render hote hain');
    },
    
    // textContent - Sirf text set/get karein (safe, XSS se bachata hai)
    setTextContent: function(element, text) {
        // element.textContent = 'Simple Text';
        console.log('textContent sirf plain text set karta hai');
    },
    
    // innerText - Visible text get/set karein (CSS aware)
    setInnerText: function(element, text) {
        // element.innerText = 'Visible Text Only';
        console.log('innerText CSS hidden elements ko ignore karta hai');
    }
};

// ============================================================
// 4. ATTRIBUTES MANIPULATE KARNA
// ============================================================

const attributeOperations = {
    // getAttribute - Attribute ki value lein
    get: function(element, attrName) {
        // return element.getAttribute('href');
        console.log(`getAttribute: ${attrName} ki value leta hai`);
    },
    
    // setAttribute - Attribute set karein
    set: function(element, attrName, value) {
        // element.setAttribute('src', 'image.jpg');
        console.log(`setAttribute: ${attrName} = ${value}`);
    },
    
    // removeAttribute - Attribute remove karein
    remove: function(element, attrName) {
        // element.removeAttribute('disabled');
        console.log(`removeAttribute: ${attrName} remove ho gaya`);
    },
    
    // hasAttribute - Check karein ke attribute hai ya nahi
    has: function(element, attrName) {
        // return element.hasAttribute('class');
        console.log(`hasAttribute: check karta hai ke ${attrName} hai ya nahi`);
    }
};

// Direct properties (common attributes ke liye)
// element.id = 'new-id';
// element.className = 'new-class another-class';
// element.src = 'new-image.jpg';
// element.href = 'https://example.com';

// ============================================================
// 5. CLASSES MANIPULATE KARNA (classList)
// ============================================================

const classOperations = {
    // add - Ek ya zyada classes add karein
    add: function(element, ...classes) {
        // element.classList.add('active', 'highlight');
        console.log('Classes add ho gayen:', classes);
    },
    
    // remove - Classes remove karein
    remove: function(element, ...classes) {
        // element.classList.remove('inactive');
        console.log('Classes remove ho gayen:', classes);
    },
    
    // toggle - Class ko add/remove karein (agar hai to remove, nahi to add)
    toggle: function(element, className) {
        // element.classList.toggle('hidden');
        console.log('Class toggle ho gayi:', className);
    },
    
    // contains - Check karein ke class hai ya nahi
    contains: function(element, className) {
        // return element.classList.contains('active');
        console.log('Class exist karti hai:', className);
    },
    
    // replace - Ek class ko doosri se replace karein
    replace: function(element, oldClass, newClass) {
        // element.classList.replace('old', 'new');
        console.log(`Class replace: ${oldClass} -> ${newClass}`);
    }
};

// ============================================================
// 6. STYLES MANIPULATE KARNA
// ============================================================

const styleOperations = {
    // Inline style set karna
    setInline: function(element, property, value) {
        // element.style.color = 'red';
        // element.style.fontSize = '20px';
        // element.style.backgroundColor = '#f0f0f0';
        console.log(`Style set: ${property} = ${value}`);
    },
    
    // Multiple styles set karna
    setMultiple: function(element, styles) {
        // Object.assign(element.style, styles);
        console.log('Multiple styles set:', styles);
    },
    
    // Computed style read karna (CSS se aayi hui values)
    getComputed: function(element, property) {
        // return window.getComputedStyle(element).getPropertyValue(property);
        console.log('Computed style read:', property);
    }
};

// Note: CSS properties ko camelCase mein likhein
// background-color -> backgroundColor
// font-size -> fontSize
// border-radius -> borderRadius

// ============================================================
// 7. ELEMENTS CREATE AUR DELETE KARNA
// ============================================================

const elementCreation = {
    // Naya element create karna
    create: function(tagName) {
        // const newDiv = document.createElement('div');
        console.log('Naya element create:', tagName);
        return `document.createElement('${tagName}')`;
    },
    
    // Element ko parent mein append karna
    append: function(parent, child) {
        // parent.appendChild(child);
        console.log('Child append ho gaya parent mein');
    },
    
    // Element ko specific position par insert karna
    insertBefore: function(parent, newChild, referenceChild) {
        // parent.insertBefore(newChild, referenceChild);
        console.log('Element specific position par insert ho gaya');
    },
    
    // Element remove karna
    remove: function(element) {
        // element.remove();
        // Ya: element.parentNode.removeChild(element);
        console.log('Element remove ho gaya');
    },
    
    // Inner HTML clear karna
    clear: function(element) {
        // element.innerHTML = '';
        console.log('Element ka content clear ho gaya');
    }
};

// ============================================================
// 8. PARENT, CHILDREN, SIBLINGS NAVIGATE KARNA (Traversal)
// ============================================================

const traversal = {
    // Parent access karna
    parent: function(element) {
        // return element.parentElement;
        // return element.parentNode;
        console.log('Parent element access kiya');
    },
    
    // Children access karna
    children: function(element) {
        // return element.children; // HTMLCollection of elements only
        // return element.childNodes; // NodeList of all nodes (including text)
        console.log('Children access kiye');
    },
    
    // First/Last child
    firstChild: function(element) {
        // return element.firstElementChild;
        // return element.firstChild;
        console.log('First child access kiya');
    },
    
    lastChild: function(element) {
        // return element.lastElementChild;
        // return element.lastChild;
        console.log('Last child access kiya');
    },
    
    // Siblings (bhai/behen elements)
    nextSibling: function(element) {
        // return element.nextElementSibling;
        // return element.nextSibling;
        console.log('Next sibling access kiya');
    },
    
    previousSibling: function(element) {
        // return element.previousElementSibling;
        // return element.previousSibling;
        console.log('Previous sibling access kiya');
    }
};

// ============================================================
// 9. EVENTS HANDLE KARNA
// ============================================================

const eventHandling = {
    // Event listener add karna (recommended tarika)
    addListener: function(element, eventType, callback) {
        // element.addEventListener('click', function(e) {
        //     console.log('Element click hua!');
        // });
        console.log(`Event listener add: ${eventType}`);
    },
    
    // Event listener remove karna
    removeListener: function(element, eventType, callback) {
        // element.removeEventListener('click', callback);
        console.log(`Event listener remove: ${eventType}`);
    },
    
    // Common event types
    eventTypes: {
        mouse: ['click', 'dblclick', 'mousedown', 'mouseup', 'mouseover', 'mouseout', 'mousemove'],
        keyboard: ['keydown', 'keyup', 'keypress'],
        form: ['submit', 'change', 'input', 'focus', 'blur'],
        document: ['DOMContentLoaded', 'load', 'resize', 'scroll']
    },
    
    // Event object ki properties
    eventProperties: function(event) {
        // event.target - Woh element jispe event hua
        // event.currentTarget - Woh element jispe listener laga hai
        // event.type - Event ka type (click, keydown, etc.)
        // event.preventDefault() - Default behavior rokein
        // event.stopPropagation() - Event bubbling rokein
        // event.clientX, event.clientY - Mouse coordinates
        // event.key - Pressed key (keyboard events)
        console.log('Event object properties access');
    }
};

// ============================================================
// 10. EVENT BUBBLING AUR DELEGATION
// ============================================================

// Event Bubbling: Event pehle target se start hoti hai aur upar parents tak jati hai
// Example: Button click -> div click -> body click -> html click

// Event Delegation: Parent par listener laga kar child events handle karna
// Performance ke liye behtar, especially dynamic elements ke liye

const eventDelegation = {
    setup: function(parentElement, childSelector, handler) {
        // parentElement.addEventListener('click', function(e) {
        //     if (e.target.matches(childSelector)) {
        //         handler(e);
        //     }
        // });
        console.log('Event delegation setup complete');
    }
};

// ============================================================
// 11. FORM HANDLING
// ============================================================

const formHandling = {
    // Form submit handle karna
    handleSubmit: function(formElement) {
        // formElement.addEventListener('submit', function(e) {
        //     e.preventDefault(); // Page reload rokein
        //     const formData = new FormData(formElement);
        //     const data = Object.fromEntries(formData);
        //     console.log(data);
        // });
        console.log('Form submit handling example');
    },
    
    // Input validation
    validateInput: function(inputElement) {
        // inputElement.value - Current value
        // inputElement.validity - Validation state
        // inputElement.setCustomValidity('Error message') - Custom error
        console.log('Input validation example');
    },
    
    // Form data access
    getFormData: function(formElement) {
        // const formData = new FormData(formElement);
        // for (let [key, value] of formData.entries()) {
        //     console.log(key, value);
        // }
        console.log('Form data access example');
    }
};

// ============================================================
// 12. DOCUMENT AUR WINDOW OBJECTS
// ============================================================

const documentWindow = {
    // Document properties
    docProperties: {
        // document.title - Page ka title
        // document.URL - Current URL
        // document.domain - Domain name
        // document.readyState - Loading state ('loading', 'interactive', 'complete')
    },
    
    // Window properties
    windowProperties: {
        // window.innerWidth, window.innerHeight - Viewport size
        // window.scrollX, window.scrollY - Scroll position
        // window.location - URL information
        // window.history - Browser history
        // window.localStorage, window.sessionStorage - Storage
    },
    
    // Document ready wait karna
    waitForDOM: function(callback) {
        // document.addEventListener('DOMContentLoaded', callback);
        console.log('DOM ready hone ka wait kar raha hai');
    }
};

// ============================================================
// 13. PRACTICAL EXAMPLES
// ============================================================

// Example 1: Toggle Dark Mode
function toggleDarkMode() {
    // document.body.classList.toggle('dark-mode');
    // const isDark = document.body.classList.contains('dark-mode');
    // localStorage.setItem('darkMode', isDark);
    console.log('Dark mode toggle example');
}

// Example 2: Dynamic List Item Add
function addListItem(listId, itemText) {
    // const list = document.getElementById(listId);
    // const li = document.createElement('li');
    // li.textContent = itemText;
    // list.appendChild(li);
    console.log('Dynamic list item add example');
}

// Example 3: Live Search Filter
function setupLiveSearch(inputId, listSelector) {
    // const input = document.getElementById(inputId);
    // input.addEventListener('input', function(e) {
    //     const filter = e.target.value.toLowerCase();
    //     const items = document.querySelectorAll(listSelector);
    //     items.forEach(item => {
    //         const text = item.textContent.toLowerCase();
    //         item.style.display = text.includes(filter) ? '' : 'none';
    //     });
    // });
    console.log('Live search filter example');
}

// ============================================================
// SUMMARY
// ============================================================
// 1. Selectors: getElementById, querySelector, querySelectorAll
// 2. Content: innerHTML, textContent, innerText
// 3. Attributes: getAttribute, setAttribute, removeAttribute
// 4. Classes: classList.add/remove/toggle/contains
// 5. Styles: element.style.property, getComputedStyle
// 6. Create/Delete: createElement, appendChild, remove
// 7. Traversal: parentElement, children, siblings
// 8. Events: addEventListener, event object, preventDefault
// 9. Delegation: Parent par listener laga kar manage karna
// 10. Forms: submit handling, validation, FormData

console.log('Module 6: DOM Manipulation complete!');
console.log('Ab exercises folder mein ja kar practice karein!');
