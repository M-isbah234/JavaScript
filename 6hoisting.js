/*
// NORMAL 
function greet() {  // 1. Function declaration: defined first, then called
  console.log("Hi!");
}
greet();

var a = 10;   // 2. var: declared and assigned first, then read
console.log(a);

let b = 20;    // 3. let: declared first, then read
console.log(b);

const c = 30;   // 4. const: declared first, then read
console.log(c); 
*/

//HOISTING
// 1. Function declaration: works before its definition
greetings();
function greetings() {
  console.log("Hi!");
}

// 2. var: registered as undefined before its line
console.log(d); // undefined
var d = 10;

console.log(e); // ReferenceError: Cannot access 'e' before initialization
let e = 20;

console.log(f); // ReferenceError: Cannot access 'f' before initialization
const f = 30;

