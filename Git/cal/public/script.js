  // Handle registration
document.getElementById('register-form').addEventListener('submit', async (e) => {
  e.preventDefault()
  const username = e.target.username.value;
  const password = e.target.password.value;

  const response = await fetch('/register', {
      method: 'POST',
      headers: {
          'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password })
  });

  const message = await response.text();
  alert(message);
});

// Handle login
document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault()
  const username = e.target.username.value;
  const password = e.target.password.value;

  const response = await fetch('/login', {
      method: 'POST',
      headers: {
          'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password })
  });

  if (response.ok) {
    console.log('response ok');
    openNewPage();
  }

  const message = await response.text();
  alert(message);
});

function openNewPage() {
  window.location.href = 'newPage.html';
}