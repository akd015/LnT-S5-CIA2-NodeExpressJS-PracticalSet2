// Task 13: Predicted output order before running:
// Synchronous
// Promise
// Timer
console.log("Synchronous");

setTimeout(() => console.log("Timer"), 0);

Promise.resolve().then(() => console.log("Promise"));

// Actual output:
// Synchronous
// Promise
// Timer
// Confirmation: The prediction was correct. Synchronous code ran first,
// the Promise microtask ran next, and the timer callback ran last.
