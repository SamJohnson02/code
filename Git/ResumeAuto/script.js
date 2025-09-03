let vals = {
  fullName: 'Samuel John Johnson',
  firstName: 'Samuel',
  middleName: 'John',
  middleInitial: 'J',
  lastName: 'Johnson',
  country: 'United States',
  address: '9530 10th St Ln N',
  city: 'Lake Elmo',
  county: 'Washington',
  zipCode: '55042',
  email: 'samuel.j.johnson@my.uwrf.edu',
  phoneNumber: '651-280-7273',
  password: 'Internship1234!'
};

let sleepy = () => {
  setTimeout(console.log('Sleeping'), 1000);
}

// Function to click the create account button
// step 1
async function clickCreateAccountButton() {
  let createAccountButton = document.querySelector('button[data-automation-id="createAccountLink"]');
  if (createAccountButton) {
    createAccountButton.click();
    sleepy();
  } else {
    console.log('create account button not found');
  }
}

// function to input create account details and submit
// step 2
async function enterCreateAccountDetails() {
  const createAccountEmailField = document.querySelector('input[data-automation-id="email"]');
  const createAccountPasswordField1 = document.querySelector('input[data-automation-id="password"]');
  const createAccountPasswordField2 = document.querySelector('input[data-automation-id="verifyPassword"]');
  const createAccountCheckBox = document.querySelector('input[data-automation-id="createAccountCheckbox"]');
  const createAccountSubmitButton = document.querySelector('div[data-automation-id="click_filter"]');

  if (createAccountEmailField && createAccountPasswordField1 && createAccountPasswordField2 && createAccountCheckBox && createAccountSubmitButton) {
    // Create an array of inputs and their corresponding values
    const inputs = [
      { field: createAccountEmailField, value: vals.email },
      { field: createAccountPasswordField1, value: vals.password },
      { field: createAccountPasswordField2, value: vals.password }
    ];

    // Loop through each input, set the value, and dispatch the input event
    for (const input of inputs) {
      input.field.value = input.value; // Set the value
      const inputEvent = new Event('input', { bubbles: true }); // Create the event
      input.field.dispatchEvent(inputEvent); // Dispatch the event
    }

    createAccountCheckBox.click();
    sleepy();
    createAccountSubmitButton.click();
  } else {
    console.log('account details not found');
  }
}

// funciton to enter my info
// step 3
async function enterPersonalInfo() {
  const legalFirstName = document.querySelector('input[data-automation-id="legalNameSection_firstName"]');
  const legalLastName = document.querySelector('input[data-automation-id="legalNameSection_lastName"]');

  const addressLine1 = document.querySelector('input[data-automation-id="addressSection_addressLine1"]');
  const city = document.querySelector('input[data-automation-id="addressSection_city"]');
  const postalCode = document.querySelector('input[data-automation-id="addressSection_postalCode"]');
  const county = document.querySelector('input[data-automation-id="addressSection_regionSubdivision1"]');

  if (legalFirstName && legalLastName && addressLine1 && city && postalCode && county) {

    const inputs = [
      { field: legalFirstName, value: vals.firstName },
      { field: legalLastName, value: vals.lastName },
      { field: addressLine1, value: vals.address },
      { field: city, value: vals.city },
      { field: postalCode, value: vals.zipCode },
      { field: county, value: vals.county },
    ];

    // Loop through each input, set the value, and dispatch the input event
    for (const input of inputs) {
      input.field.value = input.value; // Set the value
      const inputEvent = new Event('input', { bubbles: true }); // Create the event
      input.field.dispatchEvent(inputEvent); // Dispatch the event
    }

  } else {
    console.log('Personal info sections not found');
  }
}




// Start
document.addEventListener('keydown', function(event) {
  if (event.key === '1') {
    clickCreateAccountButton();
  }
});

document.addEventListener('keydown', function(event) {
  if (event.key === '2') {
    enterCreateAccountDetails();
  }
});

document.addEventListener('keydown', function(event) {
  if (event.key === '3') {
    enterPersonalInfo();
  }
});