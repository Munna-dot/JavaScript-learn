// ============================================================
// Module 13: Modern JavaScript Tools & Modules - Exercises
// Roman Urdu Practical Tasks
// ============================================================

console.log("=== Module 13 Exercises ===\n");

// -------------------------------------------------------------
// Exercise 1: Create and Export Utility Functions
// Task: Ek nayi file 'mathUtils.js' ka structure banayein (comment mein) 
// jisme add, subtract, multiply functions hon aur unhein export karein.
// -------------------------------------------------------------
console.log("--- Exercise 1: Module Creation ---");

/*
// File: mathUtils.js
export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}

export function multiply(a, b) {
    return a * b;
}

// Ab isse dusri file mein import karke use karein:
import { add, subtract, multiply } from './mathUtils.js';

console.log(add(5, 3)); // 8
console.log(subtract(10, 4)); // 6
console.log(multiply(2, 7)); // 14
*/

// -------------------------------------------------------------
// Exercise 2: Named vs Default Exports
// Task: Ek class 'User' banayein aur usse default export karein.
// Saath hi ek constant 'VERSION' named export karein.
// -------------------------------------------------------------
console.log("\n--- Exercise 2: Default vs Named Exports ---");

/*
// File: userModule.js
class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    greet() {
        return `Hello, I am ${this.name}`;
    }
}

export const VERSION = '1.0.0';
export default User;

// Import kaise karenge?
import User, { VERSION } from './userModule.js';

const user = new User('Ali', 'ali@example.com');
console.log(user.greet()); // Hello, I am Ali
console.log(VERSION); // 1.0.0
*/

// -------------------------------------------------------------
// Exercise 3: NPM Project Initialization
// Task: Terminal commands likhein (comments mein) jo:
// 1. Naya project init karein
// 2. 'axios' package install karein
// 3. 'jest' ko dev dependency mein install karein
// -------------------------------------------------------------
console.log("\n--- Exercise 3: NPM Commands ---");

/*
// Terminal mein ye commands chalayein:

// 1. Project initialize karna
npm init -y

// 2. Axios install karna (production dependency)
npm install axios

// 3. Jest install karna (development dependency)
npm install --save-dev jest

// Check karne ke liye package.json dekhein:
// dependencies mein 'axios' hoga
// devDependencies mein 'jest' hoga
*/

// -------------------------------------------------------------
// Exercise 4: Custom Scripts in package.json
// Task: package.json ke 'scripts' section mein ye scripts add karein:
// - "start": "node index.js"
// - "dev": "nodemon index.js"
// - "test": "jest --coverage"
// - "build": "webpack --mode production"
// -------------------------------------------------------------
console.log("\n--- Exercise 4: NPM Scripts ---");

/*
// package.json file ka scripts section aisa dikhega:
{
  "name": "mera-app",
  "version": "1.0.0",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "test": "jest --coverage",
    "build": "webpack --mode production"
  },
  "dependencies": {},
  "devDependencies": {}
}

// Run kaise karein?
// npm run start   -> node index.js chalega
// npm run dev     -> nodemon index.js chalega (auto-restart)
// npm run test    -> Jest tests coverage ke sath chalega
// npm run build   -> Webpack production build banayega
*/

// -------------------------------------------------------------
// Exercise 5: Babel Configuration
// Task: .babelrc file ka content likhein jo ES6+ code ko ES5 mein convert kare.
// -------------------------------------------------------------
console.log("\n--- Exercise 5: Babel Config ---");

/*
// File: .babelrc
{
  "presets": [
    ["@babel/preset-env", {
      "targets": {
        "browsers": ["> 1%", "last 2 versions", "ie >= 11"]
      },
      "useBuiltIns": "usage",
      "corejs": 3
    }]
  ]
}

// Explanation:
// - "@babel/preset-env": Smart preset jo zaroori transformations decide karta hai.
// - "targets": Humne specify kiya hai ki code kin browsers mein chalna chahiye.
// - "useBuiltIns": "usage": Sirf wahi polyfills include honge jo code mein use hue hain.
*/

// -------------------------------------------------------------
// Exercise 6: Basic Webpack Configuration
// Task: webpack.config.js file banayein jisme entry, output, aur CSS loader ho.
// -------------------------------------------------------------
console.log("\n--- Exercise 6: Webpack Config ---");

const path = require('path');

/*
// File: webpack.config.js
const path = require('path');

module.exports = {
  mode: 'development', // 'production' ya 'development'
  entry: './src/index.js', // Entry point
  
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true // Purani files delete kar do
  },
  
  module: {
    rules: [
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      },
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: 'babel-loader'
      }
    ]
  },
  
  plugins: [
    // Yahan plugins ayenge
  ]
};
*/

// -------------------------------------------------------------
// Exercise 7: Vite Project Setup Steps
// Task: Steps likhein (comments mein) Vite project create karne ke liye.
// -------------------------------------------------------------
console.log("\n--- Exercise 7: Vite Setup ---");

/*
// Terminal commands:

// 1. Naya Vite project banana (Vanilla JS template ke sath)
npm create vite@latest my-vite-app -- --template vanilla

// 2. Folder mein jana
cd my-vite-app

// 3. Dependencies install karna
npm install

// 4. Development server start karna
npm run dev

// 5. Production build banana
npm run build

// 6. Preview production build
npm run preview
*/

// -------------------------------------------------------------
// Exercise 8: ESLint Rule Configuration
// Task: .eslintrc.json file banayein jo:
// - Semi-colons zaroori kare
// - Double quotes force kare
// - Unused variables par error de
// -------------------------------------------------------------
console.log("\n--- Exercise 8: ESLint Config ---");

/*
// File: .eslintrc.json
{
  "env": {
    "browser": true,
    "es2021": true,
    "node": true
  },
  "extends": "eslint:recommended",
  "parserOptions": {
    "ecmaVersion": "latest",
    "sourceType": "module"
  },
  "rules": {
    "semi": ["error", "always"],       // Semicolon zaroori hai
    "quotes": ["error", "double"],     // Double quotes hi use honge
    "no-unused-vars": "error",         // Unused variables error hain
    "no-console": "warn",              // console.log sirf warning dega
    "indent": ["error", 2]             // 2 spaces indentation
  }
}
*/

// -------------------------------------------------------------
// Exercise 9: Prettier Formatting Rules
// Task: .prettierrc file banayein jo code ko consistent format kare.
// -------------------------------------------------------------
console.log("\n--- Exercise 9: Prettier Config ---");

/*
// File: .prettierrc
{
  "semi": true,           // Semicolon add karo
  "singleQuote": false,   // Double quotes use karo
  "tabWidth": 2,          // 2 spaces for indentation
  "trailingComma": "es5", // ES5 mein jahan valid ho wahan comma lagao
  "printWidth": 80,       // Line 80 characters ke baad tod do
  "bracketSpacing": true, // Objects mein spaces: { key: value }
  "arrowParens": "always" // Arrow functions mein parentheses: (x) => x
}

// VS Code Settings (.vscode/settings.json):
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode"
}
*/

// -------------------------------------------------------------
// Exercise 10: Mini Project - Complete Setup
// Task: Ek chota project structure design karein jisme:
// - ES6 Modules (import/export)
// - NPM packages (lodash)
// - Webpack config
// - ESLint/Prettier setup
// shamil hon.
// -------------------------------------------------------------
console.log("\n--- Exercise 10: Mini Project Structure ---");

/*
// Project Folder Structure:
my-mini-project/
├── src/
│   ├── index.js          // Entry point
│   ├── utils.js          // Helper functions (export)
│   ├── components/
│   │   └── header.js     // Component (export default)
│   └── styles/
│       └── main.css      // Styles
├── dist/                 // Build output (auto-generated)
├── .babelrc              // Babel config
├── .eslintrc.json        // ESLint config
├── .prettierrc           // Prettier config
├── .gitignore            // Git ignore rules
├── package.json          // NPM config
└── webpack.config.js     // Webpack config

// package.json content:
{
  "name": "mini-project",
  "version": "1.0.0",
  "scripts": {
    "dev": "webpack serve --mode development --open",
    "build": "webpack --mode production"
  },
  "dependencies": {
    "lodash": "^4.17.21"
  },
  "devDependencies": {
    "@babel/core": "^7.23.0",
    "@babel/preset-env": "^7.23.0",
    "babel-loader": "^9.1.3",
    "css-loader": "^6.8.1",
    "eslint": "^8.54.0",
    "prettier": "^3.1.0",
    "style-loader": "^3.3.3",
    "webpack": "^5.89.0",
    "webpack-cli": "^5.1.4",
    "webpack-dev-server": "^4.15.1"
  }
}

// src/utils.js example:
import _ from 'lodash';

export function capitalizeWords(str) {
    return _.capitalize(str);
}

export function formatDate(date) {
    return _.now(); // Example usage
}

// src/index.js example:
import { capitalizeWords } from './utils.js';
import Header from './components/header.js';
import './styles/main.css';

console.log(capitalizeWords('hello world'));

const header = new Header();
header.render();

console.log("=== All Exercises Completed ===");
*/

// Bonus Challenge:
// Apne project mein 'dotenv' setup karein aur API keys ko .env file mein store karein.
// Phir code mein process.env.API_KEY se access karein.
