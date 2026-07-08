const { MongoClient } = require("mongodb");

const url = process.env.MONGODB_URI;

const client = new MongoClient(url);

const dbName = "ProjectMERN";
const collectionName = "To_Do_List";

async function dbConnection() {
    await client.connect();

    const db = client.db(dbName);

    return db.collection(collectionName);
}

module.exports = dbConnection;



