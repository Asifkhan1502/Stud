const express=require("express");
const app=express();
const db=require("./db");
const bodyParser=require("body-parser")

const cors=require('cors');
const PORT= 5000;
app.use(cors());
app.use(express.json());
//api
app.get("/getAllStudent",(req,res)=>{


    const sql="select * from student";
db.query(sql,(err,result)=>{


    if (err){
        return res.status(500).json({message:"not get data"});

    }
    return res.status(200).json({message:"get data",result});
});
});

app.post("/CreateStudent",(req,res)=>{
const sql="insert into student (name,email,course) values(?,?,?)";
    const {name,email,course}=req.body;

db.query(sql,[name,email,course],(err,result)=>{


    if (err){
        return res.status(500).json({message:"not get data"});

    }
    return res.status(200).json({message:"inserted  data",name,email,course});
});
});

app.put("/updateStudent/:id",(req,res)=>{
const sql="update student set name=?,email=?,course=? where id=?";
const { id }=req.params;
    const {name,email,course}=req.body;


db.query(sql,[name,email,course,id],(err,result)=>{


    if (err){
        return res.status(500).json({message:"not  update data"});                                                                         

    }
    return res.status(200).json({message:"not get data", name, email, course});
});
});


app.delete("/deleteStudent/:id",(req,res)=>{
const sql="delete from student where id=?";
const{id}=req.params;
  


db.query(sql,[id],(err,result)=>{


    if (err){
        return res.status(500).json({message:"not  delete data"});

    }
    return res.status(200).json({message:"delete data",result});
});
});
app.listen(PORT,() =>{
    console.log("server running",PORT);
    
});

