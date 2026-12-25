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

app.patch('/notes/:id',(req,res)=>{
    const id=req.params.id;
    const newDescription=req.body.description;

    notes[ id ].description=newDescription;
    res.status(200).json({
        message:'notes updated successfully'
    })
})

app.delete('/notes/:id',(req,res)=>{
    const id=req.params.id;

    delete notes[id];
    res.status(200).json({
        notes:'notes deleted sucessfully'
    })
})

module.exports=app;