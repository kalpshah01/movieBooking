const express=require('express');
const { viewMovieController, addMovieController, editMovieController, updateMovieController, deleteMovieController } = require('../controllers/moviecontroller');
const moiveMulter = require('../middleware/moviemulter');
const route=express.Router();

route.get("/",(req,res)=>{
    res.render('home');
});
route.post("/add-movie", moiveMulter.single('poster')  ,addMovieController);
route.get("/edit-movie/:id",editMovieController)
route.post("/update-movie/:id",moiveMulter.single('poster'),updateMovieController);
route.get("/delete-movie/:id",deleteMovieController);
route.get("/view-movie", viewMovieController);

module.exports=route;