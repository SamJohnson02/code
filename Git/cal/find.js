const { MongoClient } = require('mongodb');

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function checkDB() {
    try {
        await client.connect();
        const database = client.db('myDatabase');
        const collection = database.collection('users');

        // Find all documents in the collection
        const documents = await collection.find({username: 'User'}).toArray();

        console.log("Documents in the collection:", documents);
    } catch (err) {
        console.error(err);
    } finally {
        await client.close();
    }
}

checkDB().catch(console.dir);
