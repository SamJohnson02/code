async function fetchUsers() {
  const response = await fetch('/users');
  const users = await response.json();
  userTable.innerHTML = users.map(user => 
    <tr> 
      <td>${user.id}</td>
      <td>${user.name}</td>
      <td>${user.age}</td>
      <td>
        <button onclick="editUser(${user.id})">Edit</button>
        <button onclick="deleteUser(${user.id})">Delete</button>
      </td>
    </tr>
  ).join('');
}

async function saveUser(event) {
  event.preventDefault();
  const id = document.getElementById('userId').value;
  const name = document.getElementById('name').value;
  const age = parseInt(document.getElementById('age').value, 10);
  
  const method = id ? 'PUT' : 'POST';
  const url = id ? `/users/${id}` : '/users'

  const response = await fetch(url, 
  {method,
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({name, age})
  });
}