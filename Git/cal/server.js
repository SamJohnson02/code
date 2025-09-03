const express = require('express');
const path = require('path');
const { MongoClient } = require('mongodb'); // Import MongoDB client
const app = express();
const PORT = 3000;
//  lsof -i :3000
// kill -9 <PID>

// MongoDB URI and Client
const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);
let db, usersCollection;

// Connect to MongoDB
async function connectToMongoDB() {
    try {
        await client.connect();
        db = client.db('myDatabase'); // Replace 'myDatabase' with your DB name
        usersCollection = db.collection('users'); // Replace 'users' with your collection name
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("MongoDB connection failed:", error);
    }
}

// Middleware to parse JSON data
app.use(express.json());

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Endpoint to register a new user
app.post('/register', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).send('Username and password are required');
    }
    try {
        // Check for existing user in MongoDB
        const existingUser = await usersCollection.findOne({ username });
        if (existingUser) {
            return res.status(400).send('User already exists');
        }
        // Insert new user into MongoDB
        await usersCollection.insertOne({ username, password });
        res.send(`User ${username} registered!`);
    } catch (error) {
        console.error("Error registering user:", error);
        res.status(500).send('Internal Server Error');
    }
});

// Endpoint to log in a user
app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        // Find user in MongoDB
        const user = await usersCollection.findOne({ username, password });
        if (!user) {
            return res.status(401).send('Invalid credentials');
        }
        res.send('Login successful!');
    } catch (error) {
        console.error("Error logging in user:", error);
        res.status(500).send('Internal Server Error');
    }
});

// Start the server and connect to MongoDB
app.listen(PORT, async () => {
    await connectToMongoDB(); // Connect to MongoDB when server starts
    console.log(`Server is running on http://localhost:${PORT}`);
});