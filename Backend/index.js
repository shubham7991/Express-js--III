 const express= require("express");
// const { use } = require("react");
 const app=express();
 const port=8080;

 app.use(express.urlencoded({extended:true}));
 app.use(express.json());

app.get("/register",(req,res)=>{
    let {user,password}=req.query;
    res.send(`standard GET response.Welcome ${user}`);
});

app.post("/register", (req, res) => {
    console.log(req.body);  
    res.json({ message: "Data received", data: req.body });
});

 app.listen(port,()=>{
    console.log(`listening to port ${port}`);
    
 })