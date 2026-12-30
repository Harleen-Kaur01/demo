import express from "express";

const app = express();
const PORT = 8002;


app.listen(PORT,()=>{
    console.log("listening");
});

app.get("/home",async (req,res)=>{
    res.json({"message": "Hello World"});
});

app.get("/sum/:a/:b",async (req,res)=>{
    const {a,b} = req.params;
    res.json({
        ans : sum(parseInt(a),parseInt(b))
    });
})