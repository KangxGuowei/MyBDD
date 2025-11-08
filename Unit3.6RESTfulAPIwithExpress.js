const express = require('express');
const app =express();
const port =3000;

app.use(express.json());

app.listen(port, ()=>{
    console.log(`Server listening on port ${port}`)
});


let items = [
    {id:1, name: "item1", price: 10},
    {id:2, name: "item2", price: 20},
    {id:3, name: "item3", price: 30},
    {id:4, name: "item4", price: 40},
    {id:5, name: "item5", price: 50}
];

app.get('/items', (req,res)=>{
    //Retrieve list of items from database
    res.json(items);
});

app.post('/items', (req,res)=>{
    //add new item to the list
    try{
        if(req.body.id==null || req.body==null || req.body.price==null){
            throw new Error("One or multiple info (id, name, price) not provided in body");
        }
        
            items.push(req.body);
            res.status(200).json({message: "Item created successfully"});
    }
    catch(err)
    {
        res.status(400).json({error:err.message});
    }
});

app.put('/items/:id', (req,res)=>{
    //update item in the list
    try{
        const item = items.find(i => i.id === parseInt(req.params.id));

        if(item == null){
            throw new Error("Item not found");
        }
        else if(req.body.name == null){
            throw new Error("Name not provided for update");
        }
        
        item.name = req.body.name;
        item.price = req.body.price;
        res.status(200).json({message: 'Item updated successfully'});

    }

    catch(err){
        res.status(400).send("Error: " + err,message);
    }
});

app.delete('/items/:id', (req,res)=> {
    //Remove item from the list
    try{
        const itemIndex = items.findIndex(i=> i.id === parseInt(req.params.id));
        console.log(itemIndex);
        if(itemIndex == null || itemIndex== -1){
            throw new Error("Item not found");
        }
        else if(req.body == null){
            throw new Error("Body not provided");
        }

        items.splice(itemIndex,1);
        res.json({message: 'Item deleted sucessfully'});
        }
    catch{
        res.status(400).send("Error: " + err.message);
    }
    }
);
