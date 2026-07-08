require("dotenv").config();
const express = require("express");
const dbConnection = require("./DbConnection");
const cors = require("cors");
const {ObjectId}=require("mongodb")

const app = express();

app.use(express.json()); 
app.use(cors());

app.post("/add-task", async (req, resp) => {

    const collection = await dbConnection();

    const result = await collection.insertOne(req.body);

    resp.send({
        message: "Task Added",
        result: result
    });

});


app.get("/tasks", async (req, resp) => {

    const collection = await dbConnection();

    const result = await collection.find().toArray();

    resp.send({
        success: true,
        result: result
    });

});
app.get("/task/:id", async (req, resp) => {

    const collection = await dbConnection();
    const id = req.params.id
    const result = await collection.findOne({_id:new ObjectId(id)});

    resp.send({
        success: true,
        result: result
    });

});

app.put("/update-task", async (req, resp) => {

    const collection = await dbConnection();
    const {_id ,...fields}= req.body;
    console.log(req.body);
    const update={$set:fields}
    const result = await collection.updateOne({ _id: new ObjectId(_id) }, update)
    resp.send({
        success: true,
        result: result
    });

});




app.delete("/delete/:id", async (req, resp) => {

    const collection = await dbConnection();
    const id=req.params.id
    const result = await collection.deleteOne({_id:new ObjectId(id)});

    resp.send({
        success: true,
        result: result
    });

});



app.listen(5000, () => {
    console.log("Server Running");
});