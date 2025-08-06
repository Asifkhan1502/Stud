const db=require('mysql2');
const con=db.createConnection({
    user:"root",
    password:"cdacacts",
    host:"localhost",
    port:3306,
    database:"studentdb"

});
con.connect((err)=>{
    if(err){
        return console.log("not connected to mysql");
        
    }
    return console.log("connected to mysql");
    
});
module.exports=con; 