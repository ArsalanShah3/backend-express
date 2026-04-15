const express = require('express')
require('dotenv').config()
const app = express()
const port = 3200

app.get("/",(req , res) =>{
 res.send("hello World")
})
app.get("/login",(req , res) =>{
 res.send("Welcome to login")
})
app.get("/profile",(req , res) =>{
 res.send("Welcome to Profile")
})

app.listen(process.env.Port, () =>{
    console.log(" app run on " , {port})
}) 