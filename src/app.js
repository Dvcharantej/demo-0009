const express=require('express');

const app=express();
app.use(express.json())

const notes=[];

app.post('/notes',(req,res)=>{
    const note=req.body;
    notes.push(note);
    res.status(201).json({
        message:"notes added sucessfully"
    })
})

app.get('/notes',(req,res)=>{
    res.status(200).json({
        message:'Notes fetched sucessfully',
        note:notes
    })
})

module.exports=app;