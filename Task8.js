// Task 8: Callback-based time check
function checkTimeLeftCallback(seconds, callback) {
  setTimeout(() => {
    if (seconds < 0) return callback(new Error("Invalid duration"), null);
    callback(null, seconds);
  }, 500);
}

checkTimeLeftCallback(5, (error, timeLeft) => {
  if (error) return console.log(error.message);
  console.log(`Time left: ${timeLeft} seconds`);
});

// Expected output:
// Time left: 5 seconds
