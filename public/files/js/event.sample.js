// 1. Create the event
const myEvent = new Event('build', {
  bubbles: true,    // Allows the event to bubble up through the DOM (default: false)
  cancelable: true, // Allows event.preventDefault() to cancel it (default: false)
  composed: false   // Allows the event to cross Shadow DOM boundaries (default: false)
});

// 2. Listen for the event
const element = document.querySelector('#myElement');
element.addEventListener('build', (e) => {
  console.log('Build event triggered!');
});

// 3. Dispatch (trigger) the event
element.dispatchEvent(myEvent);




/* ================================================ */
// Create a custom event with data
const userLoginEvent = new CustomEvent('userLogin', {
  detail: { username: 'alex', role: 'admin' },
  bubbles: true
});

// Listen and access the data via e.detail
document.addEventListener('userLogin', (e) => {
  console.log(`User logged in: ${e.detail.username}`);
});

// Dispatch the event
document.dispatchEvent(userLoginEvent);




/* ================================================ */

/* ================================================ */

/* ================================================ */
