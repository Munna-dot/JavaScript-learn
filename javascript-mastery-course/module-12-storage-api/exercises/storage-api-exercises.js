// ============================================
// Module 12: Browser Storage, APIs & Fetch - Exercises
// ============================================
// Neeche diye gaye 10 exercises ko complete karein
// Har exercise ke liye comments mein instructions hain

// ============================================
// Exercise 1: Theme Saver (LocalStorage)
// ============================================
// Task: Ek function banayein jo user ka selected theme (dark/light) save kare
// aur page reload par bhi maintain rahe.

function saveTheme(theme) {
    // TODO: localStorage mein theme save karein
    // Hint: localStorage.setItem() use karein
    console.log('Theme saved:', theme);
}

function getTheme() {
    // TODO: localStorage se theme retrieve karein
    // Default theme 'light' return karein agar koi saved na ho
    console.log('Current theme:');
    return 'light';
}

// Test
// saveTheme('dark');
// console.log(getTheme()); // Output: 'dark'

// ============================================
// Exercise 2: Todo List with Storage
// ============================================
// Task: Todo list banayein jo localStorage mein save ho

class TodoStorage {
    constructor() {
        this.todos = [];
        this.loadTodos();
    }
    
    loadTodos() {
        // TODO: localStorage se todos load karein
        // Hint: JSON.parse() use karein
    }
    
    saveTodos() {
        // TODO: todos ko localStorage mein save karein
        // Hint: JSON.stringify() use karein
    }
    
    addTodo(text) {
        // TODO: Naya todo add karein with id aur completed status
        // saveTodos() call karna na bhulein
        console.log('Todo added:', text);
    }
    
    removeTodo(id) {
        // TODO: Specific id wala todo delete karein
        // saveTodos() call karna na bhulein
    }
    
    toggleComplete(id) {
        // TODO: Todo ka completed status toggle karein
        // saveTodos() call karna na bhulein
    }
    
    getTodos() {
        return this.todos;
    }
}

// Test
// const todoApp = new TodoStorage();
// todoApp.addTodo('Learn JavaScript');
// todoApp.addTodo('Practice Fetch API');
// console.log(todoApp.getTodos());

// ============================================
// Exercise 3: Session Timer
// ============================================
// Task: Session storage mein login time store karein aur session duration calculate karein

function startSessionTimer() {
    // TODO: Current time sessionStorage mein save karein
    // Hint: new Date().toISOString() use karein
    console.log('Session started');
}

function getSessionDuration() {
    // TODO: Login time se ab tak ka duration calculate karein
    // Minutes mein return karein
    console.log('Session duration:');
    return 0;
}

// Test
// startSessionTimer();
// setTimeout(() => {
//     console.log(getSessionDuration()); // Kuch minutes baad check karein
// }, 60000);

// ============================================
// Exercise 4: Cookie Consent Manager
// ============================================
// Task: User ki cookie consent status manage karein

function setConsent(status) {
    // TODO: Cookie set karein 'cookieConsent' naam se
    // Status: 'accepted' ya 'rejected'
    // Expiration: 30 days
    console.log('Consent set to:', status);
}

function getConsent() {
    // TODO: Cookie se consent status read karein
    // Helper function getCookie() use kar sakte hain
    console.log('Current consent:');
    return null;
}

function hasConsented() {
    // TODO: Check karein ke user ne consent diya hai ya nahi
    return false;
}

// Test
// setConsent('accepted');
// console.log(hasConsented()); // Output: true/false

// ============================================
// Exercise 5: Fetch Users from API
// ============================================
// Task: API se users fetch karein aur display karein

async function fetchAndDisplayUsers() {
    try {
        // TODO: https://jsonplaceholder.typicode.com/users se data fetch karein
        // Har user ka naam aur email console mein print karein
        console.log('Fetching users...');
        
        // Your code here
        // const response = await fetch(...);
        // const data = await response.json();
        // data.forEach(user => console.log(...));
        
    } catch (error) {
        console.error('Error fetching users:', error);
    }
}

// Test
// fetchAndDisplayUsers();

// ============================================
// Exercise 6: Create New Post
// ============================================
// Task: API par naya post create karein

async function createNewPost(title, body, userId) {
    try {
        // TODO: POST request bhejein
        // URL: https://jsonplaceholder.typicode.com/posts
        // Body: { title, body, userId }
        // Created post ko return karein
        console.log('Creating post...');
        
        // Your code here
        
        return null;
    } catch (error) {
        console.error('Error creating post:', error);
        return null;
    }
}

// Test
// createNewPost('My Title', 'My content here', 1);

// ============================================
// Exercise 7: Update User Data
// ============================================
// Task: Existing user ka data update karein (PATCH request)

async function updateUserProfile(userId, updatedData) {
    try {
        // TODO: PATCH request bhejein
        // URL: https://jsonplaceholder.typicode.com/users/{userId}
        // Sirf provided fields update hon
        console.log('Updating user...', userId);
        
        // Your code here
        
        return null;
    } catch (error) {
        console.error('Error updating user:', error);
        return null;
    }
}

// Test
// updateUserProfile(1, { name: 'Updated Name' });

// ============================================
// Exercise 8: Search Users
// ============================================
// Task: API se users fetch karke search filter lagayein

async function searchUsers(query) {
    try {
        // TODO: Saare users fetch karein
        // Query se match karne wale users filter karein (name ya email mein)
        // Matched users return karein
        console.log('Searching for:', query);
        
        // Your code here
        
        return [];
    } catch (error) {
        console.error('Error searching users:', error);
        return [];
    }
}

// Test
// searchUsers('Leanne').then(results => console.log(results));

// ============================================
// Exercise 9: Shopping Cart Sync
// ============================================
// Task: E-commerce cart ko localStorage aur API ke sath sync karein

class CartSync {
    constructor() {
        this.cart = [];
        this.loadCart();
    }
    
    loadCart() {
        // TODO: localStorage se cart load karein
    }
    
    saveCart() {
        // TODO: Cart ko localStorage mein save karein
    }
    
    async addToCart(product) {
        // TODO: Product cart mein add karein
        // LocalStorage update karein
        // Optional: API ko bhi sync karein
        console.log('Added to cart:', product.name);
    }
    
    async removeFromCart(productId) {
        // TODO: Product cart se remove karein
        // LocalStorage update karein
        console.log('Removed from cart:', productId);
    }
    
    getTotal() {
        // TODO: Cart ka total price calculate karein
        return 0;
    }
    
    async checkout() {
        // TODO: Cart items ko API bhejein (order create karein)
        // Success par cart clear karein
        console.log('Checkout complete');
    }
}

// Test
// const cart = new CartSync();
// cart.addToCart({ id: 1, name: 'Book', price: 20 });
// console.log(cart.getTotal());

// ============================================
// Exercise 10: Real-World Weather App
// ============================================
// Task: Weather API se data fetch karke display karein

class WeatherApp {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.baseUrl = 'https://api.openweathermap.org/data/2.5';
    }
    
    async getWeather(city) {
        try {
            // TODO: Weather API se data fetch karein
            // URL: ${this.baseUrl}/weather?q=${city}&appid=${this.apiKey}
            // Temperature, humidity, description return karein
            console.log('Getting weather for:', city);
            
            // Your code here
            // Note: Actual API key chahiye hogi test ke liye
            // Fake data return kar sakte hain practice ke liye
            
            return {
                temp: 25,
                humidity: 60,
                description: 'Clear sky'
            };
            
        } catch (error) {
            console.error('Weather fetch error:', error);
            return null;
        }
    }
    
    saveLastSearch(city) {
        // TODO: Last searched city localStorage mein save karein
    }
    
    getLastSearch() {
        // TODO: Last searched city retrieve karein
        return null;
    }
}

// Test
// const weather = new WeatherApp('YOUR_API_KEY');
// weather.getWeather('London').then(data => console.log(data));
// weather.saveLastSearch('London');

// ============================================
// BONUS Exercise: API Retry with Cache
// ============================================
// Task: Failed API calls ko retry karein aur successful response cache karein

async function fetchWithCache(url, cacheTime = 5 * 60 * 1000) {
    // TODO: 
    // 1. Pehle localStorage mein cached response check karein
    // 2. Agar cache valid hai (cacheTime se kam time hua), toh cached data return karein
    // 3. Warna API call karein
    // 4. Success par response cache karein with timestamp
    // 5. Failure par retry logic implement karein (3 attempts)
    
    console.log('Fetching with cache:', url);
    return null;
}

// Test
// fetchWithCache('https://jsonplaceholder.typicode.com/posts/1');

// ============================================
// All Exercises Complete!
// ============================================
console.log('Module 12 Exercises ready! Apne solutions likhein aur test karein.');
