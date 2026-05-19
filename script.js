// Google Sheets Integration
const scriptURL = 'https://script.google.com/macros/s/AKfycbyp6YhP1Wm9ogjJIBrLVt74r7iqiDa9KWYlzXInlt02-geS-jOkTa8_mYV7RfBdC1KlsQ/exec';
const form = document.forms['food-donation'];

form.addEventListener('submit', e => {
  e.preventDefault();
  fetch(scriptURL, { method: 'POST', body: new FormData(form)})
   .then(response => {
  alert("Thank you! Your food donation has been recorded.");
  form.reset();  // <-- this clears all form fields
})
    .catch(error => alert("Error! Please try again."));
});