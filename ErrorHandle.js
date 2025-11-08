const express = require('express');
const app = express();

app.get("/room/:id", (req,res)=>{

    try{
        if(req.params.id<=0)
        {
            throw new Error("Invalid ID (must be > 0");
        }
        else if(isNaN(req.params.id)){
            throw new Error("Invaild ID (must be a number)");
        }
        else{
            res.status(200).send("Valid ID");
        }
    }

    catch(err){
        res.status(400).send(err.message);
    }

})

app.listen(3000, ()=> {
    console.log("Server running on port 3000")
})