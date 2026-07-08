const { MongoClient } = require("mongodb");

const url = "mongodb://PAWAN_SANGER:pk64%409896@ac-lydypa1-shard-00-00.zc4kwlp.mongodb.net:27017,ac-lydypa1-shard-00-01.zc4kwlp.mongodb.net:27017,ac-lydypa1-shard-00-02.zc4kwlp.mongodb.net:27017/pawan's_database?ssl=true&replicaSet=atlas-pxp4c1-shard-0&authSource=admin&retryWrites=true&w=majority";

const client = new MongoClient(url);

const dbName = "ProjectMERN";
const collectionName = "To_Do_List";

async function dbConnection() {
    await client.connect();

    const db = client.db(dbName);

    return db.collection(collectionName);
}

module.exports = dbConnection;



