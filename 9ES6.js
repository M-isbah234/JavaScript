// 9. ES6 Features (ECMAScript)

// 1. let & const: block-scoped variables (use const by default, let if value changes)
let count = 1;          // can be reassigned later
const app = "Notes";    // cannot be reassigned

// 2. Arrow function: shorter function syntax (no own `this`)
const add = (a, b) => a + b; // implicitly returns a + b

// 3. Template literal: embed variables inside backticks (` `) using ${}
const name = "Isbah";
console.log(`Hi ${name}`); // outputs: Hi Isbah

// 4. Destructuring: unpack values from objects or arrays into variables
const { city } = { city: "Karachi" }; // grabs the `city` property
const [first] = [10, 20];             // grabs index 0 (10)

// 5. Default parameters: fallback value when an argument is omitted
function greet(user = "guest") {
  return `Hello ${user}`; // uses "guest" if no argument is passed
}

// 6. Spread & rest: `...` expands items into a new list, or collects extra args
const copy = [...[1, 2], 3];                   // [1, 2, 3] (spread)
const sum = (...nums) => nums.reduce((a, b) => a + b, 0); // collects args into array (rest)

// 7. Modules: share code between files instead of one giant script
// export const tax = 0.1;         // make `tax` available to other files
// import { tax } from "./tax.js"; // bring `tax` into this file

// 8. Promises & class: async result placeholder + cleaner object blueprint
const wait = new Promise((res) => res("Done")); // resolves with "Done"
class User {
  constructor(n) {
    this.name = n; // runs when you do `new User("Isbah")`
  }
}