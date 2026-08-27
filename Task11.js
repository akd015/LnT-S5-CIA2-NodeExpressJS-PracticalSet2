// Task 11: Promise with async/await and try/catch
function checkTimeLeftPromise(seconds) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (seconds < 0) reject(new Error("Duration cannot be negative"));
      else resolve(seconds);
    }, 500);
  });
}

async function runCountdownAsync(seconds) {
  try {
    const timeLeft = await checkTimeLeftPromise(seconds);
    console.log(`Time left: ${timeLeft} seconds`);
  } catch (error) {
    console.log(`Error: ${error.message}`);
  }
}

runCountdownAsync(-2);

// Expected output:
// Error: Duration cannot be negative
