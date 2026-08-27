// Task 4: REPL test performed first:
// > const start = new Date("2026-08-27T10:00:00")
// > const end = new Date("2026-08-27T10:00:10")
// > (end - start) / 1000
// 10

// Working snippet moved into countdown.js:
const start = new Date("2026-08-27T10:00:00");
const end = new Date("2026-08-27T10:00:10");
const secondsRemaining = (end - start) / 1000;

console.log(`Seconds remaining: ${secondsRemaining}`);

// Expected output:
// Seconds remaining: 10
