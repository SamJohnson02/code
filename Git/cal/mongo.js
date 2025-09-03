const { MongoClient } = require('mongodb');

// Replace with your MongoDB connection string
const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function run() {
    try {
        // Connect to the MongoDB server
        await client.connect();

        // Specify the database and collection you want to work with
        const database = client.db('myDatabase');
        const collection = database.collection('myCollection');

        // Example: Insert a document
        const result = await collection.insertOne({ name: "John", age: 30 });
        console.log(`New document inserted with id: ${result.insertedId}`);
    } catch (err) {
        console.error(err);
    } finally {
        // Ensure the client is closed after operations are complete
        await client.close();
    }
}

run().catch(console.dir);
