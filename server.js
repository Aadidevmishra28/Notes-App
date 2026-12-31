import express from "express"

const app=express()
app.use(express.json())

const notes = []

app.post("/api/notes" , function(req,res){
    const data = req.body
    notes.push(data)

    res.status(201).json({
        "message" : "note created succesfully",
        "note" : data
    })
})

app.listen(5000 , ()=>{
    console.log("Server is running on port 5000")
})