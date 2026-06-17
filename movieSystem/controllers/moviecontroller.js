const express=require('express');

const fs=require('fs');
//const movieModule = require('../model/moviemodel');
// Correct
const movieModule = require('../model/moviemodel');

const viewMovieController = async (req,res) => {
    try {

        const movies = await movieModule.find();

        res.render("viewmovie", { movies });

    } catch(err) {
        console.log(err);
    }
}
const addMovieController=async(req,res)=>{
    try{

        console.log("movie data is",req.body);
        const movie=movieModule({
            title:req.body.movietitle,
            price:req.body.price,
            releaseDate:req.body.releaseDate,
            poster:req.file.filename
        })
      await movie.save();
      console.log(movie);
      console.log("movie added succesfully");
      res.redirect("/view-movie");

    }
    catch(err){
        console.log("err",err);
    }

}

const editMovieController=async(req,res)=>{
    try{

        const {id}=req.params;
        console.log("id",id);
        
        const movie=await movieModule.findById(id);
        if(!movie){
            res.redirect("/view-movie");
        }
        else{
            res.render("editmovie",{movie});
        }
    }
    catch(err){
        console.log("err in edit",err);
        res.render('');
    }
}

const updateMovieController=async(req,res)=>{
    try{

            let movie = await movieModule.findById(req.params.id);

         if (req.file && movie.poster) {
    fs.unlink('./uploads/' + movie.poster,(err)=>{
        if(!err)
        console.log("delete successfully");
    });


                await movieModule.findByIdAndUpdate(req.params.id, {
                    ...req.body,
                    poster: req.file.filename
                });

            } else {

                await movieModule.findByIdAndUpdate(req.params.id, {
                    ...req.body,
                    poster: movie.poster
                });

            }

            res.redirect('/view-movie');
    } catch(err){
console.log("errr in update",err);
    }
}

const deleteMovieController=async(req,res)=>{
    try {

        let movie = await movieModule.findById(req.params.id);

        if (movie.poster) {
            fs.unlink('./uploads/' + movie.poster,(err)=>{
                if(!err){
                    console.log("File Deleted");
                }
            });
        }

        await movieModule.findByIdAndDelete(req.params.id);

        console.log("Deleted Successfully");
        res.redirect('/view-movie');

    } catch (err) {
        console.log(err);
    }
}

module.exports={addMovieController,viewMovieController,editMovieController,updateMovieController,deleteMovieController};