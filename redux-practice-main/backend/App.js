const express= require('express');
const server=express();
require('./db/Connection');
 
const PORT=1234

const products = require("./Models/Model.js")
const data=require('./DEfault/Default.js')
data()
const cors=require('cors')
server.use(cors())
server.use(express.json())


server.get('/',(req,res)=>{
    res.send("hellow santosh")
})

server.get('/getsproducts',async(req,res)=>{
    try{
        const data=await products.find({})
        res.json(data)
    }
    catch(error){
        res.json(error)
    }   
    })

server.listen(PORT,()=>{
    console.log("server is running on port 1234")
})
