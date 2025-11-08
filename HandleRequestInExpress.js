// HandleRequestInExpress.js

const express = require('express');
const app = express();

const findUserById = (userid) => {
return {
userid: userid,
userDesc: "Description for User " + userid + "."
}
}

app.get('/' ,(req,res)=>{
    res.send('Hello World!');
})

app.get('/user/:userid',(req,res)=>{
    //accessing parameter from the request
    const userid = req.params.userid;

    //fetching user object
    const user = findUserById(userid);

    //sending user details as a response in JSON format
    res.json(user);
});

app.listen(3000, ()=> {
    console.log("Server running on port 3000")
})