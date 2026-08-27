// Task 10: Promise-based time check
function checkTimeLeftPromise(seconds) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (seconds < 0) reject(new Error("Invalid duration"));
      else resolve(seconds);
    }, 500);
  });
}

checkTimeLeftPromise(4)
  .then((timeLeft) => console.log(`Time left: ${timeLeft} seconds`))
  .catch((error) => console.log(error.message));

// Expected output:
// Time left: 4 seconds
