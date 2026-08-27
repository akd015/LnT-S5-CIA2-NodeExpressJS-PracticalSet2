// Task 9: Countdown using interval and timeout
let remaining = 3;
console.log(remaining);

const intervalId = setInterval(() => {
  remaining--;
  console.log(remaining);
  if (remaining === 0) clearInterval(intervalId);
}, 1000);

setTimeout(() => {
  console.log("Time's up!");
}, remaining * 1000);

// Expected output:
// 3
// 2
// 1
// 0
// Time's up!
