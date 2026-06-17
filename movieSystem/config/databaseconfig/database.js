const mongoose=require('mongoose');

const db=()=>{
    mongoose.connect("mongodb://127.0.0.1:27017/moiveData").then(()=>{
console.log("Database connetced");
    }).catch((err)=>{
console.log("Database error",err);
    })
}

module.exports=db;