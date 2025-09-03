const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3001;

// Middleware
app.use(express.static('public'));
app.use(bodyParser.json());

let pokedex = [
  { id: 'bulbasaur', name: 'Bulbasaur', type: "Grass" },
  { id: 'charmander', name: 'Charmander', type: "Fire" },
  { id: 'squirtle', name: 'Squirtle', type: "Water" }
];

app.get('/', (req, res) => {
  res.send(`
  <h1>Welcome to the Pokemon trainer hub</h1>
  <p>Ready to catch em all?,</p>
  <img src="/images/pokeball.png alt="Pokeball" style="width: 150px">
  `);
});

app.get('/contact', (req, res) => {
  res.send(
    `<h1>Contact Us</h1>
    <p>Email us at: Example@mail.com</p>
    `);
});

app.get('/about', (req, res) => {
  res.send(
    `<h1>About Pokemon Trainer Hub</h1>
    <p>This helpe pokemon trainers</p>
    `);
});

app.get('/lol', (req, res) => {
  res.send(`
  <button id='button'>Click Here</button>
  `);
});

app.get('/pokedex', (req, res) => {
  const pokedexList = pokedex.map(
    pokemon => `
    <div style = "border: 1px solid black; padding: 10px; margin: 10px; text-align-center;">
    <h3>${pokemon.name};</h3>
    </div>
    `);
  res.send(
    pokedexList
  );
});

//404 error handler
app.use((req, res) => {
  res.status(404).send(
    `<h1>404 - route not found</h1>`
  )
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

