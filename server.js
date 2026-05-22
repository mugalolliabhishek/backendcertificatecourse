const express = require("express");
const mongoose = require("mongoose");
const app = express();
require("dotenv").config();
const port=process.env.port

app.use(express.json());

mongoose.connect(process.env.mongo_url)
.then(() => {
  console.log("MongoDB connected");
  app.listen(port,()=>{
    console.log(`serveris running port number ${port}`);
  })
})
.catch((e) => {
  console.log("MongoDB error", e);
});
app.get("/hello",(req,res)=>{
    console.log("getting api is working")
    res.send("hello it working")
})

