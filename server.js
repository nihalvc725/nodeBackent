require('dotenv').config()

const express = require("express");
const router = require("./routes");
const connectDb = require("./db/connectDb");
const app = express();

app.use(express.json())

connectDb()

app.use(router)

app.listen(5000, function(){
    console.log("Server is running");
});
    
// localhost:5000/home/sample

// localhost:5000/new/add