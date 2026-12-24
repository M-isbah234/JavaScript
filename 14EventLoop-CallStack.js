// 14EventLoop-CallStack.js

console.log("Start");

// Asynchronous task (that deals in timings)
setTimeout(() => {
  console.log("Inside setTimeout");
}, 1000);

console.log("End");