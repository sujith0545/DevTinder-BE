const express = require("express");

const app = express();

// app.use(function(req,res){
//     res.send("hellow world")
// })

app.use('/test',(req,res)=>{
    res.send("test")
})

app.use('/hello',(req,res)=>{
    res.send("test,hello,hello")
})
app.use('/sujith',(req,res)=>{
    res.send("sujith")
})
app.listen(7900,()=>{
    console.log("listining on 7900")
})