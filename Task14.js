// Task 14: EventEmitter notification
const EventEmitter = require("events");
const countdownEmitter = new EventEmitter();

countdownEmitter.on("timeUp", () => {
  console.log("Notification: Time is up!");
});

let seconds = 3;
const intervalId = setInterval(() => {
  console.log(seconds);
  if (seconds === 0) {
    clearInterval(intervalId);
    countdownEmitter.emit("timeUp");
  } else {
    seconds--;
  }
}, 1000);

// Expected output:
// 3
// 2
// 1
// 0
// Notification: Time is up!
