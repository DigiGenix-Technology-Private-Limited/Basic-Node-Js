const express= require('express');
const app=express();
app.use(express.json());

app.get("/",(req,res)=>{
res.send("Get Method Using Get he Data");
})

app.get("/example",(req,res)=>{
res.send({
    "status":200,
    'message':"Get The Data"
});
})

app.post("/",(req,res)=>{
    const{name,mobile}=req.body
res.send({
    "status":201,
    "name":name,
    "mobile":mobile,
    "message":"created Succesfully"
});
})
app.delete("/",(req,res)=>{
res.send({
    "status":203,
    "messages":"recored Deletd Successfully"
});
})
app.put("/",(req,res)=>{
    const {name,mobile}=req.body
res.send({
    "status":201,
    "name":name,
    "mobie":mobile,
    "message":"Update successfully"
});
})
app.patch("/",(req,res)=>{
  const {name,mobile}=req.body
res.send({
    "status":201,
    "name":name,
    "mobie":mobile,
    "message":"Update successfully"
});
})

app.listen(3000,()=>{
    console.log("Server Stated");
    
})