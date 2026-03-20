const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const Lead = require("./models/Lead");

const app = express();

app.use(cors());
app.use(bodyParser.json());

mongoose.connect("mongodb://127.0.0.1:27017/miniCRM")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.post("/addLead", async (req,res)=>{
    const lead = new Lead(req.body);
    await lead.save();
    res.send("Lead Added");
});

app.get("/leads", async (req,res)=>{
    const leads = await Lead.find();
    res.json(leads);
});

app.listen(5000, ()=>{
    console.log("Server running on port 5000");
});