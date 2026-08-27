// Task 3: Methods referred to in the Node.js timers documentation:
// setInterval() and clearInterval()

let seconds = 3;
console.log(`Countdown starts at ${seconds}`);

const intervalId = setInterval(() => {
  seconds--;
  console.log(seconds);
  if (seconds === 0) {
    clearInterval(intervalId);
    console.log("Countdown completed");
  }
}, 1000);

// Expected output (one line per second):
// Countdown starts at 3
// 2
// 1
// 0
// Countdown completed
