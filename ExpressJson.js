const express = require('express');
const app = express();
// const app = express();

app.use(express.json());

app.post("/message", (req,res)=>{
    try{
        if(req.body == null){
            throw new Error("Body not provided");
        }
        else if(req.body.message == null){
            throw new Error("Message is empty");
        }
        else{
            res.status(200).send("Message received: " + req.body.message);
        }
        }
    catch(err){
        res.status(400).send("Error: " + err.message);
    }

});


app.listen(3000, ()=> {
    console.log("Server running on port 3000")
})