require('dns').setServers(['8.8.8.8', '8.8.4.4'])
require("dotenv").config()
const UserRoutes = require('./Routes/UserRoutes.js')
const favoriteRoutes = require('./Routes/favoriteRoutes.js')
const connectDB = require("./Config/db.js")
const express = require("express")
const colors = require('colors');
const cors = require('cors');


connectDB()

const app=express()
app.use(cors());
app.use(express.json())
app.use("/api/users",UserRoutes) 
app.use("/api/favorites",favoriteRoutes)
const port=process.env.PORT || 5000
app.get("/",(req,res)=>{
    res.send("API IS RUNNING....")
})
app.listen(port,()=>{
    console.log(`server is UP and running on port ${port}`.yellow.bold)
})