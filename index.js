const express = require("express");
const { connectToMongoDB } = require("./connect");
const urlRoute = require("./routes/url");
const app = express();

const PORT = 8001;

app.use(express.json());

connectToMongoDB("mongodb://localhost:27017/short-url");

app.use("/url", urlRoute);

app.listen(PORT, ()=> console.log(`Server Started at, ${PORT}`));