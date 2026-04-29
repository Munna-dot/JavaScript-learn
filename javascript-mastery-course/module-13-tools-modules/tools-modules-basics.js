// ============================================================
// Module 13: Modern JavaScript Tools & Modules
// Roman Urdu Tutorial
// ============================================================

console.log("=== Module 13: Modern JavaScript Tools & Modules ===\n");

// -------------------------------------------------------------
// 1. ES6 Modules (Import/Export)
// -------------------------------------------------------------
console.log("--- 1. ES6 Modules ---");

// Named Export Example (ek file se multiple cheezein export karna)
// File: utils.js
/*
export const PI = 3.14159;
export function add(a, b) {
    return a + b;
}
export function subtract(a, b) {
    return a - b;
}
*/

// Default Export Example (ek file se ek main cheez export karna)
// File: calculator.js
/*
class Calculator {
    multiply(a, b) {
        return a * b;
    }
    divide(a, b) {
        if (b === 0) throw new Error("Zero se divide nahi kar sakte!");
        return a / b;
    }
}
export default Calculator;
*/

// Import karne ka tareeqa (dusri file mein)
// File: main.js
/*
import { PI, add, subtract } from './utils.js'; // Named imports
import Calculator from './calculator.js'; // Default import

console.log(PI); // 3.14159
console.log(add(5, 3)); // 8
const calc = new Calculator();
console.log(calc.multiply(4, 2)); // 8
*/

// Dynamic Import (jab zaroorat ho tab load karna - performance ke liye acha hai)
/*
async function loadModule() {
    const module = await import('./heavy-module.js');
    module.someFunction();
}
*/

// -------------------------------------------------------------
// 2. NPM (Node Package Manager)
// -------------------------------------------------------------
console.log("\n--- 2. NPM (Node Package Manager) ---");

// NPM kya hai?
// Yeh JavaScript packages ka manager hai. Isse hum dusron ke banaye hue code ko apne project mein use kar sakte hain.

// package.json kya hai?
// Yeh aapke project ki pehchan hai. Ismein project ka naam, version, dependencies (zaroori packages), aur scripts likhe hote hain.

// Common NPM Commands (Terminal mein chalane ke liye):
/*
// Naya project shuru karna
npm init -y  // "-y" flag automatically yes kar deta hai

// Package install karna (e.g., lodash)
npm install lodash
// ya short form:
npm i lodash

// Development dependency install karna (jo sirf development mein chahiye, production mein nahi)
npm install --save-dev nodemon
// ya short form:
npm i -D nodemon

// Sabhi packages install karna (jab project clone karte hain)
npm install

// Package update karna
npm update lodash

// Package uninstall karna
npm uninstall lodash

// Script run karna (package.json mein defined)
npm run start
npm run build
*/

// package.json example structure:
/*
{
  "name": "mera-project",
  "version": "1.0.0",
  "description": "Mera pehla JS project",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "build": "webpack --mode production",
    "test": "jest"
  },
  "dependencies": {
    "lodash": "^4.17.21",
    "axios": "^1.6.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.0",
    "webpack": "^5.89.0"
  }
}
*/

// Dependencies vs DevDependencies:
// - dependencies: Wo packages jo app run karne ke liye zaroori hain (e.g., React, Axios).
// - devDependencies: Wo packages jo sirf development/testing/building ke waqt chahiye hote hain (e.g., Webpack, ESLint, Jest).

// -------------------------------------------------------------
// 3. Babel (Transpiler)
// -------------------------------------------------------------
console.log("\n--- 3. Babel (Transpiler) ---");

// Babel kyun chahiye?
// Hum modern JavaScript (ES6, ES7, ES8+) likhte hain, lekin purane browsers (jaise Internet Explorer) usse samajh nahi paate.
// Babel hamare modern code ko purane JavaScript (ES5) mein convert (transpile) kar deta hai taake sab browsers mein chale.

// Babel Setup Steps:
/*
1. Install Babel packages:
   npm install --save-dev @babel/core @babel/cli @babel/preset-env

2. .babelrc file banana (project root mein):
   {
     "presets": ["@babel/preset-env"]
   }

3. Transpile command run karna:
   npx babel src --out-dir dist

   // Iska matlab: 'src' folder ke saare files ko transpile karke 'dist' folder mein daal do.
*/

// Example: Modern Code -> Babel -> Old Code
/*
// Input (Modern ES6):
const add = (a, b) => a + b;
const numbers = [1, 2, 3];
const doubled = numbers.map(n => n * 2);

// Output (Old ES5 after Babel):
"use strict";
var add = function add(a, b) {
  return a + b;
};
var numbers = [1, 2, 3];
var doubled = numbers.map(function (n) {
  return n * 2;
});
*/

// -------------------------------------------------------------
// 4. Webpack (Module Bundler)
// -------------------------------------------------------------
console.log("\n--- 4. Webpack (Module Bundler) ---");

// Webpack kya karta hai?
// Modern apps mein bohot saari JS, CSS, aur Image files hoti hain.
// Webpack in sabhi files ko lekar ek ya do final files (bundles) bana deta hai jo browser jaldi load kar sake.
// Yeh "Loaders" aur "Plugins" use karta hai.

// Basic Setup:
/*
1. Install Webpack:
   npm install --save-dev webpack webpack-cli

2. webpack.config.js file banana:
*/

const path = require('path'); // Node.js ka built-in module

// Fake config object for explanation
const webpackConfig = {
  mode: 'development', // 'production' ya 'development'
  entry: './src/index.js', // Entry point: Jahan se bundling shuru hogi
  output: {
    filename: 'bundle.js', // Final file ka naam
    path: path.resolve(__dirname, 'dist') // Kahan save hogi
  },
  module: {
    rules: [
      {
        test: /\.css$/, // Agar .css file mile
        use: ['style-loader', 'css-loader'] // Toh in loaders se guzaro
      },
      {
        test: /\.js$/, // Agar .js file mile
        exclude: /node_modules/, // node_modules ko ignore karo
        use: 'babel-loader' // Babel se transpile karo
      },
      {
        test: /\.(png|jpg|gif)$/, // Images ke liye
        type: 'asset/resource' // Unhein copy karke path return karo
      }
    ]
  },
  plugins: [
    // Plugins extra kaam karte hain (e.g., HTML file generate karna)
    // new HtmlWebpackPlugin({ template: './src/index.html' })
  ]
};

/*
3. Run Webpack:
   npx webpack
   // Ya watch mode mein (changes detect karke auto rebuild):
   npx webpack --watch
*/

// -------------------------------------------------------------
// 5. Vite (Modern Build Tool)
// -------------------------------------------------------------
console.log("\n--- 5. Vite (Modern Build Tool) ---");

// Vite kyun?
// Webpack powerful hai lekin bada projects mein slow ho sakta hai kyunki woh shuru mein sab kuch bundle karta hai.
// Vite "Native ES Modules" use karta hai, isliye yeh bohot tez hai.
// Development server seconds mein start ho jata hai.

// Vite Setup:
/*
1. Project create karna:
   npm create vite@latest my-app
   // Phir framework select karein (React, Vue, Vanilla JS)

2. Install dependencies:
   cd my-app
   npm install

3. Run development server:
   npm run dev

4. Build for production:
   npm run build
*/

// Vite vs Webpack:
// - Webpack: Bundle first, then serve (Slow start).
// - Vite: Serve first, bundle on demand (Instant start).

// -------------------------------------------------------------
// 6. Linting & Formatting (ESLint & Prettier)
// -------------------------------------------------------------
console.log("\n--- 6. Linting & Formatting ---");

// ESLint (Code Quality):
// Yeh aapke code mein galtiyan, potential bugs, aur best practices ke violations dhundta hai.
// Example: Unused variables, missing semicolons, wrong indentation.

// Prettier (Code Formatting):
// Yeh aapke code ko automatically format karta hai taake woh saaf-suthra dikhe.
// Consistent indentation, quotes, spacing wagera set karta hai.

// Setup:
/*
1. Install ESLint:
   npm install --save-dev eslint
   npx eslint --init  // Configuration wizard

2. Install Prettier:
   npm install --save-dev prettier

3. .prettierrc file (Formatting rules):
   {
     "semi": true,       // Semicolon zaroori hai
     "singleQuote": true, // Single quotes use honge
     "tabWidth": 2,      // 2 spaces indentation
     "trailingComma": "es5" // Objects/Arrays mein last comma
   }

4. VS Code Extensions:
   "ESLint" aur "Prettier - Code formatter" install karein.
   Settings mein "Format On Save" enable karein.
*/

// -------------------------------------------------------------
// 7. Environment Variables (.env)
// -------------------------------------------------------------
console.log("\n--- 7. Environment Variables ---");

// API Keys aur sensitive data ko code mein direct nahi likhna chahiye.
// Iske liye .env files use hoti hain.

// Setup:
/*
1. Install dotenv (Node.js ke liye):
   npm install dotenv

2. .env file banana (Root folder mein):
   API_KEY=abc123xyz
   DB_HOST=localhost
   PORT=3000

3. .gitignore mein .env add karna (Zaroori! Taake GitHub par upload na ho):
   .env

4. Access karna code mein:
   require('dotenv').config();
   const apiKey = process.env.API_KEY;
   const port = process.env.PORT;
*/

// Browser (Vite/Webpack) mein:
// Variable ka naam specific prefix se shuru hona chahiye.
// Vite: import.meta.env.VITE_API_KEY
// .env file: VITE_API_KEY=abc123

// Webpack (process.env):
// process.env.REACT_APP_API_KEY (Create React App style)

console.log("\n=== Module 13 Complete ===");
console.log("Next: Practice exercises in the exercises folder.");
