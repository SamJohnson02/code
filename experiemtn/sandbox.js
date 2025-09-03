// fetch

fetch('todos/1.json').then((response) => {
  console.log('response: ', response);
  return response.json();
}).then(data => {
  console.log(data);
}).catch((err) => {
  console.log('rejected: ', err);
});