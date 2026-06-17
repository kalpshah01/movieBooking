const mongoose=require('mongoose');

const schema=mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
        
    },
    releaseDate:{
        type:Date,
        required:true
    },
    poster:{
        type:String,
        required:true
    }
})

const movieModule=mongoose.model('movie',schema);

module.exports=movieModule;