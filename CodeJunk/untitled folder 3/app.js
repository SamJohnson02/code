// Get the dropdown button and dropdown content
var dropdown = document.querySelector('.dropdown');
var dropdownContent = document.querySelector('.dropdown-content');

// Add a click event listener to the dropdown button
dropdown.addEventListener('click', function() {
  // Toggle the dropdown content visibility
  dropdownContent.classList.toggle('show');
});

// Get all buttons inside the dropdown
var buttons = document.querySelectorAll('.btn');

// Add a click event listener to each button
buttons.forEach(function(button) {
  button.addEventListener('click', function() {
    // Do something when a button is clicked
    alert('Button ' + button.innerText + ' clicked');
  });
});
