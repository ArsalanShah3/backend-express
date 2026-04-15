const express = require('express')
require('dotenv').config()
const app = express()
const port = 3200
const user = {
  "name": "Ali",
  "email": "ali@gmail.com",
  "password": "123456"
}

app.get("/",(req , res) =>{
 res.send("hello World")
})
app.get("/login",(req , res) =>{
 res.send("Welcome to login")
})
app.get("/profile",(req , res) =>{
 res.send("Welcome to Profile")
})
app.get("/user",(req , res) =>{
 res.json(user)
})

app.listen(process.env.Port, () =>{
    console.log(" app run on " , {port})
}) 