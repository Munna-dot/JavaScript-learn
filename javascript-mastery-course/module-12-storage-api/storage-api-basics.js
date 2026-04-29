// ============================================
// Module 12: Browser Storage, APIs & Fetch
// ============================================
// Is module mein hum seekhenge:
// 1. LocalStorage aur SessionStorage
// 2. Cookies ka istemal
// 3. Fetch API se data lana aur bhejna
// 4. Async/Await ke sath API calls
// 5. Error handling in network requests

// ============================================
// 1. LOCAL STORAGE
// ============================================
// LocalStorage permanent hota hai, browser band karne par bhi data rehta hai

// Data save karna
localStorage.setItem('username', 'Ali Khan');
localStorage.setItem('age', '25'); // Sirf strings save hote hain

// Object save karna (JSON.stringify zaroori hai)
const user = { name: 'Sara', email: 'sara@example.com' };
localStorage.setItem('user', JSON.stringify(user));

// Data parhna
const username = localStorage.getItem('username');
console.log('Username:', username); // Output: Ali Khan

// Object parhna (JSON.parse zaroori hai)
const storedUser = JSON.parse(localStorage.getItem('user'));
console.log('Stored User:', storedUser);

// Data update karna
localStorage.setItem('age', '26');

// Data delete karna
localStorage.removeItem('age');

// Sab data clear karna
// localStorage.clear();

// Saare keys dekhna
console.log('All Keys:', Object.keys(localStorage));

// ============================================
// 2. SESSION STORAGE
// ============================================
// SessionStorage temporary hota hai, tab band karne par data gayab ho jata hai

// Data save karna
sessionStorage.setItem('sessionToken', 'abc123xyz');
sessionStorage.setItem('loginTime', new Date().toString());

// Data parhna
const token = sessionStorage.getItem('sessionToken');
console.log('Session Token:', token);

// Object save karna
const cart = { items: ['book', 'pen'], total: 150 };
sessionStorage.setItem('cart', JSON.stringify(cart));

// Data delete karna
sessionStorage.removeItem('loginTime');

// Sab clear karna
// sessionStorage.clear();

// ============================================
// 3. COOKIES
// ============================================
// Cookies chote data pieces hote hain jo server ko bheji ja sakti hain

// Cookie set karna (name=value; expires=date; path=/)
document.cookie = "username=Ahmed; expires=Fri, 31 Dec 2025 23:59:59 UTC; path=/";
document.cookie = "theme=dark; max-age=86400; path=/"; // 24 hours ke liye

// Sab cookies parhna
console.log('All Cookies:', document.cookie);

// Specific cookie parhna (helper function)
function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}

const theme = getCookie('theme');
console.log('Theme Cookie:', theme);

// Cookie delete karna (expire date past mein set karke)
document.cookie = "username=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";

// ============================================
// 4. FETCH API - GET REQUEST
// ============================================
// API se data lana

// Simple GET request with .then()
fetch('https://jsonplaceholder.typicode.com/users/1')
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        console.log('User Data (GET):', data);
    })
    .catch(error => {
        console.error('Error fetching data:', error);
    });

// GET request with Async/Await (Modern tareeqa)
async function fetchUser(userId) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('User Data (Async/Await):', data);
        return data;
    } catch (error) {
        console.error('Fetch error:', error);
        return null;
    }
}

fetchUser(2);

// ============================================
// 5. FETCH API - POST REQUEST
// ============================================
// Naya data bhejna

async function createUser(userData) {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer YOUR_TOKEN_HERE' // Agar authentication required ho
            },
            body: JSON.stringify(userData)
        });
        
        if (!response.ok) {
            throw new Error('Failed to create user');
        }
        
        const newData = await response.json();
        console.log('Created User:', newData);
        return newData;
    } catch (error) {
        console.error('Create error:', error);
        return null;
    }
}

// Example usage
const newUser = {
    name: 'Fatima',
    username: 'fatima_2025',
    email: 'fatima@example.com'
};

// createUser(newUser); // Uncomment to run

// ============================================
// 6. FETCH API - PUT/PATCH REQUEST (Update)
// ============================================

async function updateUser(userId, updatedData) {
    try {
        // PUT - Pure object ko replace karta hai
        const putResponse = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedData)
        });
        
        const putData = await putResponse.json();
        console.log('Updated User (PUT):', putData);
        
        // PATCH - Sirf specific fields update karta hai
        const patchResponse = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name: 'Updated Name' })
        });
        
        const patchData = await patchResponse.json();
        console.log('Partially Updated User (PATCH):', patchData);
        
    } catch (error) {
        console.error('Update error:', error);
    }
}

// updateUser(1, { name: 'New Name', email: 'new@example.com' });

// ============================================
// 7. FETCH API - DELETE REQUEST
// ============================================

async function deleteUser(userId) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            console.log(`User ${userId} deleted successfully`);
        } else {
            throw new Error('Delete failed');
        }
    } catch (error) {
        console.error('Delete error:', error);
    }
}

// deleteUser(1);

// ============================================
// 8. MULTIPLE PROMISES - Promise.all
// ============================================
// Ek sath multiple API calls karna

async function fetchMultipleData() {
    try {
        const [users, posts, comments] = await Promise.all([
            fetch('https://jsonplaceholder.typicode.com/users').then(r => r.json()),
            fetch('https://jsonplaceholder.typicode.com/posts').then(r => r.json()),
            fetch('https://jsonplaceholder.typicode.com/comments').then(r => r.json())
        ]);
        
        console.log('Fetched Users:', users.length);
        console.log('Fetched Posts:', posts.length);
        console.log('Fetched Comments:', comments.length);
        
        return { users, posts, comments };
    } catch (error) {
        console.error('Error fetching multiple data:', error);
    }
}

// fetchMultipleData();

// ============================================
// 9. ERROR HANDLING IN FETCH
// ============================================

async function safeFetch(url) {
    try {
        // Network error check
        const response = await fetch(url, {
            timeout: 5000 // 5 seconds timeout (browser support check karein)
        });
        
        // HTTP status check
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
        }
        
        // JSON parse error check
        const data = await response.json();
        return { success: true, data };
        
    } catch (error) {
        console.error('Fetch failed:', error.message);
        return { success: false, error: error.message };
    }
}

// safeFetch('https://invalid-url.com');

// ============================================
// 10. REAL-WORLD EXAMPLE: E-COMMERCE CART
// ============================================

class ShoppingCart {
    constructor() {
        this.loadCart();
    }
    
    // Cart ko localStorage se load karna
    loadCart() {
        const savedCart = localStorage.getItem('shoppingCart');
        this.items = savedCart ? JSON.parse(savedCart) : [];
    }
    
    // Cart ko localStorage mein save karna
    saveCart() {
        localStorage.setItem('shoppingCart', JSON.stringify(this.items));
    }
    
    // Item add karna
    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({ ...product, quantity: 1 });
        }
        
        this.saveCart();
        console.log('Item added:', product.name);
    }
    
    // Item remove karna
    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        console.log('Item removed:', productId);
    }
    
    // Quantity update karna
    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, quantity); // Minimum 1
            this.saveCart();
        }
    }
    
    // Total calculate karna
    getTotal() {
        return this.items.reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0);
    }
    
    // Cart clear karna
    clearCart() {
        this.items = [];
        this.saveCart();
        console.log('Cart cleared');
    }
    
    // Cart display karna
    displayCart() {
        console.log('=== Shopping Cart ===');
        this.items.forEach(item => {
            console.log(`${item.name} x${item.quantity} - $${item.price}`);
        });
        console.log(`Total: $${this.getTotal()}`);
        console.log('=====================');
    }
}

// Example usage
const cart = new ShoppingCart();

// Products add karna
cart.addItem({ id: 1, name: 'Laptop', price: 999 });
cart.addItem({ id: 2, name: 'Mouse', price: 25 });
cart.addItem({ id: 1, name: 'Laptop', price: 999 }); // Same item, quantity increase hogi

// Display cart
cart.displayCart();

// Update quantity
cart.updateQuantity(2, 3);

// Remove item
// cart.removeItem(1);

// Clear cart
// cart.clearCart();

// ============================================
// 11. API CALL WITH RETRY LOGIC
// ============================================

async function fetchWithRetry(url, retries = 3) {
    for (let i = 0; i < retries; i++) {
        try {
            const response = await fetch(url);
            
            if (response.ok) {
                return await response.json();
            }
            
            throw new Error(`Attempt ${i + 1} failed: ${response.status}`);
            
        } catch (error) {
            console.log(`Retry ${i + 1}/${retries}: ${error.message}`);
            
            if (i === retries - 1) {
                throw new Error('All retry attempts failed');
            }
            
            // Wait before retry (exponential backoff)
            await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, i)));
        }
    }
}

// fetchWithRetry('https://jsonplaceholder.typicode.com/posts/1');

// ============================================
// SUMMARY
// ============================================
/*
LocalStorage:
- Permanent storage
- setItem(key, value), getItem(key), removeItem(key), clear()
- Sirf strings save hote hain, objects ke liye JSON.stringify/parse use karein

SessionStorage:
- Temporary storage (tab band hone par clear)
- Same methods as LocalStorage

Cookies:
- Small data, server ko bheja ja sakta hai
- document.cookie se access
- Expiration date set kar sakte hain

Fetch API:
- GET: Data lana
- POST: Naya data bhejna
- PUT/PATCH: Data update karna
- DELETE: Data delete karna
- Always use try/catch for error handling
- Async/await modern aur clean code deta hai

Best Practices:
1. Sensitive data cookies mein encrypt karein
2. Large data localStorage mein na rakhein (5MB limit)
3. API calls mein proper error handling karein
4. Loading states show karein during fetch
5. Retry logic implement karein for critical operations
*/

console.log('Module 12 Complete! Ab exercises try karein.');
