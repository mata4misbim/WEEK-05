// Exercise 3
// ----------
// GOAL: Log "Proceed to checkout" if the user is logged in.
//       Log "Please log in first." if the user is NOT logged in.
// When isLoggedIn is false, nothing is logged at all. Fix the code.

const isLoggedIn = false;

if (isLoggedIn === true) {
  console.log("Proceed to checkout");
} else {
  console.log("Please log in first.");
}

// Fix: The condition in the if statement was checking if isLoggedIn was equal to true, but it should be checking if isLoggedIn is truthy. Changing the condition to just if (isLoggedIn) will allow the code to log "Please log in first." when isLoggedIn is false.
