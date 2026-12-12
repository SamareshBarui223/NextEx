import express from "express"
import dotenv from "dotenv"
import connectDB from "./db/database.js"

const app =  express()
dotenv.config()

connectDB()




const port = process.env.port || 3000

app.get('/',(req, res)=>{
    res.send("hello world")
})

app.listen(port, ()=>{
    console.log(`Server listen at port ${port}`)
})