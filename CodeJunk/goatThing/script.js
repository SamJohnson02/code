var image1 = document.getElementById('goat1');
var image2 = document.getElementById('goat2');
var image3 = document.getElementById('goat3');

var displayText1 = document.getElementById('displayText1');
var displayText2 = document.getElementById('displayText2');
var displayText3 = document.getElementById('displayText3');

image1.addEventListener('click', function() {
  if (image1.classList.contains('clicked')) {
    image1.classList.remove('clicked');
    displayText1.style.display = 'none';
  } else {
    image1.classList.add('clicked');
    displayText1.style.display = 'block';
  }
});

image2.addEventListener('click', function() {
    if (image2.classList.contains('clicked')) {
        image2.classList.remove('clicked');
        displayText2.style.display = 'none';
      } else {
        image2.classList.add('clicked');
        displayText2.style.display = 'block';
      }
});

image3.addEventListener('click', function() {
  if (image3.classList.contains('clicked')) {
    image3.classList.remove('clicked');
    displayText3.style.display = 'none';
  } else {
    image3.classList.add('clicked');
    displayText3.style.display = 'block';
  }
});

function saveString() {
    var input = document.getElementById("stringInput");
    var string = input.value;
  
    var resultContainer = document.getElementById("resultContainer");
    resultContainer.textContent = "Entered String: " + string;
  
    // Use the string in your function or perform any other operations
    // For example, you can convert the string to uppercase and display the result:
    var result = string.toUpperCase();
    console.log("Result: " + result);
  }