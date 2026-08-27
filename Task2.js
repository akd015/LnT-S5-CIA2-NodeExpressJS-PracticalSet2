// Task 2: V8 executes JavaScript while libuv manages the timer.
// Therefore, the event loop can keep accepting terminal input while
// the timer waits in the background.
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

setTimeout(() => {
  console.log("Background timer finished");
  rl.close();
}, 1000);

console.log("App can continue while the timer is running");
rl.question("Type a message before the timer ends: ", (message) => {
  console.log(`You typed: ${message}`);
});

// Sample expected output (when the user enters hello):
// App can continue while the timer is running
// Type a message before the timer ends: hello
// You typed: hello
// Background timer finished
